(function(){
 const cats=window.rhymeCategories,songs=window.rhymeSongs;
 let active="all",speed=1,token=0;
 const el=id=>document.getElementById(id);
 function stop(){token++;if("speechSynthesis" in window)window.speechSynthesis.cancel()}
 function toast(msg){if(window.showToast)window.showToast(msg);else{const t=el("toast");if(t){t.textContent=msg;t.classList.add("show")}}}
 function render(){
  const list=el("rhymeList"),items=songs.map((song,i)=>({song,i})).filter(o=>active==="all"||o.song.cat===active);
  el("rhymeListTitle").textContent=active==="all"?"మన పాటలన్నీ":cats[active];
  list.innerHTML=items.map(o=>'<button class="rhyme-card" data-rhyme="'+o.i+'"><span class="rhyme-card-art">'+o.song.icon+'</span><span class="rhyme-card-copy"><b>'+o.song.title+'</b><small>'+(o.song.kind==="classic"?"చిన్ననాటి సంప్రదాయ పాట":cats[o.song.cat])+'</small></span><span class="rhyme-arrow">›</span></button>').join("");
  list.querySelectorAll("[data-rhyme]").forEach(b=>b.addEventListener("click",()=>openSong(Number(b.dataset.rhyme))));
 }
 function openRhymesScreen(){
  stop();el("chooseScreen").classList.add("hidden");el("dashboard").classList.add("hidden");el("storiesScreen").classList.add("hidden");
  el("rhymeReader").classList.add("hidden");el("rhymeBrowse").classList.remove("hidden");el("rhymesScreen").classList.remove("hidden");
  document.body.classList.remove("stories-fullscreen");document.body.classList.add("rhymes-fullscreen");
  active="all";el("rhymeCategoryTitle").classList.remove("hidden");el("rhymeCategories").classList.remove("hidden");el("rhymeAllButton").classList.remove("hidden");el("rhymeSectionBack").classList.add("hidden");
  el("rhymeList").innerHTML="";render();window.scrollTo(0,0);
 }
 function openSong(i){
  stop();speed=1;const s=songs[i],classic=s.kind==="classic";
  el("rhymeBrowse").classList.add("hidden");const reader=el("rhymeReader");reader.classList.remove("hidden");
  reader.innerHTML='<button class="rhyme-back" id="rhymeBack">← పాటల జాబితా</button><article class="rhyme-reader"><div class="rhyme-big-icon">'+s.icon+'</div><span class="rhyme-kind">'+(classic?"చిన్ననాటి సంప్రదాయ పాట":"మన చిన్నారి పాట")+'</span><h2>'+s.title+'</h2>'+(classic?'<p class="classic-note">'+s.note+'</p><div class="classic-audio-note">🎧 ధృవీకరించిన పాట ఆడియో త్వరలో జోడిస్తాం</div>':'<div class="rhyme-lyrics">'+s.lyrics.replace(/\n/g,"<br>")+'</div><div class="rhyme-practice"><b>🎈 చిన్న అభ్యాసం</b><p>'+s.practice+'</p></div><div class="rhyme-actions"><button id="rhymePlay" class="rhyme-play">🔊 పాట వినండి</button><button id="rhymeSpeed" class="rhyme-speed">⏩ వేగం 1×</button></div><p class="rhyme-voice-note">సూరి, సుబ్బు మారుతూ చెబుతారు. పాటను లయతో పలుకుతూ సాధన చేద్దాం.</p>')+'</article>';
  el("rhymeBack").addEventListener("click",closeSong);
  if(!classic){el("rhymePlay").addEventListener("click",()=>playSong(i));el("rhymeSpeed").addEventListener("click",cycleSpeed)}
  window.scrollTo(0,0);
 }
 function playSong(i){
  const s=songs[i];if(window.isAppMuted&&window.isAppMuted()){toast("ముందుగా Speaker ఆన్ చేయండి 🔊");return}
  if(!("speechSynthesis" in window)){toast("ఈ బ్రౌజర్‌లో voice అందుబాటులో లేదు");return}
  stop();const myToken=token,narrator=i%2===0?"సూరి":"సుబ్బు";
  const lead=s.lang==="en-IN"?"Hello little friends, I am "+(narrator==="సూరి"?"Suri":"Subbu")+". Let us say it together. ":"నమస్తే చిన్నారులూ! నేను "+narrator+". రండి, కలిసి పాడుకుందాం. ";
  const u=new SpeechSynthesisUtterance(lead+s.title+". "+s.lyrics.replace(/\n/g," "));
  u.lang=s.lang||"te-IN";u.rate=speed*.82;u.pitch=narrator==="సూరి"?1.08:1.16;
  const voice=window.speechSynthesis.getVoices().find(v=>s.lang==="en-IN"?/^en[-_]IN/i.test(v.lang):/^te[-_]/i.test(v.lang));if(voice)u.voice=voice;
  u.onend=()=>{if(myToken===token)toast("చాలా బాగా విన్నారు! ఇప్పుడు మీరూ పాడి చూడండి 🌟")};
  window.speechSynthesis.speak(u);
 }
 function cycleSpeed(){speed=speed===1?.8:speed===.8?.5:1;el("rhymeSpeed").textContent="⏩ వేగం "+speed+"×"}
 function closeSong(){stop();el("rhymeReader").classList.add("hidden");el("rhymeBrowse").classList.remove("hidden");window.scrollTo(0,0)}
 el("rhymeCategories").querySelectorAll("[data-rhyme-cat]").forEach(b=>b.addEventListener("click",()=>{
  active=b.dataset.rhymeCat;el("rhymeCategoryTitle").classList.add("hidden");el("rhymeCategories").classList.add("hidden");el("rhymeAllButton").classList.add("hidden");el("rhymeSectionBack").classList.remove("hidden");render();window.scrollTo(0,0);
 }));
 el("rhymeAllButton").addEventListener("click",()=>{
  active="all";el("rhymeCategoryTitle").classList.add("hidden");el("rhymeCategories").classList.add("hidden");el("rhymeAllButton").classList.add("hidden");el("rhymeSectionBack").classList.remove("hidden");render();window.scrollTo(0,0);
 });
 el("rhymeSectionBack").addEventListener("click",()=>{
  active="all";el("rhymeSectionBack").classList.add("hidden");el("rhymeCategoryTitle").classList.remove("hidden");el("rhymeCategories").classList.remove("hidden");el("rhymeAllButton").classList.remove("hidden");el("rhymeList").innerHTML="";el("rhymeListTitle").textContent="మీకు నచ్చిన పాటల విభాగాన్ని ఎంచుకోండి";window.scrollTo(0,0);
 });
 el("rhymesHomeBack").addEventListener("click",()=>{
  stop();document.body.classList.remove("rhymes-fullscreen");el("rhymesScreen").classList.add("hidden");el("chooseScreen").classList.remove("hidden");
  document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab==="home"));window.scrollTo(0,0);
 });
 window.openRhymesScreen=openRhymesScreen;
})();