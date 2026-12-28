export const quests = [
{id:"start",name:"Story-Einstieg",en:"Story opening",kind:"main",desc:"Startknoten des Storypfads. Die konkrete Missionszuordnung wird mit Quellenbelegen ergänzt.",req:[]},
{id:"coffee",name:"Coffee Break",en:"Coffee Break",kind:"main",desc:"Im bisherigen Recherchematerial als Übergang im frühen Spielverlauf genannt. Exakte Flags bleiben zu verifizieren.",req:["start"]},
{id:"act2",name:"Akt 2 – Freischaltung",en:"Act 2 unlock",kind:"main",desc:"Kapitelknoten. Der tatsächliche Trigger muss mit Ingame- und Quellenbelegen abgesichert werden.",req:["coffee"]},
{id:"vice",name:"Prepare for Vice City",en:"Prepare for Vice City",kind:"main",desc:"Hauptpfad-Knoten. Die genaue Reihenfolge und AND/OR-Bedingungen bleiben offen.",req:["act2"]},
{id:"mud",name:"Mud Club",en:"Mud Club",kind:"side",desc:"Optionaler Nebenpfad. Nicht als zwingende Voraussetzung für den Hauptpfad behandeln.",req:["act2"]},
{id:"billy1",name:"Thrillbillies",en:"Thrillbillies",kind:"side",desc:"Beginn einer optionalen Billy-Questreihe.",req:["act2"]},
{id:"billy2",name:"Twist Wrist, Smash, Grab",en:"Twist Wrist, Smash, Grab",kind:"side",desc:"Folgequest im Billy-Nebenpfad; Freischaltbedingung noch zu verifizieren.",req:["billy1"]},
{id:"billy3",name:"Mall Rats",en:"Mall Rats",kind:"side",desc:"Weiterer Eintrag im Billy-Nebenpfad.",req:["billy2"]},
{id:"yago1",name:"Join a Street Race",en:"Join a Street Race",kind:"side",desc:"Beginn der Yago-Rennreihe.",req:["act2"]},
{id:"yago2",name:"Bumper to Bumper",en:"Bumper to Bumper",kind:"side",desc:"Rennreihen-Folgequest.",req:["yago1"]},
{id:"yago3",name:"Race Against Yago",en:"Race Against Yago",kind:"side",desc:"Rennreihen-Folgequest.",req:["yago2"]},
{id:"brother",name:"Brother to Brother",en:"Brother to Brother",kind:"side",desc:"Als weiterer Eintrag der Yago-Reihe im bisherigen Material aufgeführt; exakte Kante offen.",req:["yago3"]},
{id:"gate",name:"Hauptpfad-Bedingungen",en:"Main story conditions",kind:"unknown",desc:"Sammelknoten für noch zu bestätigende Pflichtbedingungen, Geldschwellen, Freischaltungen und Storyflags.",req:["vice"]},
{id:"checking",name:"Checking Out",en:"Checking Out",kind:"main",desc:"Als wichtiger Übergang genannt. Die genaue AND-Verknüpfung der Voraussetzungen ist nicht belegt.",req:["gate"]},
{id:"cartel",name:"The Cartel Heist",en:"The Cartel Heist",kind:"main",desc:"Späterer Kapitelknoten; vorherige Abhängigkeiten müssen rekonstruiert werden.",req:["checking"]},
{id:"sunset",name:"Sunset",en:"Sunset",kind:"main",desc:"Späterer Kapitelknoten; genaue Voraussetzungen offen.",req:["cartel"]}
];
export function buildGraphLayout(items, width=1500, cardW=230, cardH=92, gapX=95, gapY=72) {
 const byId=new Map(items.map(n=>[n.id,n])), depth=new Map(), visiting=new Set();
 function level(n){if(depth.has(n.id))return depth.get(n.id);if(visiting.has(n.id))return 0;visiting.add(n.id);const parents=(n.req||[]).map(id=>byId.get(id)).filter(Boolean);const d=parents.length?Math.max(...parents.map(level))+1:0;visiting.delete(n.id);depth.set(n.id,d);return d}
 items.forEach(level);
 const groups=new Map();items.forEach(n=>{const d=depth.get(n.id);if(!groups.has(d))groups.set(d,[]);groups.get(d).push(n)});
 const maxRows=Math.max(1,...[...groups.values()].map(g=>g.length));
 const height=Math.max(760,maxRows*(cardH+gapY)+100);
 const positioned=[];
 for(const [d,group] of groups){const total=group.length;group.forEach((n,i)=>positioned.push({...n,x:70+d*(cardW+gapX),y:50+i*(cardH+gapY)+(maxRows-total)*(cardH+gapY)/2,depth:d}))}
 return {nodes:positioned,width:Math.max(width,70+Math.max(0,...depth.values())*(cardW+gapX)+cardW+70),height,cardW,cardH};
}
export function connectedIds(items, selectedId) {
 const ids=new Set([selectedId]), byId=new Map(items.map(n=>[n.id,n]));let changed=true;
 while(changed){changed=false;for(const n of items){if((n.req||[]).some(id=>ids.has(id))&&!ids.has(n.id)){ids.add(n.id);changed=true}if(ids.has(n.id))for(const id of n.req||[])if(byId.has(id)&&!ids.has(id)){ids.add(id);changed=true}}}
 return ids;
}
export function filteredQuests(items,{filter="all",query="",lang="de"}={}) {
 const q=query.trim().toLocaleLowerCase();return items.filter(n=>(filter==="all"||(filter==="main"&&n.kind==="main")||(filter==="side"&&n.kind==="side")||(filter==="unknown"&&n.kind==="unknown"))&&(!q||[n.name,n.en,n.desc].join(" ").toLocaleLowerCase().includes(q)));
}
const $=id=>document.getElementById(id), svgNS="http://www.w3.org/2000/svg";
if(typeof document!=="undefined") init();
function init(){
 let selected="start",lang="de",filter="all",query="",focus=true;
 const state=()=>({filter,query,lang});
 const name=n=>lang==="de"?n.name:n.en;
 const layout=buildGraphLayout(quests);
 const svg=$("graph");svg.setAttribute("viewBox",`0 0 ${layout.width} ${layout.height}`);
 $("quest-count").textContent=quests.length;$("edge-count").textContent=quests.reduce((s,n)=>s+n.req.length,0);
 const el=(tag,attrs={},parent=svg)=>{const e=document.createElementNS(svgNS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent.appendChild(e);return e};
 function render(){
  const shown=filteredQuests(quests,state()), visible=new Set(shown.map(n=>n.id)), focusIds=focus?connectedIds(quests,selected):new Set(quests.map(n=>n.id)), displayIds=new Set([...visible].filter(id=>!focus||focusIds.has(id)));
  svg.replaceChildren();
  const defs=el("defs");const glow=el("filter",{id:"glow",x:"-50%",y:"-50%",width:"200%",height:"200%"},defs);el("feGaussianBlur",{stdDeviation:"5",result:"blur"},glow);const merge=el("feMerge",{},glow);el("feMergeNode",{in:"blur"},merge);el("feMergeNode",{in:"SourceGraphic"},merge);
  const bg=el("g",{opacity:".22"});for(let x=0;x<layout.width;x+=48)el("path",{d:`M${x} 0V${layout.height}`,stroke:"#9cb77d","stroke-width":".5"},bg);for(let y=0;y<layout.height;y+=48)el("path",{d:`M0 ${y}H${layout.width}`,stroke:"#9cb77d","stroke-width":".5"},bg);
  for(const n of layout.nodes)for(const id of n.req){const p=layout.nodes.find(x=>x.id===id);if(!p||!displayIds.has(n.id)||!displayIds.has(p.id))continue;const active=focusIds.has(n.id)&&focusIds.has(p.id);const x1=p.x+layout.cardW,y1=p.y+layout.cardH/2,x2=n.x,y2=n.y+layout.cardH/2;const path=el("path",{d:`M${x1} ${y1} C${x1+gap(layout)} ${y1},${x2-gap(layout)} ${y2},${x2} ${y2}`,class:"edge "+(n.kind==="side"?"optional":n.kind==="unknown"?"uncertain":"") ,opacity:active?"1":".17"});if(n.kind==="side")path.setAttribute("stroke-dasharray","7 8")}
  for(const n of layout.nodes){if(!displayIds.has(n.id))continue;const active=n.id===selected,related=focusIds.has(n.id),g=el("g",{class:"quest-node "+(n.kind||"main")+(active?" selected":"")+(related?" related":" dimmed"),transform:`translate(${n.x} ${n.y})`,tabindex:"0",role:"button","aria-label":name(n)});el("rect",{width:layout.cardW,height:layout.cardH,rx:"13"},g);el("rect",{x:"12",y:"13",width:"4",height:layout.cardH-26,rx:"2",class:"accent"},g);el("text",{x:"29",y:"31",class:"node-type"},g).textContent=n.kind==="side"?"SIDE ACTIVITY":n.kind==="unknown"?"RESEARCH GATE":"STORY MISSION";el("text",{x:"29",y:"57",class:"node-title"},g).textContent=name(n);el("text",{x:"29",y:"77",class:"node-meta"},g).textContent=n.req.length?"PREREQUISITE LINKED":"ENTRY POINT";g.addEventListener("click",()=>select(n.id));g.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();select(n.id)}})}
  $("visible-count").textContent=displayIds.size;$("focus-toggle").textContent=focus?(lang==="de"?"Pfad-Fokus: AN":"Path focus: ON"):(lang==="de"?"Pfad-Fokus: AUS":"Path focus: OFF");
 }
 function gap(){return 45}
 function select(id){selected=id;render();details();const n=layout.nodes.find(x=>x.id===id);if(n)$("graph-scroll").scrollTo({left:Math.max(0,n.x-150),top:Math.max(0,n.y-190),behavior:"smooth"})}
 function details(){const n=quests.find(x=>x.id===selected);if(!n)return;const req=quests.filter(x=>n.req.includes(x.id)),next=quests.filter(x=>x.req.includes(n.id));$("detail-title").textContent=name(n);$("detail-kind").textContent=n.kind==="side"?"OPTIONAL / SIDE":n.kind==="unknown"?"OPEN RESEARCH":"STORY PATH";$("detail-desc").textContent=n.desc;$("detail-req").innerHTML="";$("detail-next").innerHTML="";for(const [arr,target] of [[req,$("detail-req")],[next,$("detail-next")]]){if(!arr.length){const li=document.createElement("li");li.textContent=lang==="de"?"Keine Verbindung eingetragen":"No linked quests";target.append(li)}else for(const item of arr){const li=document.createElement("li"),b=document.createElement("button");b.textContent=name(item);b.onclick=()=>select(item.id);li.append(b);target.append(li)}}$("detail-id").textContent=n.id.toUpperCase()}
 $("search").addEventListener("input",e=>{query=e.target.value;render()});$("filter").addEventListener("change",e=>{filter=e.target.value;render()});$("focus-toggle").onclick=()=>{focus=!focus;render()};$("reset").onclick=()=>{query="";$("search").value="";filter="all";$("filter").value="all";focus=true;select("start");$("graph-scroll").scrollTo({left:0,top:0,behavior:"smooth"})};$("lang").onclick=()=>{lang=lang==="de"?"en":"de";$("lang").textContent=lang==="de"?"EN":"DE";$("search").placeholder=lang==="de"?"Mission, Figur oder Ort suchen…":"Search mission, character or location…";$("notice").textContent=lang==="de"?"RESEARCH BUILD · Knoten und Kanten aus dem bisherigen Arbeitsstand. Unbestätigte Beziehungen sind ausdrücklich als vorläufig markiert.":"RESEARCH BUILD · Nodes and links from the current working set. Unverified relationships are explicitly marked provisional.";render();details()};render();details();
}
