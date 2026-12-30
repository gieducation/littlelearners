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
  const lyricLines=classic?[]:s.lyrics.split(/\n/);
  const lyricMarkup=lyricLines.map((line,n)=>'<button type="button" class="rhyme-lyric-line" data-line="'+n+'">'+line+'</button>').join("");
  reader.innerHTML='<button class="rhyme-back" id="rhymeBack">← పాటల జాబితా</button><article class="rhyme-reader"><div class="rhyme-big-icon" id="rhymeScene">'+s.icon+'</div><span class="rhyme-kind">'+(classic?"చిన్ననాటి సంప్రదాయ పాట":"మన చిన్నారి పాట")+'</span><h2>'+s.title+'</h2>'+(classic?'<p class="classic-note">'+s.note+'</p><div class="classic-audio-note">🎧 ధృవీకరించిన పాట ఆడియో ఇంకా జోడించలేదు.</div>':'<div class="rhyme-sing-hint">🎤 సూరి / సుబ్బుతో కలిసి పాడుదాం!</div><div class="rhyme-lyrics" id="rhymeLyrics">'+lyricMarkup+'</div><div class="rhyme-actions"><button id="rhymePlay" class="rhyme-play">▶ పాట వినండి</button><button id="rhymeRepeat" class="rhyme-repeat">↻ మళ్లీ పాడుదాం</button><button id="rhymeSpeed" class="rhyme-speed">⏩ వేగం 1×</button></div><div class="rhyme-playful-tools"><button id="rhymePause" class="rhyme-game-button">⏸ ఆపు / కొనసాగించు</button><button id="rhymeMyTurn" class="rhyme-game-button">🎤 నా వంతు</button><button id="rhymeClap" class="rhyme-game-button">👏 చప్పట్లు</button></div><p id="rhymeClapCount" class="rhyme-clap-count">చప్పట్లు కొడుతూ తాళం వేయండి!</p><div class="rhyme-practice"><b>🎈 చిన్న అభ్యాసం</b><p>'+s.practice+'</p></div><p class="rhyme-voice-note">పాట వింటూ పదాలను పలకండి. మధ్యలో మీ వంతు వచ్చినప్పుడు మీరే పాడండి!</p>')+'</article>';
  el("rhymeBack").addEventListener("click",closeSong);
  if(!classic){
   el("rhymePlay").addEventListener("click",()=>playSong(i));
   el("rhymeRepeat").addEventListener("click",()=>playSong(i));
   el("rhymeSpeed").addEventListener("click",cycleSpeed);
   el("rhymePause").addEventListener("click",togglePause);
   el("rhymeMyTurn").addEventListener("click",myTurn);
   el("rhymeClap").addEventListener("click",clap);
   reader.querySelectorAll("[data-line]").forEach(b=>b.addEventListener("click",()=>sayLine(i,Number(b.dataset.line))));
  }
  window.scrollTo(0,0);
 }
 function highlightLine(line){
  const box=el("rhymeLyrics");if(!box)return;
  box.querySelectorAll(".rhyme-lyric-line").forEach((b,n)=>b.classList.toggle("singing",n===line));
 }
 function playSong(i){
  const s=songs[i];if(window.isAppMuted&&window.isAppMuted()){toast("ముందుగా Speaker ఆన్ చేయండి 🔊");return}
  if(!("speechSynthesis" in window)){toast("ఈ బ్రౌజర్‌లో voice అందుబాటులో లేదు");return}
  stop();const myToken=token,narrator=i%2===0?"సూరి":"సుబ్బు";
  const lead=s.lang==="en-IN"?"Hello little friends, I am "+(narrator==="సూరి"?"Suri":"Subbu")+". Let us say it together. ":"నమస్తే చిన్నారులూ! నేను "+narrator+". రండి, కలిసి పాడుకుందాం. ";
  const full=lead+s.title+". "+s.lyrics.replace(/\n/g," ");
  const u=window.createLittleLearnerUtterance(full,narrator==="సూరి"?"suri":"subbu",s.lang||"te-IN",speed*.82);
  const lyricStart=lead.length+s.title.length+2;
  u.onboundary=e=>{
   if(myToken!==token||typeof e.charIndex!=="number")return;
   const offset=e.charIndex-lyricStart;if(offset<0)return;
   const line=s.lyrics.slice(0,offset).split("\n").length-1;highlightLine(Math.max(0,Math.min(line,s.lyrics.split("\n").length-1)));
  };
  u.onend=()=>{if(myToken===token){highlightLine(-1);toast("చాలా బాగా విన్నారు! ఇప్పుడు మీరూ పాడి చూడండి 🌟")}};
  u.onerror=()=>{if(myToken===token)highlightLine(-1)};
  window.speechSynthesis.speak(u);
  const play=el("rhymePlay");if(play)play.textContent="🔊 మళ్లీ వినండి";
 }
 function togglePause(){
  if(!("speechSynthesis" in window))return;
  if(window.speechSynthesis.paused){window.speechSynthesis.resume();toast("పాట కొనసాగుతోంది 🎵")}
  else if(window.speechSynthesis.speaking){window.speechSynthesis.pause();toast("పాట ఆగింది. మీ వంతు పాడండి!")}
  else toast("ముందుగా పాట వినండి");
 }
 function myTurn(){
  if("speechSynthesis" in window&&window.speechSynthesis.speaking)window.speechSynthesis.pause();
  toast("ఇప్పుడు మీ వంతు! మీ గొంతుతో పాట పాడండి 🎤");
 }
 let clapCount=0;
 function clap(){
  clapCount++;const out=el("rhymeClapCount");if(out)out.textContent="👏 "+clapCount+" చప్పట్లు! భలే తాళం వేస్తున్నారు!";
  const scene=el("rhymeScene");if(scene){scene.classList.remove("rhyme-bounce");void scene.offsetWidth;scene.classList.add("rhyme-bounce")}
 }
 function sayLine(i,line){
  const s=songs[i],part=s.lyrics.split("\n")[line];if(!part)return;
  if(window.isAppMuted&&window.isAppMuted()){toast("ముందుగా Speaker ఆన్ చేయండి 🔊");return}
  stop();const narrator=i%2===0?"సూరి":"సుబ్బు";
  const u=window.createLittleLearnerUtterance(part,narrator==="సూరి"?"suri":"subbu",s.lang||"te-IN",speed*.82);
  window.speechSynthesis.speak(u);highlightLine(line);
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