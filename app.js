import {questsData,chaptersData} from "./data/quests.js";
import {dialogueEvidence,sourceCatalog} from "./data/dialogue-index.js";
export const quests=questsData;
const relationshipTypes=new Set(["walkthrough-order","questline","group-list","chapter-context","dialogue-evidence"]);
export function relationLabel(relation){
 const labels={
  "walkthrough-order":"Walkthrough order · not a confirmed unlock requirement",
  "questline":"Questline sequence · unlock condition unverified",
  "group-list":"Quest group · related entries",
  "chapter-context":"Chapter context · not a confirmed prerequisite",
  "dialogue-evidence":"Dialogue / script evidence · not a confirmed prerequisite"
 };
 return labels[relation]||"Unclassified relationship";
}
export function relationClass(relation){
 return "edge "+(relationshipTypes.has(relation)?relation:"unknown");
}
export function buildGraphLayout(items,cardW=230,cardH=92,gapY=18){
 const chapters=[1,2,3,4,5,0],blockW=820,baseX=60,topY=60,stepY=cardH+gapY,positioned=[];
 for(let ci=0;ci<chapters.length;ci++){
  const ch=chapters[ci],base=baseX+ci*blockW;
  const mains=items.filter(n=>n.kind==="main"&&(ch===0?n.chapter===null:n.chapter===ch));
  const sides=items.filter(n=>n.kind==="side"&&(ch===0?n.chapter===null:n.chapter===ch));
  const any=ch===0;
  const maxRows=Math.max(mains.length,Math.min(22,sides.length));
  positioned.push(...mains.map((n,i)=>({...n,x:base,y:topY+i*stepY,slot:"main"})));
  sides.forEach((n,i)=>{const lane=Math.floor(i/22),row=i%22;positioned.push({...n,x:base+285+lane*250,y:topY+row*stepY,slot:"side"})});
 }
 const maxY=Math.max(760,...positioned.map(n=>n.y+cardH+50));
 return {nodes:positioned,width:baseX+chapters.length*blockW,height:maxY,cardW,cardH};
}
export function connectedIds(items,selectedId){
 const selected=items.find(n=>n.id===selectedId);if(!selected)return new Set([selectedId]);
 const ids=new Set([selectedId]);
 if(selected.kind==="main"){
  for(const n of items)if(n.chapter===selected.chapter&&(n.kind==="main"||n.kind==="side"))ids.add(n.id);
 }else{
  for(const n of items)if(n.kind==="side"&&n.group===selected.group&&n.chapter===selected.chapter)ids.add(n.id);
  for(const link of selected.links||[])ids.add(link.id);
 }
 return ids;
}
export function filteredQuests(items,{filter="all",query="",chapter="all"}={}){
 const q=query.trim().toLocaleLowerCase();
 return items.filter(n=>(filter==="all"||(filter==="main"&&n.kind==="main")||(filter==="side"&&n.kind==="side"))&&(chapter==="all"||(chapter==="any"&&n.chapter===null)||(Number(chapter)===n.chapter))&&(!q||[n.name,n.group,n.chapterName,n.desc,n.character].join(" ").toLocaleLowerCase().includes(q)));
}
const $=id=>document.getElementById(id),svgNS="http://www.w3.org/2000/svg";
if(typeof document!=="undefined")init();
function init(){
 const params=new URLSearchParams(window.location.search);
 const requestedEvidenceId=params.get("evidence");
 const requestedMissionId=params.get("mission");
 const requestedEvidence=dialogueEvidence.find(d=>d.id===requestedEvidenceId);
 const initialQuest=quests.find(q=>q.id===requestedMissionId)||quests.find(q=>q.name===requestedEvidence?.missionName||(requestedEvidence?.relatedQuestNames||[]).includes(q.name));
 let selected=initialQuest?.id||quests[0]?.id||"",lang="de",filter="all",chapter="all",query="",focus=true;
 const state=()=>({filter,chapter,query});
 const name=n=>n.name;
 const layout=buildGraphLayout(quests),svg=$("graph");
 svg.setAttribute("viewBox",`0 0 ${layout.width} ${layout.height}`);
 $("quest-count").textContent=quests.length;
 $("main-count").textContent=quests.filter(q=>q.kind==="main").length;
 $("edge-count").textContent=quests.reduce((s,n)=>s+(n.links||[]).length,0);
 const byId=new Map(layout.nodes.map(n=>[n.id,n]));
 const el=(tag,attrs={},parent=svg)=>{const e=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.appendChild(e);return e};
 function render(){
  const shown=filteredQuests(quests,state()),visible=new Set(shown.map(n=>n.id)),focusIds=focus?connectedIds(quests,selected):new Set(quests.map(n=>n.id)),displayIds=new Set([...visible].filter(id=>!focus||focusIds.has(id)));
  svg.replaceChildren();
  const defs=el("defs"),grad=el("linearGradient",{id:"nodeFill",x1:"0",y1:"0",x2:"1",y2:"1"},defs);el("stop",{offset:"0%","stop-color":"#1d302b"},grad);el("stop",{offset:"100%","stop-color":"#101b19"},grad);
  const glow=el("filter",{id:"glow",x:"-50%",y:"-50%",width:"200%",height:"200%"},defs);el("feGaussianBlur",{stdDeviation:"5",result:"blur"},glow);const merge=el("feMerge",{},glow);el("feMergeNode",{in:"blur"},merge);el("feMergeNode",{in:"SourceGraphic"},merge);
  const bg=el("g",{opacity:".22"});for(let x=0;x<layout.width;x+=48)el("path",{d:`M${x} 0V${layout.height}`,stroke:"#9cb77d","stroke-width":".5"},bg);for(let y=0;y<layout.height;y+=48)el("path",{d:`M0 ${y}H${layout.width}`,stroke:"#9cb77d","stroke-width":".5"},bg);
  for(let ci=0;ci<6;ci++){const x=60+ci*820;const labels=["JUST LIKE PARADISE","PARADISE LOST","T**S A** DRUG MONEY","VICE CITY, BABY","TOP OF THE WORLD, MA","ANY CHAPTER / SECRET"];el("text",{x:x,y:30,fill:"#d8f36a","font-size":"11","font-family":"DM Mono","letter-spacing":"2"},bg).textContent=labels[ci]}
  for(const n of layout.nodes)for(const link of n.links||[]){const p=byId.get(link.id);if(!p||!displayIds.has(n.id)||!displayIds.has(p.id))continue;const active=focusIds.has(n.id)&&focusIds.has(p.id),x1=p.x+layout.cardW/2,y1=p.y+layout.cardH/2,x2=n.x+layout.cardW/2,y2=n.y+layout.cardH/2,mid=(y1+y2)/2;const path=el("path",{d:`M${x1} ${y1} C${x1} ${mid},${x2} ${mid},${x2} ${y2}`,class:relationClass(link.relation),opacity:active?"1":".17"});}
  for(const n of layout.nodes){if(!displayIds.has(n.id))continue;const active=n.id===selected,related=focusIds.has(n.id),g=el("g",{class:"quest-node "+(n.kind||"main")+(active?" selected":"")+(related?" related":"")+(n.missable?" missable":"")+(n.pointOfNoReturn?" lockout":""),transform:`translate(${n.x} ${n.y})`,tabindex:"0",role:"button","aria-label":name(n)});el("rect",{width:layout.cardW,height:layout.cardH,rx:"13"},g);el("rect",{x:"12",y:"13",width:"4",height:layout.cardH-26,rx:"2",class:"accent"},g);el("text",{x:"29",y:"31",class:"node-type"},g).textContent=n.evidenceStatus?n.evidenceStatus.replaceAll("_"," "):n.kind==="side"?(n.missable?"MISSABLE / OPTIONAL":"SIDE QUEST · "+(n.group||"OPTIONAL")):"CHAPTER "+n.chapter+" / STORY";el("text",{x:"29",y:"57",class:"node-title"},g).textContent=name(n);el("text",{x:"29",y:"77",class:"node-meta"},g).textContent=n.character+(n.missable?" · MISSABLE":n.pointOfNoReturn?" · POINT OF NO RETURN":"");g.addEventListener("click",()=>select(n.id));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(n.id)}})}
  $("visible-count").textContent=displayIds.size;$("focus-toggle").textContent=focus?(lang==="de"?"Pfad-Fokus: AN":"Path focus: ON"):(lang==="de"?"Pfad-Fokus: AUS":"Path focus: OFF");
 }
 function select(id){selected=id;render();details();const n=byId.get(id);if(n)$("graph-scroll").scrollTo({left:Math.max(0,n.x-130),top:Math.max(0,n.y-190),behavior:"smooth"})}
 function details(){
  const n=quests.find(x=>x.id===selected);if(!n)return;
  const linked=quests.filter(x=>(x.links||[]).some(l=>l.id===n.id)),parents=(n.links||[]).map(l=>({...quests.find(x=>x.id===l.id),relation:l.relation})).filter(x=>x.id);
  $("detail-title").textContent=name(n);$("detail-kind").textContent=n.evidenceStatus?n.evidenceStatus.replaceAll("_"," "):n.kind==="side"?"OPTIONAL / "+(n.group||"SIDE QUEST"):"CHAPTER "+n.chapter+" / STORY PATH";$("detail-desc").textContent=n.warning?n.desc+" "+n.warning:n.desc;
  $("detail-req").innerHTML="";$("detail-next").innerHTML="";
  const fill=(arr,target,empty)=>{if(!arr.length){const li=document.createElement("li");li.className="empty";li.textContent=empty;target.append(li)}else for(const item of arr){const li=document.createElement("li"),b=document.createElement("button");b.textContent=item.name+(item.relation?" · "+relationLabel(item.relation):"");b.onclick=()=>select(item.id);li.append(b);target.append(li)}};
  fill(parents,$("detail-req"),lang==="de"?"Keine vorherige Verknüpfung":"No previous link");fill(linked,$("detail-next"),lang==="de"?"Keine Folge-Verknüpfung":"No next link");
  const dialogueList=$("detail-dialogue");dialogueList.replaceChildren();
  const datasetList=$("detail-datasets");datasetList.replaceChildren();
  for(const dataset of sourceCatalog){const li=document.createElement("li"),a=document.createElement("a"),label=document.createElement("strong"),meta=document.createElement("small");a.href=dataset.url;a.target="_blank";a.rel="noopener";a.textContent=dataset.title+" ↗";label.textContent=(dataset.reportedSize?dataset.reportedSize+" · ":"")+(dataset.build||"");meta.textContent=dataset.content;a.append(label);li.append(a,meta);datasetList.append(li)}
  const relatedDialogue=dialogueEvidence.filter(d=>d.missionName===n.name||(d.relatedQuestNames||[]).includes(n.name)||(n.group||"").includes(d.missionName));
  if(!relatedDialogue.length){const li=document.createElement("li");li.className="empty";li.textContent=lang==="de"?"Noch keine zugeordneten Dialog- oder Triggerdaten.":"No linked dialogue or trigger data yet.";dialogueList.append(li)}
  else for(const d of relatedDialogue){const li=document.createElement("li"),strong=document.createElement("strong"),status=document.createElement("small"),p=document.createElement("p"),timing=document.createElement("small"),conditions=document.createElement("small");strong.textContent=d.title;status.textContent=" · "+d.evidenceStatus.replaceAll("_"," ");p.textContent=d.summary;const av=d.availability||{};const wait=av.waitingTime?.status==="not-specified"?(lang==="de"?"Wartezeit: nicht angegeben":"Waiting time: not specified"):av.waitingTime?.status==="unknown"?(lang==="de"?"Wartezeit: unbekannt":"Waiting time: unknown"):"";const trigger=av.trigger||"unknown";timing.textContent=[av.afterMission?(lang==="de"?"Nach: ":"After: ")+av.afterMission:"",av.startLocation||"",trigger,wait].filter(Boolean).join(" · ");const logic=document.createElement("small");logic.textContent=(d.conditionGroups||[]).map(g=>(g.operator==="all"?(lang==="de"?"UND: ":"AND: "):g.operator==="any"?(lang==="de"?"ODER: ":"OR: "):(lang==="de"?"Logik unbekannt: ":"Logic unknown: "))+g.conditions.join(" · ")).join(" / ");conditions.textContent=(d.conditions||[]).map(c=>c.type+": "+c.status+" — "+c.value).join(" | ");conditions.className="condition-lines";const mapLink=document.createElement("a");mapLink.href="./map.html?evidence="+encodeURIComponent(d.id);mapLink.className="map-evidence-link";mapLink.textContent=lang==="de"?"AUF KARTE / BEDINGUNGEN UNTERSUCHEN ↗":"INVESTIGATE ON MAP ↗";const source=document.createElement("a");source.href=d.sourceUrl||"#";source.target="_blank";source.rel="noopener";source.textContent=d.sourceUrl?(lang==="de"?"Quellendatensatz ↗":"Source record ↗"):"";source.style.pointerEvents=d.sourceUrl?"auto":"none";li.append(strong,status,p,timing,logic,conditions,mapLink,source);dialogueList.append(li)}

  $("detail-id").textContent=n.id.toUpperCase();
  const meta=[n.chapterName||"Any chapter",n.character||"Variable",n.missable?"MISSABLE":n.pointOfNoReturn?"POINT OF NO RETURN":"",n.exclusive?"EDITION EXCLUSIVE":n.soloOnly?"SOLO ONLY":"",n.nightOnly?"NIGHT ONLY":"",n.source||"",n.confidence||""].filter(Boolean).join(" · ");
  $("detail-meta").textContent=meta;const source=$("source-link");source.href=n.sourceUrls?.[0]||"#";source.textContent=n.sourceUrls?.length?"OPEN SOURCE / SOURCE BELEG ↗":"SOURCE NOT LINKED";source.style.pointerEvents=n.sourceUrls?.length?"auto":"none";source.style.opacity=n.sourceUrls?.length?"1":".45";
 }
 $("search").addEventListener("input",e=>{query=e.target.value;render()});
 $("filter").addEventListener("change",e=>{filter=e.target.value;render()});
 $("chapter-filter").addEventListener("change",e=>{chapter=e.target.value;render()});
 $("focus-toggle").onclick=()=>{focus=!focus;render()};
 $("reset").onclick=()=>{query="";$("search").value="";filter="all";chapter="all";$("filter").value="all";$("chapter-filter").value="all";focus=true;select(quests[0].id);$("graph-scroll").scrollTo({left:0,top:0,behavior:"smooth"})};
 $("lang").onclick=()=>{lang=lang==="de"?"en":"de";$("lang").textContent=lang==="de"?"EN":"DE";$("search").placeholder=lang==="de"?"Mission, Figur oder Ort suchen…":"Search mission, character or location…";$("notice").textContent=lang==="de"?"RESEARCH BUILD · Missionsindex aus mehreren Walkthroughs und Questguides. Reihenfolge und Freischaltbedingungen werden getrennt bewertet.":"RESEARCH BUILD · Mission index from multiple walkthroughs and quest guides. Sequence and unlock conditions are evaluated separately.";render();details()};
 render();details();
}
