
const play=[["🌈","Let’s Explore","రంగులు, ఆకారాలు, బొమ్మలు","#fff0d5"],["🔤","Letter Fun","అక్షరాలతో ఆటలు","#e9efff"],["🔢","Number Fun","సంఖ్యలు నేర్చుకుందాం","#e6f7ed"],["🐘","Picture World","బొమ్మలు చూద్దాం","#ffebed"],["✍️","Little Fingers","గీతలు గీయడం","#f0eaff"],["🎵","Rhymes & Stories","పాటలు, కథలు","#e4f5fa"]];
const nursery=[["🔠","English Alphabet","A B C నేర్చుకుందాం","#e9efff"],["అ","తెలుగు అక్షరాలు","అ ఆ ఇ ఈ","#fff0d5"],["✏️","Writing Practice","రాయడం సాధన","#f0eaff"],["🔢","Numbers & Counting","లెక్కలు నేర్చుకుందాం","#e6f7ed"],["🐦","Words & Pictures","పదాలు, బొమ్మలు","#e4f5fa"],["🎠","Play & Stories","ఆటలు, కథలు","#ffebed"]];
const grid=document.getElementById("activities"),toast=document.getElementById("toast");let current="play",timer;
function showToast(msg){toast.textContent=msg;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),1900)}
function render(){const items=current==="play"?play:nursery;grid.innerHTML=items.map(([ico,title,sub,color])=>'<button class="tile" style="--tile:'+color+'"><span class="ico">'+ico+'</span><b>'+title+'</b><small>'+sub+'</small></button>').join("");document.getElementById("dashTitle").textContent=current==="play"?"Playkids ప్రపంచం":"Nursery ప్రపంచం";grid.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>showToast("త్వరలో మనం ఈ ఆట ఆడుకుందాం! 🎈")))} function openDashboard(level){current=level;render();document.getElementById("chooseScreen").classList.add("hidden");document.getElementById("dashboard").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})}
document.querySelectorAll(".level").forEach(b=>b.addEventListener("click",()=>openDashboard(b.dataset.level))); document.getElementById("switchLevel").addEventListener("click",()=>{document.getElementById("dashboard").classList.add("hidden");document.getElementById("chooseScreen").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})});
function openStoriesScreen(){
 const choose=document.getElementById("chooseScreen");
 const dashboard=document.getElementById("dashboard");
 const stories=document.getElementById("storiesScreen");
 const browse=document.getElementById("storyBrowse");
 const reader=document.getElementById("storyReader");
 if(!stories||!browse||!reader){showToast("కథల విభాగం లోడ్ కాలేదు. మళ్లీ ప్రయత్నించండి.");return}
 choose.classList.add("hidden");
 dashboard.classList.add("hidden");
 reader.classList.add("hidden");
 browse.classList.remove("hidden");
 stories.classList.remove("hidden");
 activeStoryCategory="all";
 document.querySelectorAll("#storyCategories [data-cat]").forEach(x=>x.classList.remove("active"));
 const allButton=document.querySelector(".story-all-button");
 if(allButton)allButton.classList.add("active");
 renderStoryList();
 window.scrollTo({top:0,behavior:"smooth"});
}
document.querySelectorAll(".nav button").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll(".nav button").forEach(x=>x.classList.toggle("active",x===b));
 const tab=b.dataset.tab;
 document.getElementById("dashboard").classList.add("hidden");
 if(tab==="home"){
  document.getElementById("storiesScreen").classList.add("hidden");
  document.getElementById("chooseScreen").classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
 }else if(tab==="stories"){
  openStoriesScreen();
 }else if(tab==="rhymes"){
  document.getElementById("storiesScreen").classList.add("hidden");
  document.getElementById("chooseScreen").classList.remove("hidden");
  showToast("తెలుగు, English పాటలు త్వరలో వస్తాయి! 🎵");
 }else if(tab==="myspace"){
  document.getElementById("storiesScreen").classList.add("hidden");
  document.getElementById("chooseScreen").classList.remove("hidden");
  showToast("నా బుల్లి ప్రపంచం త్వరలో సిద్ధమవుతుంది! 🌟");
 }
}));
let appMuted=false, deferredInstall=null;

/* Seven-day Telugu welcome cycle. Each speaker button plays only that speaker's full dialogue. */
const weeklyDialogues=[
 {day:"సోమవారం",suri:"హాయ్ చిన్నారులూ! కొత్త వారం వచ్చేసింది. ఈ రోజు కొత్త విషయాలు నేర్చుకోవడానికి సిద్ధమా?",subbu:"రండి పిల్లలూ! ఆనందంగా ఆడుకుందాం, కొత్త విషయాలు నేర్చుకుందాం!"},
 {day:"మంగళవారం",suri:"చిన్నారులూ! మన చుట్టూ ఎన్ని రంగులు చూశారా? ఎరుపు, పసుపు, ఆకుపచ్చ… మీకు ఏ రంగు ఇష్టం?",subbu:"రండి పిల్లలూ! రంగుల బొమ్మలతో సరదాగా ఆడుకుందాం!"},
 {day:"బుధవారం",suri:"హలో పిల్లలూ! ఈ రోజు మనం అక్షరాలతో స్నేహం చేద్దామా? అ… ఆ… ఇ… ఈ…",subbu:"రండి పిల్లలూ! అక్షరాలు పలుకుదాం, కొత్త పదాలు తెలుసుకుందాం!"},
 {day:"గురువారం",suri:"చిన్నారులూ! ఒకటి, రెండు, మూడు… మనం కలిసి లెక్కపెడదామా?",subbu:"రండి పిల్లలూ! వేళ్లతో లెక్కపెడదాం, ఆటల్లో సంఖ్యలు నేర్చుకుందాం!"},
 {day:"శుక్రవారం",suri:"హాయ్ పిల్లలూ! ఈ రోజు చక్కని పాటలు పాడుదామా? మంచి కథలు విందామా?",subbu:"రండి పిల్లలూ! పాటలు పాడుతూ, మంచి కథలు విందాం!"},
 {day:"శనివారం",suri:"హలో చిన్నారులూ! ఈ రోజు బొమ్మలు, ఆకారాలు, సరదా ఆటలతో ఆడుకుందామా?",subbu:"రండి పిల్లలూ! ఆడుతూ కొత్త విషయాలు తెలుసుకుందాం. భలే సరదాగా ఉంటుంది!"},
 {day:"ఆదివారం",suri:"శుభోదయం చిన్నారులూ! ఈ రోజు మనం మంచి మాటలు తెలుసుకుందాం. అందరితో మంచిగా ఉందాం!",subbu:"రండి పిల్లలూ! నవ్వుతూ ఉందాం, అందరికీ సహాయం చేద్దాం!"}
];
const dayIndex=(new Date().getDay()+6)%7;
const todayDialogue=weeklyDialogues[dayIndex];
let voiceRun=0;
function makeTeluguUtterance(message){
 const u=new SpeechSynthesisUtterance(message);
 u.lang="te-IN";u.rate=.88;u.pitch=1.08;
 const telugu=window.speechSynthesis.getVoices().find(v=>/^te[-_]/i.test(v.lang));
 if(telugu)u.voice=telugu;
 return u;
}
function speakDialogue(role){
 if(appMuted){showToast("ముందుగా Speaker ఆన్ చేయండి 🔊");return}
 if(!("speechSynthesis" in window)){showToast("ఈ బ్రౌజర్‌లో voice అందుబాటులో లేదు");return}
 voiceRun++;
 window.speechSynthesis.cancel();
 const intro=role==="suri"?"నమస్తే చిన్నారులూ! నేను సూరి. ":"రండి అల్లరి పిడుగులూ! నేను సుబ్బు. ";
 const dialogue=role==="suri"?todayDialogue.suri:todayDialogue.subbu;
 window.speechSynthesis.speak(makeTeluguUtterance(intro+dialogue));
}
document.querySelectorAll(".voice-play").forEach(b=>b.addEventListener("click",()=>speakDialogue(b.dataset.role)));


/* 39 original, gentle Telugu stories for little learners */
const littleStories=window.littleStories;
const storyCategories=window.storyCategories;

let activeStoryCategory="all",activeStory=null;
function renderStoryList(){
 const list=document.getElementById("storyList");
 const data=littleStories.map((x,i)=>({x,i})).filter(({x})=>activeStoryCategory==="all"||x[0]===activeStoryCategory);
 document.getElementById("storyListTitle").textContent=activeStoryCategory==="all"?"మన కథలన్నీ":storyCategories[activeStoryCategory];
 list.innerHTML=data.map(({x,i})=>'<button class="story-card '+x[0]+'-story-card" data-story="'+i+'"><span class="story-card-art"><i></i><i></i><strong>'+x[1]+'</strong></span><span class="story-card-copy"><b>'+x[2]+'</b><small>'+storyCategories[x[0]]+'</small></span></button>').join("");
 if(!data.length){list.innerHTML='<p class="story-empty">ఈ విభాగంలో కథలు కనిపించడం లేదు. అన్ని కథలు ఎంచుకుని చూడండి.</p>';return;}list.querySelectorAll("[data-story]").forEach(b=>b.addEventListener("click",()=>openStory(Number(b.dataset.story))));
}
function openStory(i){
 activeStory=i;const x=littleStories[i];stopStoryVoice();document.getElementById("storyBrowse").classList.add("hidden");const reader=document.getElementById("storyReader");reader.classList.remove("hidden");
 const storyText=String(x[3]||"").replace(/([.!?।])\s+/g,"$1\n");const storyParagraphs=storyText.split(/\n+/).filter(Boolean).map((line,n)=>'<p><span>'+(n+1)+'</span>'+line+'</p>').join("");
reader.innerHTML='<button class="story-back" id="storyBack">← కథలన్నీ</button><div class="story-reader"><span class="story-tag">'+storyCategories[x[0]]+'</span><div class="story-visual '+x[0]+'-visual"><div class="visual-sun"></div><div class="visual-cloud cloud-a"></div><div class="visual-cloud cloud-b"></div><div class="visual-ground"></div><div class="visual-main">'+x[1]+'</div><span class="visual-spark spark-a">✦</span><span class="visual-spark spark-b">✧</span></div><h2>'+x[2]+'</h2><div class="story-body">'+storyParagraphs+'</div><div class="story-listen-actions"><button class="story-voice" id="readFullStory">📖 కథ వినండి</button><button class="story-voice subbu-voice" id="readMoral">🌟 నీతి వినండి</button><button class="story-voice" id="readGood">👍 మంచి పనులు</button><button class="story-voice subbu-voice" id="readCareful">💡 చేయకూడనివి</button></div><div class="story-insight"><b>🌟 కథలో నీతి</b>'+x[4]+'</div><div class="story-insight"><b>🌱 మనం నేర్చుకోవలసినవి</b>'+x[5]+'</div><div class="story-goodbad"><div class="story-good"><b>👍 మంచి పనులు</b><br>'+x[6]+'</div><div class="story-care"><b>💡 చేయకూడనివి</b><br>'+x[7]+'</div></div><div class="story-question"><b>🤔 సూరి అడిగే చిన్న ప్రశ్న</b><br>'+x[8]+'<button id="storyAnswer">సుబ్బూ, సమాధానం చెప్పు!</button></div></div>';
 document.getElementById("storyBack").addEventListener("click",closeStory);
 document.getElementById("readFullStory").addEventListener("click",()=>readStoryPartByPart(i,"story"));
 document.getElementById("readMoral").addEventListener("click",()=>readStoryPartByPart(i,"moral"));
 document.getElementById("readGood").addEventListener("click",()=>readStoryPartByPart(i,"good"));
 document.getElementById("readCareful").addEventListener("click",()=>readStoryPartByPart(i,"careful"));
 document.getElementById("storyAnswer").addEventListener("click",()=>{showToast("చాలా బాగుంది చిన్నారులూ! కలిసి ఆలోచిద్దాం 🌟");readStoryPartByPart(i,"question")});
 window.scrollTo({top:0,behavior:"smooth"});
}
function closeStory(){stopStoryVoice();document.getElementById("storyReader").classList.add("hidden");document.getElementById("storyBrowse").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})}
let storyVoiceToken=0;
function stopStoryVoice(){storyVoiceToken++;if("speechSynthesis" in window)window.speechSynthesis.cancel()}
function speakStoryPart(text,role,token,done){if(token!==storyVoiceToken||appMuted)return;const u=new SpeechSynthesisUtterance(text);u.lang="te-IN";u.rate=role==="suri"?.87:.92;u.pitch=role==="suri"?1.08:1.16;const v=window.speechSynthesis.getVoices().find(v=>/^te[-_]/i.test(v.lang));if(v)u.voice=v;u.onend=()=>{if(token===storyVoiceToken&&done)done()};window.speechSynthesis.speak(u)}
function readStoryPartByPart(i,part){
 if(appMuted){showToast("ముందుగా Speaker ఆన్ చేయండి 🔊");return}
 if(!("speechSynthesis" in window)){showToast("ఈ ఫోన్‌లో voice అందుబాటులో లేదు");return}
 stopStoryVoice();const token=storyVoiceToken,x=littleStories[i];
 const content={story:x[2]+". "+x[3],moral:"కథలో నీతి. "+x[4]+". మనం నేర్చుకోవలసినవి. "+x[5],good:"మంచి పనులు. "+x[6],careful:"మనం జాగ్రత్తపడాల్సినవి. "+x[7],question:"సూరి అడిగే ప్రశ్న. "+x[8]}[part];
 const intro=part==="story"?"హాయ్ చిన్నారులూ! నేను సూరి. రండి, ఈ కథ విందాం. ":"";
 speakStoryPart(intro+content,part==="careful"?"subbu":"suri",token);
}
document.getElementById("storyCategories").querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{activeStoryCategory=b.dataset.cat;document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("active",x===b));renderStoryList();document.getElementById("storyListTitle").scrollIntoView({behavior:"smooth",block:"start"})}));
document.querySelector(".story-all-button").addEventListener("click",()=>{activeStoryCategory="all";document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("active",x.classList.contains("story-all-button")));renderStoryList();document.getElementById("storyListTitle").scrollIntoView({behavior:"smooth",block:"start"})});
renderStoryList();

function updateOnline(){const el=document.getElementById("onlineStatus");const online=navigator.onLine;el.innerHTML=online?'<svg viewBox="0 0 24 24"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 3 21 21M5 12.5a10 10 0 0 1 7-2.8M8.5 16a5 5 0 0 1 7 0"/></svg>';el.classList.toggle("offline",!online);el.title=online?"Online":"Offline";el.setAttribute("aria-label",el.title)}
window.addEventListener("online",updateOnline);window.addEventListener("offline",updateOnline);updateOnline();
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;document.getElementById("installBtn").classList.remove("hidden")});
window.addEventListener("appinstalled",()=>{deferredInstall=null;document.getElementById("installBtn").classList.add("hidden");showToast("యాప్ ఇన్‌స్టాల్ అయింది! 🎉")});
document.getElementById("installBtn").addEventListener("click",async()=>{if(deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null}else showToast("బ్రౌజర్ మెనూలో Add to Home screen ఎంచుకోండి")});
if(window.matchMedia("(display-mode: standalone)").matches||navigator.standalone)document.getElementById("installBtn").classList.add("hidden");
document.getElementById("soundBtn").addEventListener("click",()=>{appMuted=!appMuted;if(appMuted&&"speechSynthesis" in window){voiceRun++;window.speechSynthesis.cancel();stopStoryVoice();}const b=document.getElementById("soundBtn");b.innerHTML=appMuted?'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6"/></svg>':'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';b.classList.toggle("muted",appMuted);showToast(appMuted?"శబ్దం ఆఫ్‌లో ఉంది":"శబ్దం ఆన్‌లో ఉంది 🔊")});
const brandModal=document.getElementById("brandModal");document.getElementById("signatureBtn").addEventListener("click",()=>brandModal.classList.remove("hidden"));document.getElementById("closeBrand").addEventListener("click",()=>brandModal.classList.add("hidden"));brandModal.addEventListener("click",e=>{if(e.target===brandModal)brandModal.classList.add("hidden")});document.addEventListener("keydown",e=>{if(e.key==="Escape")brandModal.classList.add("hidden")});
render();
