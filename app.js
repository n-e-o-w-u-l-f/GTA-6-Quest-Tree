import {questsData,chaptersData} from "./data/quests.js";
export const quests=questsData;
export const LEONIDA_MAP_URL = "https://leonida-mapbox-explorer-513666.v2.appdeploy.ai/";
export function mapUrlForQuest(id){
 return LEONIDA_MAP_URL+"?quest="+encodeURIComponent(id);
}
export function requestedQuestId(search,items=quests){
 const id=new URLSearchParams(search).get("quest");
 return id&&items.some(q=>q.id===id)?id:null;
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
  for(const n of items)if(n.kind==="main"&&n.chapter===selected.chapter&&n.sequence===1)ids.add(n.id);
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
 let selected=requestedQuestId(window.location.search,quests)||quests[0]?.id||"",lang="de",filter="all",chapter="all",query="",focus=true;
 const state=()=>({filter,chapter,query});
 const name=n=>n.name;
 const layout=buildGraphLayout(quests),svg=$("graph");
 svg.setAttribute("viewBox",`0 0 ${layout.width} ${layout.height}`);
 $("quest-count").textContent=quests.length;
 $("main-count").textContent=quests.filter(q=>q.kind==="main").length;
 $("edge-count").textContent=quests.reduce((s,n)=>s+(n.links||[]).length,0);
 const byId=new Map(layout.nodes.map(n=>[n.id,n]));
 const el=(tag,attrs={},parent=svg)=>{const e=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.appendChild(e);return e};
 let hoverHideTimer=0,hoverCardBound=false;
 function hideHover(){
  if(hoverHideTimer)clearTimeout(hoverHideTimer);
  hoverHideTimer=window.setTimeout(()=>{$("quest-hover").hidden=true},180);
 }
 function showHover(n,event){
  const card=$("quest-hover"),host=$("graph-scroll");
  if(!card||!host)return;
  if(hoverHideTimer)clearTimeout(hoverHideTimer);
  if(!hoverCardBound){
   card.addEventListener("mouseenter",()=>{if(hoverHideTimer)clearTimeout(hoverHideTimer)});
   card.addEventListener("mouseleave",hideHover);
   hoverCardBound=true;
  }
  card.replaceChildren();
  const heading=document.createElement("h4");heading.textContent=name(n);card.append(heading);
  const meta=document.createElement("p");meta.className="quest-hover-meta";
  meta.textContent=[n.chapterName,n.group,n.character].filter(Boolean).join(" · ")||("CHAPTER "+(n.chapter??"ANY"));
  card.append(meta);
  const description=document.createElement("p");description.textContent=n.warning?n.desc+" "+n.warning:n.desc;card.append(description);
  const positions=Array.isArray(n.mapPositions)?n.mapPositions:[];
  const location=document.createElement("p");location.className="quest-hover-position";
  location.textContent=positions.length
   ? (lang==="de"?positions.length+" belegte Script-Startpunkte: ":""+positions.length+" verified script-start points: ")+[...new Set(positions.map(p=>p.near).filter(Boolean))].join(" / ")
   : (lang==="de"?"Noch keine belegte Kartenposition":"No verified map position yet");
  card.append(location);
  if(n.video?.provider==="youtube"&&/^[A-Za-z0-9_-]{11}$/.test(n.video.id)){
   const frame=document.createElement("iframe");
   frame.src="https://www.youtube-nocookie.com/embed/"+n.video.id;
   frame.title=n.video.title||name(n)+" - English walkthrough";
   frame.loading="lazy";
   frame.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
   frame.referrerPolicy="strict-origin-when-cross-origin";
   frame.allowFullscreen=true;
   card.append(frame);
   const credit=document.createElement("small");credit.textContent=(n.video.channel||"YouTube")+" · ENGLISH";card.append(credit);
  }
  const link=document.createElement("a");link.href=mapUrlForQuest(n.id);link.target="_blank";link.rel="noopener noreferrer";
  link.textContent=lang==="de"?"KARTE + QUEST-DETAILS ÖFFNEN ↗":"OPEN MAP + QUEST DETAILS ↗";card.append(link);
  const hostRect=host.getBoundingClientRect(),nodeRect=event?.currentTarget?.getBoundingClientRect();
  const width=Math.min(340,Math.max(260,host.clientWidth-16));card.style.width=width+"px";
  const right=nodeRect?nodeRect.right-hostRect.left+host.scrollLeft+12:host.scrollLeft+8;
  const leftOf=nodeRect?nodeRect.left-hostRect.left+host.scrollLeft-width-12:host.scrollLeft+8;
  const maxLeft=host.scrollLeft+host.clientWidth-width-8;
  const left=Math.max(host.scrollLeft+8,Math.min(right>maxLeft?leftOf:right,maxLeft));
  const top=nodeRect?nodeRect.top-hostRect.top+host.scrollTop:host.scrollTop+8;
  card.style.left=left+"px";card.style.top=Math.max(host.scrollTop+8,top)+"px";card.hidden=false;
 }
 function render(){
  const shown=filteredQuests(quests,state()),visible=new Set(shown.map(n=>n.id)),focusIds=focus?connectedIds(quests,selected):new Set(quests.map(n=>n.id)),displayIds=new Set([...visible].filter(id=>!focus||focusIds.has(id)));
  svg.replaceChildren();
  const defs=el("defs"),grad=el("linearGradient",{id:"nodeFill",x1:"0",y1:"0",x2:"1",y2:"1"},defs);el("stop",{offset:"0%","stop-color":"#1d302b"},grad);el("stop",{offset:"100%","stop-color":"#101b19"},grad);
  const glow=el("filter",{id:"glow",x:"-50%",y:"-50%",width:"200%",height:"200%"},defs);el("feGaussianBlur",{stdDeviation:"5",result:"blur"},glow);const merge=el("feMerge",{},glow);el("feMergeNode",{in:"blur"},merge);el("feMergeNode",{in:"SourceGraphic"},merge);
  const bg=el("g",{opacity:".22"});for(let x=0;x<layout.width;x+=48)el("path",{d:`M${x} 0V${layout.height}`,stroke:"#9cb77d","stroke-width":".5"},bg);for(let y=0;y<layout.height;y+=48)el("path",{d:`M0 ${y}H${layout.width}`,stroke:"#9cb77d","stroke-width":".5"},bg);
  for(let ci=0;ci<6;ci++){const x=60+ci*820;const labels=["JUST LIKE PARADISE","PARADISE LOST","T**S A** DRUG MONEY","VICE CITY, BABY","TOP OF THE WORLD, MA","ANY CHAPTER / SECRET"];el("text",{x:x,y:30,fill:"#d8f36a","font-size":"11","font-family":"DM Mono","letter-spacing":"2"},bg).textContent=labels[ci]}
  for(const n of layout.nodes)for(const link of n.links||[]){const p=byId.get(link.id);if(!p||!displayIds.has(n.id)||!displayIds.has(p.id))continue;const active=focusIds.has(n.id)&&focusIds.has(p.id),x1=p.x+layout.cardW/2,y1=p.y+layout.cardH/2,x2=n.x+layout.cardW/2,y2=n.y+layout.cardH/2,mid=(y1+y2)/2;const path=el("path",{d:`M${x1} ${y1} C${x1} ${mid},${x2} ${mid},${x2} ${y2}`,class:"edge "+(n.kind==="side"?"optional":""),opacity:active?"1":".17"});if(n.kind==="side")path.setAttribute("stroke-dasharray","7 8")}
  for(const n of layout.nodes){if(!displayIds.has(n.id))continue;const active=n.id===selected,related=focusIds.has(n.id),g=el("g",{class:"quest-node "+(n.kind||"main")+(active?" selected":"")+(related?" related":"")+(n.missable?" missable":"")+(n.pointOfNoReturn?" lockout":""),transform:`translate(${n.x} ${n.y})`,tabindex:"0",role:"button","aria-label":name(n)});el("rect",{width:layout.cardW,height:layout.cardH,rx:"13"},g);el("rect",{x:"12",y:"13",width:"4",height:layout.cardH-26,rx:"2",class:"accent"},g);el("text",{x:"29",y:"31",class:"node-type"},g).textContent=n.kind==="side"?(n.missable?"MISSABLE / OPTIONAL":"SIDE QUEST · "+(n.group||"OPTIONAL")):"CHAPTER "+n.chapter+" / STORY";el("text",{x:"29",y:"57",class:"node-title"},g).textContent=name(n);el("text",{x:"29",y:"77",class:"node-meta"},g).textContent=n.character+(n.missable?" · MISSABLE":n.pointOfNoReturn?" · POINT OF NO RETURN":"");g.addEventListener("mouseenter",e=>showHover(n,e));g.addEventListener("mouseleave",hideHover);g.addEventListener("focus",e=>showHover(n,e));g.addEventListener("blur",hideHover);g.addEventListener("click",e=>{showHover(n,e);select(n.id)});g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();showHover(n,e);select(n.id)}})}
  $("visible-count").textContent=displayIds.size;$("focus-toggle").textContent=focus?(lang==="de"?"Pfad-Fokus: AN":"Path focus: ON"):(lang==="de"?"Pfad-Fokus: AUS":"Path focus: OFF");
 }
 function select(id){selected=id;render();details();const n=byId.get(id);if(n)$("graph-scroll").scrollTo({left:Math.max(0,n.x-130),top:Math.max(0,n.y-190),behavior:"smooth"})}
 function details(){
  const n=quests.find(x=>x.id===selected);if(!n)return;
  const linked=quests.filter(x=>(x.links||[]).some(l=>l.id===n.id)),parents=(n.links||[]).map(l=>({...quests.find(x=>x.id===l.id),relation:l.relation})).filter(x=>x.id);
  $("detail-title").textContent=name(n);$("detail-kind").textContent=n.kind==="side"?"OPTIONAL / "+(n.group||"SIDE QUEST"):"CHAPTER "+n.chapter+" / STORY PATH";$("detail-desc").textContent=n.warning?n.desc+" "+n.warning:n.desc;
  $("detail-req").innerHTML="";$("detail-next").innerHTML="";
  const fill=(arr,target,empty)=>{if(!arr.length){const li=document.createElement("li");li.className="empty";li.textContent=empty;target.append(li)}else for(const item of arr){const li=document.createElement("li"),b=document.createElement("button");b.textContent=item.name+(item.relation?" · "+item.relation:"");b.onclick=()=>select(item.id);li.append(b);target.append(li)}};
  fill(parents,$("detail-req"),lang==="de"?"Keine vorherige Verknüpfung":"No previous link");fill(linked,$("detail-next"),lang==="de"?"Keine Folge-Verknüpfung":"No next link");
  const videoHost=$("quest-video");
  videoHost.replaceChildren();
  if(n.video?.provider==="youtube" && /^[A-Za-z0-9_-]{11}$/.test(n.video.id)){
   const frame=document.createElement("iframe");
   const start=Number.isFinite(n.video.startSeconds)&&n.video.startSeconds>0?("?start="+Math.floor(n.video.startSeconds)):"";
   frame.src="https://www.youtube-nocookie.com/embed/"+n.video.id+start;
   frame.title=n.video.title||name(n)+" - English walkthrough";
   frame.loading="lazy";
   frame.allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
   frame.referrerPolicy="strict-origin-when-cross-origin";
   frame.allowFullscreen=true;
   videoHost.append(frame);
   const credit=document.createElement("small");
   credit.textContent=(n.video.channel||"YouTube")+" · ENGLISH · YouTube";
   videoHost.append(credit);
  }else{
   const empty=document.createElement("p");
   empty.className="video-empty";
   empty.textContent=lang==="de"?"Noch kein verifiziertes englisches YouTube-Video für diesen Eintrag verknüpft.":"No verified English YouTube walkthrough is linked to this entry yet.";
   videoHost.append(empty);
  }
  $("detail-id").textContent=n.id.toUpperCase();
  const meta=[n.chapterName||"Any chapter",n.character||"Variable",n.missable?"MISSABLE":n.pointOfNoReturn?"POINT OF NO RETURN":"",n.exclusive?"EDITION EXCLUSIVE":n.soloOnly?"SOLO ONLY":"",n.nightOnly?"NIGHT ONLY":"",n.source||"",n.confidence||""].filter(Boolean).join(" · ");
  $("detail-meta").textContent=meta;const source=$("source-link");source.href=n.sourceUrls?.[0]||"#";source.textContent=n.sourceUrls?.length?"OPEN SOURCE / SOURCE BELEG ↗":"SOURCE NOT LINKED";source.style.pointerEvents=n.sourceUrls?.length?"auto":"none";source.style.opacity=n.sourceUrls?.length?"1":".45";
  const mapLink=$("map-link");
  mapLink.href=mapUrlForQuest(n.id);
  mapLink.textContent=lang==="de"?"AUF LEONIDA-KARTE ÖFFNEN ↗":"OPEN IN LEONIDA MAP ↗";
  mapLink.dataset.questId=n.id;
 }
 $("search").addEventListener("input",e=>{query=e.target.value;render()});
 $("filter").addEventListener("change",e=>{filter=e.target.value;render()});
 $("chapter-filter").addEventListener("change",e=>{chapter=e.target.value;render()});
 $("focus-toggle").onclick=()=>{focus=!focus;render()};
 $("reset").onclick=()=>{query="";$("search").value="";filter="all";chapter="all";$("filter").value="all";$("chapter-filter").value="all";focus=true;select(quests[0].id);$("graph-scroll").scrollTo({left:0,top:0,behavior:"smooth"})};
 $("lang").onclick=()=>{lang=lang==="de"?"en":"de";$("lang").textContent=lang==="de"?"EN":"DE";$("search").placeholder=lang==="de"?"Mission, Figur oder Ort suchen…":"Search mission, character or location…";$("notice").textContent=lang==="de"?"RESEARCH BUILD · Missionsindex aus mehreren Walkthroughs und Questguides. Reihenfolge und Freischaltbedingungen werden getrennt bewertet.":"RESEARCH BUILD · Mission index from multiple walkthroughs and quest guides. Sequence and unlock conditions are evaluated separately.";render();details()};
 render();details();
}
