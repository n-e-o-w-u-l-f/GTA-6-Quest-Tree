const chapters = [
{id:"ch1",chapter:1,label:"Just Like Paradise",missions:[
"Prologue","Gone Fishing","Gear Up","Lab Fees","Just a Scratch","Unwanted Attention","Pipework","Hey Arnold!","Island Dreams","Feng Shui","Coming Home","Clean Up After Donnie","Buck Me","Down to Earth","Clear Skies","Day Release","Swamped","Don Gone","Recalibration","Tourist Trap","Home Sweet Home","Discharge Time"]},
{id:"ch2",chapter:2,label:"Paradise Lost",missions:[
"What's in the Bag?","Ambulance Chaser","Just Moved In","Girls' Trip","Moses","Daily Driver","Slam Dunk","Breakfast Run","Coffee Break","Afternoon Delight","Checking Out"]},
{id:"ch3",chapter:3,label:"Tits Ass Drug Money",missions:[
"Welcome to Vice City","Dealer's Choice","Meet the Heders","Dubious Provenance","Mami Knows Best","South Leonida Real Estate","Tyrone","Here, Kitty Kitty","Car Services","Top Billing","Boobie Time","First Impressions","Caught Slipping","Crosstown Traffic","Credit Check","Steal the Zorrusso for Randy","Sinfrontera National Bank","Security Expert","Ride or Die","Company Property","The Missing Link","Safe Word","Cooties","Bricked Up","Hidden Charges","The Cartel Heist",]},
{id:"ch4",chapter:4,label:"Vice City, Baby",missions:[
"Ocean Beach","Another Life","Company Cars","Lawyer Up","Heavy Lifting","Party Hard","Photo/Shoot","Making Gainz","Too Much Baggage","Adventures in Babysitting","Cash Injections","Amateur Hour","Watch It","Fresh Evidence","Dirty Work","Child's Play","Power Play","Close Surveillance","Delivery Method","Team Building","Fully Catered","Headliners","VCIA Takedown","Sunset","Starting From Zero"]},
{id:"ch5",chapter:5,label:"Top of the World, Ma",missions:[
"Bird in the Hand","Taking Liberties","VC Baby","Doggie Bag","Operation Savage Glory","Protective Custody","The End of the Road"]}
];
const sideGroups = [
{chapter:1,group:"Shirley",missable:true,items:["Get Shirley's Rum","Steal the Scooter"]},
{chapter:1,group:"Home / Lucia errands",items:["Coming Home (Optional Missions)","Pick up Groceries","Drop Off Groceries","Buy Flowers","Buy Lucia a Necklace","Get The Chop","Get Lucia's Clothes","Deposit Cash Into BuckMe","Save for the Future","Find the Lost Drugs","Clock Out","Building a Life","Donnie's Lost Drugs"]},
{chapter:1,group:"Kenton",items:["Search the Dive Sites","Check in with Kenton","Maritime Dispute"]},
{chapter:1,group:"Cal",items:["Catch a Bigger Fish"]},
{chapter:1,group:"Kirk / Skunk Ape",night:true,items:["Search for the Skunk Ape (Skunk Apeology 101)","Search for Tree Effigies","Help Kirk Find Mr. Mangrove (Advanced Skunk Apeonomics)"]},
{chapter:2,group:"Kyle",items:["Check Out McKittrick Farm","Collect Chemicals for Kyle","Buddy?"]},
{chapter:2,group:"Alvan",items:["Gellhorn's Missing Tourists","Missing Person (Return to the Trophy Room)"]},
{chapter:2,group:"Moses",items:["Steal Vehicles for Moses","Collect Moses' Gift"]},
{chapter:2,group:"Billy",items:["Thrillbillies","Twist Wrist, Smash, Grab","Mall Rats","The Impaler","Hometown Heroes"]},
{chapter:2,group:"Bret Vogel",character:"Jason",items:["Veteran Hunted","Bret's Target Decks"]},
{chapter:2,group:"Wyman",exclusive:true,items:["Find Cars for Wyman"]},
{chapter:2,group:"Activities / jobs",items:["Pick Up A Gun","New Look","How Do I Look?","Painkiller Supplier","Behind on Payments","Take Care of Jason","Overnight Charges","Hit Avery Pawn","Hit Kingpin Bowling","Impounded Vehicle","Prepare for Vice City"]},
{chapter:3,group:"Yago",character:"Jason",missable:true,items:["Join a Street Race","Bumper to Bumper","Race Against Yago","Brother to Brother"]},
{chapter:3,group:"Andy / Cellerica",character:"Lucia",items:["Climbing the Cellerichain (Part 1)","Climbing the Cellerichain (Part 2)","Climbing the Cellerichain (Part 3)","Pay the Cellerica Fee","Peach!","Read the Label","Puff Puff Pass"]},
{chapter:3,group:"Yasmani",items:["Yasmani's ATM Jobs","Yasmani's Payday Loan Jobs","Steal the Gold Blammer","Yasmani's Bank Jobs","That's Where the Money Is…","Tail the Security Van"]},
{chapter:3,group:"Randy",items:["Randy's Wish List","Steal the Coquette D10","Dale Mamba","Mansion Thrax","Delivery Day","Collect the Tempesta"]},
{chapter:3,group:"Tyrone",items:["Take Out Kitty Litter","Spin On This","Tyrone's Gift"]},
{chapter:3,group:"Dunk",items:["Dunk's Robbery Tips"]},
{chapter:3,group:"Papa Audacity",items:["The Unknown Stuntman","Trial by Tire","Quit Your Job, Sell Your House","AudaCity Stunts","Catching a Whale","The Audacity"]},
{chapter:3,group:"Heist prep / other jobs",items:["Get Your Wheels","Send Money to Lorena","Encrypted Hard Drive","Meet the Heders","Yasmani's Jewelry Jobs","Dubious Provenance (Part 2)","Kitty Litter Labs","Raul's Next Job","Send More Money to Lorena"]},
{chapter:4,group:"Eddie Acosta",soloOnly:true,items:["Attend Eddie Acosta's Party"]},
{chapter:4,group:"Pilot Pete",character:"Jason",items:["The Last Mile: Passing the Torch","The Last Mile: Backseat Pilot","Pete's Deliveries: Southpoint Airfield","Pete's Deliveries: Avery Allen & Co.","Deliver Packages"]},
{chapter:4,group:"Shayna",character:"Lucia",missable:true,items:["This is a Free Call From…"]},
{chapter:4,group:"Nate / VCIA preparation",character:"Lucia",items:["Blood Sweat and Gear","Call Nate","Nate Will Be in Touch","Heist Plans in Place","Tie Up Loose Ends","Call Valentina Back"]},
{chapter:4,group:"Pool Day",missable:true,items:["Pool Day"]},
{chapter:4,group:"Dates / encounters",items:["It's A Date!","Bad Driver!","Dre'Quan's Gift","Pay Abe's Fee","Rafa's Kidnapping","That’s Where The Money Is…"]},
{chapter:5,group:"Abe / endgame",items:["Honest Abe","Unfinished Business","Pay Abe's Fee","Endings"]},
{chapter:5,group:"The End of the Road / dialogue-mentioned escape plans",parallel:true,anchorMission:"The End of the Road",evidenceStatus:"FILE_EVIDENCE",source:"LeonidaPedia extraction of BIL_FINAL dialogue and objectives",sourceUrls:["https://www.leonidapedia.wiki/missions/the-end-of-the-road-bil-final","https://www.leonidapedia.wiki/code/programs/billionaire-finale"],items:["Southwind airfield — Dodo escape proposed, then declined in dialogue","Cal Hampton — boat escape plan chosen in dialogue"]},
{chapter:1,group:"Home Sweet Home / Andy rescue",parallel:true,anchorMission:"Home Sweet Home",evidenceStatus:"FILE_EVIDENCE",confidence:"CODE_CONFIRMED",source:"BIL_HOUSE mission script and objective text",sourceUrls:["https://www.leonidapedia.wiki/missions/home-sweet-home","https://www.leonidapedia.wiki/code/programs/home-sweet-home"],desc:"The published extracted mission objectives place Andy on the scripted escape sequence: Go to Andy, get in Andy's car, lose the cops and escape Key Lento. The mission fails if Andy dies or her car is destroyed. Andy's Biker Jacket is listed among the mission award items. This source does not establish an optional Andy-vs-Brian-vs-boat choice.",items:["Andy — scripted mission escape route; Andy's Biker Jacket is a mission award"]},
{chapter:1,group:"Home Sweet Home / independent escape routes",parallel:true,anchorMission:"Home Sweet Home",evidenceStatus:"PLAYER_OBSERVATION",confidence:"PLAYER_OBSERVATION",source:"Player reports and independent walkthroughs",sourceUrls:["https://www.gtabible.com/missions/home-sweet-home/","https://gtaculture.com/missions/gta-6-home-sweet-home-mission","https://www.reddit.com/r/grandtheftauto/comments/1ymkk5o/real_data_the_most_missable_items_in_gta_6/"],desc:"Player / guide reports describe solo, car or water escape variants, but the currently available extracted objective sequence sends Lucia to Andy and then her car. Keep these reports visible as unresolved leads; do not present them as confirmed selectable branches until RPF control flow or reproducible in-game evidence verifies them.",items:["Reported solo / car escape variant — not verified against the extracted objective sequence","Reported water / boat escape variant — not verified against the extracted objective sequence"]},
{chapter:1,group:"Home Sweet Home / Brian aircraft route",parallel:true,anchorMission:"Home Sweet Home",evidenceStatus:"PLAYER_OBSERVATION",confidence:"PLAYER_OBSERVATION",source:"Community guide claim; pending direct script / gameplay verification",sourceUrls:["https://denofgamerz.com/gta-6/missions/home-sweet-home","https://www.leonidapedia.wiki/code/programs/home-sweet-home"],desc:"Aircraft escape via Brian's Marina is reported by the player and in a guide. The published Home Sweet Home objective list instead names Andy as the scripted escape route. The report remains a testable lead pending direct RPF/control-flow inspection or a reproducible gameplay checkpoint.",items:["Brian's Marina — aircraft / seaplane escape (unverified player / guide lead)"]},
{chapter:0,group:"Any chapter",items:["The Final Flush","Retest Freddie's Defenses","By Invitation Only","Bring Out the Chimp","Sisters of the Sea","Twin Flames","Dodo Rise","Scarlet Sun"]},
{chapter:0,group:"No Paws Clause",missable:true,items:["No Paws Clause"]},
{chapter:0,group:"Secret / unmarked events",missable:false,items:["President Russo (Brainwashing)","One for the Road","Mind Maze Mushroom","Hyde Island Kidnapping","Drug Deal Sniper","Circles of Hell","Ghost Ship","Pelican Valley Outpost","Lake Tallaloko Locked Cabin"]},
{chapter:0,group:"Long-range hidden-event hypotheses",confidence:"community-theory",evidenceStatus:"COMMUNITY_THEORY",source:"Player research hypotheses; pending RPF and in-game verification",desc:"Exploratory condition chains only. Items, locations, timing and astronomical factors may be linked, but no causal relationship or ending impact is confirmed. Keep every condition separately testable and preserve uncertainty.",items:["Cal's glasses + Laser Room / Cititen of Sera celestial alignment","Donnie's revolver and aviators as possible long-range ending prerequisites","Lake Tallaloko + Dalton Island + monument / symbol visit sequence"]}
];
const slug=s=>s.toLowerCase().normalize("NFKD").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const quests=[];
for(const ch of chapters){
 let prev=null;
 ch.missions.forEach((name,i)=>{
  const id=slug(name)+"-"+ch.chapter+"-"+(i+1);
  const links=prev?[{id:prev,relation:"walkthrough-order"}]:[];
  quests.push({id,name,kind:"main",chapter:ch.chapter,chapterName:ch.label,sequence:i+1,character:({ "Dealer's Choice":"Jason","Mami Knows Best":"Lucia","Here, Kitty Kitty":"Jason","Boobie Time":"Jason","Car Service":"Lucia","Crosstown Traffic":"Lucia / Jason","Ride or Die":"Jason","The Missing Link":"Lucia","South Leonida Real Estate":"Lucia","Making Gainz":"Lucia","Blood Sweat and Gear":"Lucia","Too Much Baggage":"Jason","Watch It":"Jason","Amateur Hour":"Lucia","Call Nate":"Lucia","Cash Injections":"Lucia","Adventures in Babysitting":"Jason","Rafa's Kidnapping":"Jason","Fresh Evidence":"Jason","Power Play":"Lucia","Close Surveillance":"Jason","Delivery Method":"Jason","Team Building":"Lucia"})[name]||"Jason / Lucia",missable:false,pointOfNoReturn:["Tourist Trap","Checking Out","The Cartel Heist","Sunset","Protective Custody"].includes(name),warning:name==="Tourist Trap"?"Chapter 1 transition: BuckMe family savings are retained; loose cash is lost. Spend remaining cash before starting.":name==="Checking Out"?"Chapter 2 transition: finish any optional work you still want to do before moving on.":["The Cartel Heist","Sunset","Protective Custody"].includes(name)?"Major story transition / possible lockout: make a manual save and verify remaining optional work.":"",confidence:"guide-order",links,source:"PC Gamer chapter list / GTA Series Videos walkthrough",sourceUrls:["https://www.pcgamer.com/games/grand-theft-auto/gta-6-mission-list/","https://www.youtube.com/watch?v=OlNeESSLbvs"],desc:"Story-Mission. Die Reihenfolge folgt einem Walkthrough-Index; sie ist nicht automatisch ein nachgewiesenes hartes Freischalt-Gate."});
  prev=id;
 });
}
for(const g of sideGroups){
 let prev=null;
 g.items.forEach((name,i)=>{
  const id=slug(name)+"-side-"+g.chapter+"-"+slug(g.group)+"-"+(i+1);
  const chapter= g.chapter||null;
  const anchor=g.anchorMission?quests.find(q=>q.name===g.anchorMission&&q.kind==="main"):(chapter?quests.find(q=>q.chapter===chapter&&q.kind==="main"):null);
  const knownChains=["Shirley","Kenton","Kirk / Skunk Ape","Kyle","Alvan","Moses","Billy","Bret Vogel","Yago","Andy / Cellerica","Randy","Tyrone","Papa Audacity","Pilot Pete","Abe / endgame"];const relation=knownChains.includes(g.group)?"questline":"group-list";const links=g.parallel?(anchor?[{id:anchor.id,relation:"dialogue-evidence"}]:[]):(prev?[{id:prev,relation}]:(anchor?[{id:anchor.id,relation:"chapter-context"}]:[]));
  quests.push({id,name,kind:"side",chapter,chapterName:chapters.find(c=>c.chapter===chapter)?.label||"Any chapter",group:g.group,character:g.character||"Variable",missable:!!g.missable&&(g.group!=="Yago"||name==="Race Against Yago"),exclusive:!!g.exclusive,soloOnly:!!g.soloOnly,nightOnly:!!g.night&&(name.includes("Skunk Apeology")||name.includes("Advanced Skunk")),confidence:g.confidence||(g.parallel?"file-evidence":g.group==="Secret / unmarked events"?"discovery-list":"sidequest-list"),links,source:g.source||"PowerPyx Strangers & Freaks / Optional Missions index",sourceUrls:g.sourceUrls||["https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/"],evidenceStatus:g.evidenceStatus||null,desc:g.desc||(g.parallel?"Dialog-/Skriptfund aus BIL_FINAL: Diese Einträge dokumentieren im Spieltext erwähnte Fluchtpläne, nicht zwei bestätigte spielbare Enden. Southwind/Dodo wird von Jason vorgeschlagen; Lucia lehnt den Plan ausdrücklich ab. Anschließend sagt Jason, sie würden zu Cal fahren und dessen Boot nehmen. Die Missionsziele führen nach Cal's Haus und weiter nach Fleming Key. Ob alternative Eingaben/Verzweigungen existieren oder das Story-Ende beeinflussen, ist nicht belegt. Quelle: LeonidaPedia, The End of the Road (part 2), Xbox v1.0.2.1.":"Optionale Quest, Aktivität oder Ereignis. Der genaue Trigger und die Verfügbarkeit können vom Kapitel, Charakter, Ingame-Zeitpunkt oder vorherigen Ereignissen abhängen; Kanten zeigen zunächst den Questgruppen-Kontext.")});
  if(!g.parallel)prev=id;
 });
}
export const questsData = quests;
export const chaptersData = chapters.map(({chapter,label})=>({chapter,label}));
