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
{chapter:0,group:"Any chapter",items:["The Final Flush","Retest Freddie's Defenses","By Invitation Only","Bring Out the Chimp","Sisters of the Sea","Twin Flames","Dodo Rise","Scarlet Sun"]},
{chapter:0,group:"No Paws Clause",missable:true,items:["No Paws Clause"]},
{chapter:0,group:"Secret / unmarked events",missable:false,items:["President Russo (Brainwashing)","One for the Road","Mind Maze Mushroom","Hyde Island Kidnapping","Drug Deal Sniper","Circles of Hell","Ghost Ship","Pelican Valley Outpost","Lake Tallaloko Locked Cabin"]}
];
const videoByQuestId = {
"gellhorn-s-missing-tourists-side-2-alvan-1": {provider:"youtube",id:"amCW1LNOU68",language:"en",title:"GTA 6 - Gellhorn's Missing Tourists Locations Walkthrough",channel:"PowerPyx",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=amCW1LNOU68",confidence:"guide-video"},
"search-for-the-skunk-ape-skunk-apeology-101-side-1-kirk-skunk-ape-1": {provider:"youtube",id:"eiYe8p13MPo",language:"en",title:"GTA 6 - Skunk Ape Mission Walkthrough (All Decisions and Rewards)",channel:"IGN",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=eiYe8p13MPo",confidence:"guide-video"},
"search-for-tree-effigies-side-1-kirk-skunk-ape-2": {provider:"youtube",id:"eiYe8p13MPo",language:"en",title:"GTA 6 - Skunk Ape Mission Walkthrough (All Decisions and Rewards)",channel:"IGN",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=eiYe8p13MPo",confidence:"guide-video"},
"help-kirk-find-mr-mangrove-advanced-skunk-apeonomics-side-1-kirk-skunk-ape-3": {provider:"youtube",id:"eiYe8p13MPo",language:"en",title:"GTA 6 - Skunk Ape Mission Walkthrough (All Decisions and Rewards)",channel:"IGN",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=eiYe8p13MPo",confidence:"guide-video"},
"the-unknown-stuntman-side-3-papa-audacity-1": {provider:"youtube",id:"XQQhMJuXUQc",language:"en",title:"GTA 6 Papa Audacity (Unknown Stuntman) Full Questline Walkthrough",channel:"ZaFrostPet",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=XQQhMJuXUQc",confidence:"guide-video"},
"trial-by-tire-side-3-papa-audacity-2": {provider:"youtube",id:"XQQhMJuXUQc",language:"en",title:"GTA 6 Papa Audacity (Unknown Stuntman) Full Questline Walkthrough",channel:"ZaFrostPet",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=XQQhMJuXUQc",confidence:"guide-video"},
"quit-your-job-sell-your-house-side-3-papa-audacity-3": {provider:"youtube",id:"XQQhMJuXUQc",language:"en",title:"GTA 6 Papa Audacity (Unknown Stuntman) Full Questline Walkthrough",channel:"ZaFrostPet",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=XQQhMJuXUQc",confidence:"guide-video"},
"audacity-stunts-side-3-papa-audacity-4": {provider:"youtube",id:"XQQhMJuXUQc",language:"en",title:"GTA 6 Papa Audacity (Unknown Stuntman) Full Questline Walkthrough",channel:"ZaFrostPet",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=XQQhMJuXUQc",confidence:"guide-video"},
"catching-a-whale-side-3-papa-audacity-5": {provider:"youtube",id:"XQQhMJuXUQc",language:"en",title:"GTA 6 Papa Audacity (Unknown Stuntman) Full Questline Walkthrough",channel:"ZaFrostPet",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=XQQhMJuXUQc",confidence:"guide-video"},
"the-audacity-side-3-papa-audacity-6": {provider:"youtube",id:"XQQhMJuXUQc",language:"en",title:"GTA 6 Papa Audacity (Unknown Stuntman) Full Questline Walkthrough",channel:"ZaFrostPet",startSeconds:0,sourceUrl:"https://www.youtube.com/watch?v=XQQhMJuXUQc",confidence:"guide-video"}
};
const mapPositionsByQuestId = {
"search-for-the-skunk-ape-skunk-apeology-101-side-1-kirk-skunk-ape-1":[{gameX:-3803,gameY:-3391,mapX:393.156,mapY:617.969,lng:-27.7226257,lat:17.5615558,near:"Watson Bay",county:"Mariana County",missionKey:"CSS_MMGMP",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/skunk-apeology-101",confidence:"verified"}],
"help-kirk-find-mr-mangrove-advanced-skunk-apeonomics-side-1-kirk-skunk-ape-3":[{gameX:-3283,gameY:-5045,mapX:409.406,mapY:669.656,lng:-27.0085144,lat:15.3835154,near:"Key Lento",county:"Mariana County",missionKey:"CSS_MMGHH",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/advanced-skunk-apeonomics",confidence:"verified"}],
"the-unknown-stuntman-side-3-papa-audacity-1":[{gameX:1559,gameY:-342,mapX:560.719,mapY:522.688,lng:-20.3590393,lat:21.5067409,near:"Vice Beach",county:"Vice-Dale County",missionKey:"CSC_STU_INTRO",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/the-unknown-stuntman",confidence:"verified"},{gameX:1563,gameY:-345,mapX:560.844,mapY:522.781,lng:-20.3535461,lat:21.5029078,near:"Vice Beach",county:"Vice-Dale County",missionKey:"CSC_STU_INTRO",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/the-unknown-stuntman",confidence:"verified"}],
"trial-by-tire-side-3-papa-audacity-2":[{gameX:-1111,gameY:1513,mapX:477.281,mapY:464.719,lng:-24.0257263,lat:23.856954,near:"La Perle",county:"Vice-Dale County",missionKey:"CSC_STU_FSTNT",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/trial-by-tire",confidence:"verified"},{gameX:-1110,gameY:1511,mapX:477.313,mapY:464.781,lng:-24.024353,lat:23.854442,near:"La Perle",county:"Vice-Dale County",missionKey:"CSC_STU_FSTNT",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/trial-by-tire",confidence:"verified"}],
"quit-your-job-sell-your-house-side-3-papa-audacity-3":[{gameX:-1131,gameY:-2046,mapX:476.656,mapY:575.938,lng:-24.0531921,lat:19.3137354,near:"Peacock Bay",county:"Vice-Dale County",missionKey:"CSC_STU_STADM",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/quit-your-job-sell-your-house",confidence:"verified"},{gameX:-1134,gameY:-2037,mapX:476.563,mapY:575.656,lng:-24.057312,lat:19.325399,near:"Peacock Bay",county:"Vice-Dale County",missionKey:"CSC_STU_STADM",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/quit-your-job-sell-your-house",confidence:"verified"}],
"audacity-stunts-side-3-papa-audacity-4":[{gameX:-3770,gameY:-376,mapX:394.188,mapY:523.75,lng:-27.6773071,lat:21.4632934,near:"VCIA",county:"Mariana County",missionKey:"CSC_STU_STN08",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/audacity-stunts-vcia",confidence:"verified"},{gameX:-3768,gameY:-381,mapX:394.25,mapY:523.906,lng:-27.6745605,lat:21.456903,near:"VCIA",county:"Mariana County",missionKey:"CSC_STU_STN08",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/audacity-stunts-vcia",confidence:"verified"},{gameX:-500,gameY:-461,mapX:496.375,mapY:526.406,lng:-23.1866455,lat:21.3546182,near:"Downtown",county:"Vice-Dale County",missionKey:"CSC_STU_STN06",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/audacity-stunts-downtown",confidence:"verified"},{gameX:-501,gameY:-462,mapX:496.344,mapY:526.438,lng:-23.1880188,lat:21.3533392,near:"Downtown",county:"Vice-Dale County",missionKey:"CSC_STU_STN06",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/audacity-stunts-downtown",confidence:"verified"}],
"catching-a-whale-side-3-papa-audacity-5":[{gameX:-832,gameY:4399,mapX:486,mapY:374.531,lng:-23.6425781,lat:27.4290708,near:"Waning Sands",county:"Leonard County",missionKey:"CSC_STU_PLANE",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/catching-a-whale",confidence:"verified"}],
"the-audacity-side-3-papa-audacity-6":[{gameX:-859,gameY:-803,mapX:485.156,mapY:537.094,lng:-23.679657,lat:20.9165486,near:"Tequesta",county:"Vice-Dale County",missionKey:"CSC_STU_PARTY",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/the-audacity",confidence:"verified"},{gameX:-879,gameY:-819,mapX:484.531,mapY:537.594,lng:-23.7071228,lat:20.8960225,near:"Tequesta",county:"Vice-Dale County",missionKey:"CSC_STU_PARTY",source:"LeonidaPedia game-file activity dataset",sourceUrl:"https://leonidapedia.wiki/missions/the-audacity",confidence:"verified"}]
};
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
  const anchor=chapter?quests.find(q=>q.chapter===chapter&&q.kind==="main"):null;
  const knownChains=["Shirley","Kenton","Kirk / Skunk Ape","Kyle","Alvan","Moses","Billy","Bret Vogel","Yago","Andy / Cellerica","Randy","Tyrone","Papa Audacity","Pilot Pete","Abe / endgame"];const relation=knownChains.includes(g.group)?"questline":"group-list";const links=prev?[{id:prev,relation}]:(anchor?[{id:anchor.id,relation:"chapter-context"}]:[]);
  quests.push({id,name,kind:"side",chapter,chapterName:chapters.find(c=>c.chapter===chapter)?.label||"Any chapter",group:g.group,character:g.character||"Variable",missable:!!g.missable&&(g.group!=="Yago"||name==="Race Against Yago"),exclusive:!!g.exclusive,soloOnly:!!g.soloOnly,nightOnly:!!g.night&&(name.includes("Skunk Apeology")||name.includes("Advanced Skunk")),video:videoByQuestId[id]||null,mapPositions:mapPositionsByQuestId[id]||[],confidence:g.group==="Secret / unmarked events"?"discovery-list":"sidequest-list",links,source:"PowerPyx Strangers & Freaks / Optional Missions index",sourceUrls:["https://www.powerpyx.com/gta-6-full-walkthrough-all-missions/"],desc:name==="Honest Abe"?"GUIDE-CONFLICT: PowerPyx lists Honest Abe in Chapter 5's main progression, while PC Gamer's 91-mission list does not list it separately. Kept visible pending reconciliation.":"Optionale Quest, Aktivität oder Ereignis. Der genaue Trigger und die Verfügbarkeit können vom Kapitel, Charakter, Ingame-Zeitpunkt oder vorherigen Ereignissen abhängen; Kanten zeigen zunächst den Questgruppen-Kontext."});
  prev=id;
 });
}
export const questsData = quests;
export const chaptersData = chapters.map(({chapter,label})=>({chapter,label}));
