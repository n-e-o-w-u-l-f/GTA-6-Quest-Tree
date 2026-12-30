import {questsData,chaptersData} from "./data/quests.js";
const root=document.getElementById("walkthrough-content");
const search=document.getElementById("walk-search");
const chapterFilter=document.getElementById("walk-chapter");
const mains=questsData.filter(q=>q.kind==="main").sort((a,b)=>a.chapter-b.chapter||a.sequence-b.sequence);\nconst requestedMission=new URLSearchParams(location.search).get("mission");
const requestedQuest=questsData.find(q=>q.id===requestedMission);
document.getElementById("mission-total").textContent=mains.length+" STORY-MISSIONEN · 5 KAPITEL";
if(requestedQuest?.kind==="side"){
 const panel=document.createElement("section");panel.className="chapter";panel.id="selected-side-quest";
 const head=document.createElement("div");head.className="chapter-head";
 const title=document.createElement("h3");title.textContent=requestedQuest.name;
 const tag=document.createElement("small");tag.textContent="NEBENQUEST · "+(requestedQuest.group||"OPTIONAL");
 head.append(title,tag);panel.append(head);
 const summary=document.createElement("p");summary.textContent=requestedQuest.desc||"Für diese Nebenquest liegen noch keine vollständigen Walkthrough-Angaben vor.";summary.style.cssText="padding:12px 18px;color:#c7d4ca;font-size:12px";
 panel.append(summary);
 if(Array.isArray(requestedQuest.items)&&requestedQuest.items.length){const list=document.createElement("ul");list.style.cssText="padding:0 36px 14px;color:#c7d4ca;font-size:11px";for(const item of requestedQuest.items){const li=document.createElement("li");li.textContent=item;list.append(li)}panel.append(list)}
 const back=document.createElement("a");back.href="./quest-tree.html";back.dataset.viewLink="";back.textContent="ZURÜCK ZUM QUEST-TREE ↗";back.style.cssText="display:inline-block;margin:0 18px 16px;color:#d8f36a;font:9px monospace";panel.append(back);
 root.before(panel);
}

function render(){
 const term=search.value.trim().toLocaleLowerCase(),chapter=chapterFilter.value;
 root.replaceChildren();
 let visible=0;
 for(const chapterInfo of chaptersData){
  if(chapter!=="all"&&Number(chapter)!==chapterInfo.chapter)continue;
  const items=mains.filter(q=>q.chapter===chapterInfo.chapter&&(!term||[q.name,q.character,q.desc].join(" ").toLocaleLowerCase().includes(term)));
  if(!items.length)continue;
  visible+=items.length;
  const section=document.createElement("section");section.className="chapter";
  const head=document.createElement("div");head.className="chapter-head";
  const title=document.createElement("h3");title.textContent="Kapitel "+chapterInfo.chapter+" · "+chapterInfo.label;
  const count=document.createElement("small");count.textContent=items.length+" MISSIONEN";
  head.append(title,count);
  const list=document.createElement("ol");list.className="mission-list";
  for(const mission of items){
   const li=document.createElement("li");li.className="mission";li.id="walk-"+mission.id;li.tabIndex=-1;
   const number=document.createElement("span");number.className="mission-number";number.textContent=String(mission.sequence).padStart(2,"0");
   const info=document.createElement("div");const name=document.createElement("div");name.className="mission-name";name.textContent=mission.name;const meta=document.createElement("div");meta.className="mission-meta";meta.textContent=mission.character+" · "+(mission.pointOfNoReturn?"ÜBERGANG / VORHER SPEICHERN":"STORY-MISSION");info.append(name,meta);
   const actions=document.createElement("div");actions.className="mission-actions";
   const quest=document.createElement("a");quest.href="./quest-tree.html?mission="+encodeURIComponent(mission.id);quest.dataset.viewLink="";quest.textContent="IM QUEST-TREE ↗";
   const map=document.createElement("a");map.href="./map.html";map.dataset.viewLink="";map.textContent="KARTE ↗";
   actions.append(quest,map);li.append(number,info,actions);list.append(li);
  }
  section.append(head,list);root.append(section);
 }
 if(!visible){const empty=document.createElement("p");empty.className="empty";empty.textContent="Keine passende Mission gefunden.";root.append(empty);}
}
search.addEventListener("input",render);chapterFilter.addEventListener("change",render);render();\nif(requestedMission){const target=mains.find(q=>q.id===requestedMission);if(target){chapterFilter.value=String(target.chapter);render();requestAnimationFrame(()=>{const row=document.getElementById("walk-"+requestedMission);if(row){row.classList.add("current");row.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"center"});row.focus()}})}else if(requestedQuest?.kind==="side"){requestAnimationFrame(()=>document.getElementById("selected-side-quest")?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth",block:"start"}))}}}
