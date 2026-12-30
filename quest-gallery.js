import {questsData,chaptersData} from "./data/quests.js";
const root=document.getElementById("quest-gallery"),search=document.getElementById("gallery-search"),kind=document.getElementById("gallery-kind"),chapter=document.getElementById("gallery-chapter");
const params=new URLSearchParams(location.search),requested=params.get("mission");
const ordered=[...questsData].sort((a,b)=>(a.chapter??99)-(b.chapter??99)||(a.sequence??999)-(b.sequence??999));
document.getElementById("gallery-total").textContent=ordered.length+" QUEST-EINTRÄGE · "+ordered.filter(q=>q.kind==="main").length+" HAUPTMISSIONEN";
function make(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e}
function objectivesFor(q){
 if(Array.isArray(q.objectives)&&q.objectives.length)return q.objectives;
 if(Array.isArray(q.items)&&q.items.length)return q.items;
 if(q.desc&&!q.desc.startsWith("Story-Mission.")&&!q.desc.startsWith("Optionale Quest,"))return [q.desc];
 return [];
}
function card(q){
 const article=make("article","quest-card "+q.kind+(q.missable?" missable":""));article.id="quest-"+q.id;
 const art=make("div","quest-art");
 if(q.cutsceneImage){const img=document.createElement("img");img.src=q.cutsceneImage;img.alt="Cutscene: "+q.name;img.loading="lazy";art.append(img)}
 else {const placeholder=make("div","quest-art-placeholder");const stamp=make("div","");const mark=make("b","",q.kind==="main"?"STORY":"SIDE");stamp.append(mark,document.createTextNode("CUTSCENE-FRAME NOCH NICHT IMPORTIERT"));placeholder.append(stamp);art.append(placeholder)}
 art.append(make("span","quest-art-tag",q.cutsceneImage?"CUTSCENE":"BILDQUELLE OFFEN"));
 const copy=make("div","quest-copy");copy.append(make("div","quest-meta",(q.kind==="main"?"KAPITEL "+q.chapter+" · STORY":"NEBENQUEST · "+(q.group||"OPTIONAL"))+(q.missable?" · VERPASSBAR":"")));
 copy.append(make("h4","",q.name));
 const bullets=make("ul","");
 const tasks=objectivesFor(q);
 if(tasks.length){for(const task of tasks.slice(0,5)){const li=make("li","");const link=document.createElement("a");link.href="./walkthrough.html?mission="+encodeURIComponent(q.id);link.dataset.viewLink="";link.textContent=task;link.style.color="inherit";link.style.textDecoration="none";li.append(link);bullets.append(li)}}
 else bullets.append(make("li","objective-pending","Einzelaufgaben noch nicht aus den Missionszielen importiert."));
 copy.append(bullets);
 const actions=make("div","quest-actions");const go=document.createElement("a");go.href="./walkthrough.html?mission="+encodeURIComponent(q.id);go.dataset.viewLink="";go.textContent="AUFGABEN / WALKTHROUGH ↗";actions.append(go);
 if(q.sourceUrls?.[0]){const source=document.createElement("a");source.href=q.sourceUrls[0];source.target="_blank";source.rel="noopener";source.textContent="QUELLBELEG ↗";actions.append(source)}
 copy.append(actions);article.append(art,copy);return article;
}
function render(){
 const term=search.value.trim().toLocaleLowerCase(),k=kind.value,ch=chapter.value;root.replaceChildren();let total=0;
 const chapterGroups=chaptersData.map(c=>({chapter:c.chapter,label:c.label,items:ordered.filter(q=>q.chapter===c.chapter)}));
 chapterGroups.push({chapter:0,label:"Kapitelübergreifend / Geheimnisse",items:ordered.filter(q=>q.chapter===null)});
 for(const group of chapterGroups){
  if(ch!=="all"&&(ch==="any"?group.chapter!==0:group.chapter!==Number(ch)))continue;
  const items=group.items.filter(q=>(k==="all"||q.kind===k)&&(!term||[q.name,q.character,q.group,q.desc].join(" ").toLocaleLowerCase().includes(term)));
  if(!items.length)continue;total+=items.length;
  const section=make("section","chapter");const head=make("div","chapter-head");head.append(make("span","chapter-num",group.chapter?String(group.chapter).padStart(2,"0"):"∞"),make("h3","",group.label),make("small","",items.length+" EINTRÄGE"));
  const lane=make("div","tree-lane");for(const q of items)lane.append(card(q));section.append(head,lane);root.append(section);
 }
 if(!total)root.append(make("div","empty","Keine passenden Quests gefunden."));
}
search.addEventListener("input",render);kind.addEventListener("change",render);chapter.addEventListener("change",render);document.getElementById("gallery-reset").addEventListener("click",()=>{search.value="";kind.value="all";chapter.value="all";render()});
render();
if(requested){requestAnimationFrame(()=>{const target=document.getElementById("quest-"+requested);if(target){target.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});target.focus?.()}})}
