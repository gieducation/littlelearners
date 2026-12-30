
const play=[["🌈","Let’s Explore","రంగులు, ఆకారాలు, బొమ్మలు","#fff0d5"],["🔤","Letter Fun","అక్షరాలతో ఆటలు","#e9efff"],["🔢","Number Fun","సంఖ్యలు నేర్చుకుందాం","#e6f7ed"],["🐘","Picture World","బొమ్మలు చూద్దాం","#ffebed"],["✍️","Little Fingers","గీతలు గీయడం","#f0eaff"],["🎵","Rhymes & Stories","పాటలు, కథలు","#e4f5fa"]];
const nursery=[["🔠","English Alphabet","A B C నేర్చుకుందాం","#e9efff"],["అ","తెలుగు అక్షరాలు","అ ఆ ఇ ఈ","#fff0d5"],["✏️","Writing Practice","రాయడం సాధన","#f0eaff"],["🔢","Numbers & Counting","లెక్కలు నేర్చుకుందాం","#e6f7ed"],["🐦","Words & Pictures","పదాలు, బొమ్మలు","#e4f5fa"],["🎠","Play & Stories","ఆటలు, కథలు","#ffebed"]];
const grid=document.getElementById("activities"),toast=document.getElementById("toast");let current="play",timer;
function showToast(msg,duration=1900){toast.textContent=msg;toast.classList.add("show");clearTimeout(timer);timer=setTimeout(()=>toast.classList.remove("show"),duration)}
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
 document.body.classList.add("stories-fullscreen");
 document.querySelector(".story-category-title").classList.remove("hidden");
 document.querySelector(".story-all-button").classList.remove("hidden");
 document.getElementById("storyCategories").classList.remove("hidden");
 document.getElementById("storySectionBack").classList.add("hidden");
 document.getElementById("storyList").innerHTML="";
 document.getElementById("storyListTitle").textContent="మీకు నచ్చిన కథల విభాగాన్ని ఎంచుకోండి";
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
 if(tab!=="myspace")document.getElementById("mySpaceScreen").classList.add("hidden");
 document.getElementById("dashboard").classList.add("hidden");
 if(tab==="home"){
  document.body.classList.remove("stories-fullscreen","rhymes-fullscreen");
  document.getElementById("storiesScreen").classList.add("hidden");
  document.getElementById("rhymesScreen").classList.add("hidden");
  document.getElementById("chooseScreen").classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
 }else if(tab==="stories"){
  document.body.classList.remove("rhymes-fullscreen");
  document.getElementById("rhymesScreen").classList.add("hidden");
  openStoriesScreen();
 }else if(tab==="rhymes"){
  document.body.classList.remove("stories-fullscreen");
  window.openRhymesScreen();
 }else if(tab==="myspace"){
  document.body.classList.remove("stories-fullscreen","rhymes-fullscreen");
  document.getElementById("storiesScreen").classList.add("hidden");
  document.getElementById("rhymesScreen").classList.add("hidden");
  document.getElementById("chooseScreen").classList.add("hidden");
  document.getElementById("mySpaceScreen").classList.remove("hidden");
  window.openMySpaceScreen();
 }
}));
let appMuted=false, deferredInstall=null;
window.isAppMuted=()=>appMuted;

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
 activeStory=i;const x=littleStories[i];const narrator=i%2===0?"suri":"subbu";const narratorName=narrator==="suri"?"సూరి":"సుబ్బు";stopStoryVoice();
 document.getElementById("storyBrowse").classList.add("hidden");
 const reader=document.getElementById("storyReader");reader.classList.remove("hidden");
 reader.innerHTML='<button class="story-back" id="storyBack">← కథలన్నీ</button><div class="story-reader"><button class="story-speed-button" id="storySpeedButton" type="button" aria-label="కథ చెప్పే వేగం మార్చండి">⏩ వేగం 1×</button><div class="story-visual '+x[0]+'-visual"><div class="visual-sun"></div><div class="visual-cloud cloud-a"></div><div class="visual-cloud cloud-b"></div><div class="visual-ground"></div><div class="visual-main">'+x[1]+'</div><span class="visual-spark spark-a">✦</span><span class="visual-spark spark-b">✧</span></div><h2>'+x[2]+'</h2><div class="story-body">'+x[3]+'</div><div class="story-listen-actions"><button class="story-voice" id="readFullStory">📖 కథ వినండి</button><button class="story-voice subbu-voice" id="readMoral">🌟 నీతి వినండి</button></div><div class="story-insight story-one-moral"><b>🌟 ఈ కథ మనకు చెప్పేది</b>'+x[4]+'</div></div>';
 document.getElementById("storyBack").addEventListener("click",closeStory);
 document.getElementById("storySpeedButton").addEventListener("click",cycleStorySpeed);
 document.getElementById("readFullStory").addEventListener("click",()=>readStoryPartByPart(i,"story"));
 document.getElementById("readMoral").addEventListener("click",()=>readStoryPartByPart(i,"moral"));
 window.scrollTo({top:0,behavior:"smooth"});
}
function closeStory(){stopStoryVoice();document.getElementById("storyReader").classList.add("hidden");document.getElementById("storyBrowse").classList.remove("hidden");window.scrollTo({top:0,behavior:"smooth"})}
let storyVoiceToken=0;
let storySpeechRate=1;
function cycleStorySpeed(){storySpeechRate=storySpeechRate===1?.8:storySpeechRate===.8?.5:1;const button=document.getElementById("storySpeedButton");if(button)button.textContent="⏩ వేగం "+storySpeechRate+"×"}
function stopStoryVoice(){storyVoiceToken++;if("speechSynthesis" in window)window.speechSynthesis.cancel()}
function speakStoryPart(text,role,token,done){if(token!==storyVoiceToken||appMuted)return;const u=new SpeechSynthesisUtterance(text);u.lang="te-IN";u.rate=storySpeechRate;u.pitch=role==="suri"?1.08:1.16;const v=window.speechSynthesis.getVoices().find(v=>/^te[-_]/i.test(v.lang));if(v)u.voice=v;u.onend=()=>{if(token===storyVoiceToken&&done)done()};window.speechSynthesis.speak(u)}
function readStoryPartByPart(i,part){
 if(appMuted){showToast("ముందుగా Speaker ఆన్ చేయండి 🔊");return}
 if(!("speechSynthesis" in window)){showToast("ఈ ఫోన్‌లో voice అందుబాటులో లేదు");return}
 stopStoryVoice();const token=storyVoiceToken,x=littleStories[i];
 const narrator=i%2===0?"suri":"subbu";
 const name=narrator==="suri"?"సూరి":"సుబ్బు";
 const moralNarrator=narrator==="suri"?"subbu":"suri";
 const moralName=moralNarrator==="suri"?"సూరి":"సుబ్బు";
 const content=part==="story"
  ?"నమస్తే చిన్నారులూ! నేను "+name+". రండి, మీకు ఒక చక్కని కథ చెబుతాను. "+x[2]+". "+x[3]+" కథ అయిపోయింది. మీకు కథ నచ్చిందా చిన్నారులూ?"
  :"హాయ్ చిన్నారులూ! నేను "+moralName+". ఈ కథ మనకు ఒక మంచి విషయం నేర్పుతుంది. "+x[4];
 speakStoryPart(content,part==="moral"?moralNarrator:narrator,token);
}
document.getElementById("storiesHomeBack").addEventListener("click",()=>{
 document.body.classList.remove("stories-fullscreen");
 document.getElementById("storiesScreen").classList.add("hidden");
 document.getElementById("chooseScreen").classList.remove("hidden");
 document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab==="home"));
 window.scrollTo({top:0,behavior:"smooth"});
});
document.getElementById("storyCategories").querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{
 activeStoryCategory=b.dataset.cat;
 document.querySelector(".story-category-title").classList.add("hidden");
 document.querySelector(".story-all-button").classList.add("hidden");
 document.getElementById("storyCategories").classList.add("hidden");
 document.getElementById("storySectionBack").classList.remove("hidden");
 document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("active",x===b));
 renderStoryList();window.scrollTo({top:0,behavior:"smooth"});
}));
document.getElementById("storySectionBack").addEventListener("click",()=>{
 activeStoryCategory="all";
 document.getElementById("storySectionBack").classList.add("hidden");
 document.querySelector(".story-category-title").classList.remove("hidden");
 document.querySelector(".story-all-button").classList.remove("hidden");
 document.getElementById("storyCategories").classList.remove("hidden");
 document.getElementById("storyListTitle").textContent="మీకు నచ్చిన కథల విభాగాన్ని ఎంచుకోండి";
 document.getElementById("storyList").innerHTML="";
 window.scrollTo({top:0,behavior:"smooth"});
});
document.querySelector(".story-all-button").addEventListener("click",()=>{
 activeStoryCategory="all";
 document.querySelector(".story-category-title").classList.add("hidden");
 document.querySelector(".story-all-button").classList.add("hidden");
 document.getElementById("storyCategories").classList.add("hidden");
 document.getElementById("storySectionBack").classList.remove("hidden");
 renderStoryList();window.scrollTo({top:0,behavior:"smooth"});
});
renderStoryList();

function updateOnline(){const el=document.getElementById("onlineStatus");const online=navigator.onLine;el.innerHTML=online?'<svg viewBox="0 0 24 24"><path d="M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0M12 20h.01"/></svg>':'<svg viewBox="0 0 24 24"><path d="M3 3 21 21M5 12.5a10 10 0 0 1 7-2.8M8.5 16a5 5 0 0 1 7 0"/></svg>';el.classList.toggle("offline",!online);el.title=online?"Online":"Offline";el.setAttribute("aria-label",el.title)}
window.addEventListener("online",updateOnline);window.addEventListener("offline",updateOnline);updateOnline();
const installButton=document.getElementById("installBtn");
function isAppInstalled(){
 return window.matchMedia("(display-mode: standalone)").matches ||
        window.matchMedia("(display-mode: fullscreen)").matches ||
        navigator.standalone===true;
}
function updateInstallButton(){
 if(installButton)installButton.classList.toggle("hidden",isAppInstalled());
}
window.addEventListener("beforeinstallprompt",event=>{
 event.preventDefault();
 deferredInstall=event;
 updateInstallButton();
});
window.addEventListener("appinstalled",()=>{
 deferredInstall=null;
 updateInstallButton();
 showToast("యాప్ ఇన్‌స్టాల్ అయింది! 🎉",3500);
});
installButton.addEventListener("click",async()=>{
 if(isAppInstalled()){updateInstallButton();return;}
 if(!deferredInstall){
  const ua=navigator.userAgent||"";
  const isIOS=/iphone|ipad|ipod/i.test(ua)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
  const isAndroid=/android/i.test(ua);
  const help=isIOS
   ?"Safari లో Share బటన్ నొక్కి, Add to Home Screen ఎంచుకోండి."
   :isAndroid
    ?"Chrome ⋮ మెనూ తెరిచి Install app లేదా Add to Home screen ఎంచుకోండి."
    :"Browser మెనూలో Install app లేదా Add to Home screen ఎంచుకోండి.";
  showToast(help,5500);
  return;
 }
 const installEvent=deferredInstall;
 deferredInstall=null;
 try{
  await installEvent.prompt();
  const choice=await installEvent.userChoice;
  if(choice&&choice.outcome==="accepted"){
   showToast("ఇన్‌స్టాల్ ప్రక్రియ ప్రారంభమైంది…",3500);
  }else{
   showToast("ఇన్‌స్టాల్ చేయాలనిపించినప్పుడు మళ్లీ Install నొక్కండి.",4000);
  }
 }catch(error){
  showToast("Browser మెనూలో Install app ఎంచుకోండి.",4500);
 }
 updateInstallButton();
});
updateInstallButton();
if("serviceWorker" in navigator && (location.protocol==="https:"||location.hostname==="localhost")){
 window.addEventListener("load",()=>{
  navigator.serviceWorker.register("./service-worker.js",{scope:"./"})
   .catch(error=>console.warn("Service worker registration failed:",error));
 });
}
document.getElementById("soundBtn").addEventListener("click",()=>{appMuted=!appMuted;if(appMuted&&"speechSynthesis" in window){voiceRun++;window.speechSynthesis.cancel();stopStoryVoice();}const b=document.getElementById("soundBtn");b.innerHTML=appMuted?'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM16 9l5 6m0-6-5 6"/></svg>':'<svg viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4zM15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';b.classList.toggle("muted",appMuted);showToast(appMuted?"శబ్దం ఆఫ్‌లో ఉంది":"శబ్దం ఆన్‌లో ఉంది 🔊")});
const brandModal=document.getElementById("brandModal");document.getElementById("signatureBtn").addEventListener("click",()=>brandModal.classList.remove("hidden"));document.getElementById("closeBrand").addEventListener("click",()=>brandModal.classList.add("hidden"));brandModal.addEventListener("click",e=>{if(e.target===brandModal)brandModal.classList.add("hidden")});document.addEventListener("keydown",e=>{if(e.key==="Escape")brandModal.classList.add("hidden")});
render();
