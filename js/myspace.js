/* My Little World: local-first profile, photo crop, ID card download and sharing */
(()=>{
 const screen=document.getElementById("mySpaceScreen");
 if(!screen)return;
 const panel=document.getElementById("mySpacePanel");
 const key="littleLearnersMyWorldV1";
 const defaults={name:"",level:"Playkids",avatar:"🧒",photo:"",language:"తెలుగు",customAnswers:{}};
 let profile={...defaults};
 try{profile={...defaults,...JSON.parse(localStorage.getItem(key)||"{}")}}catch(e){}
 const options={
  color:["🔴 ఎరుపు","🟡 పసుపు","🟢 ఆకుపచ్చ","🔵 నీలం","🩷 గులాబీ","🟣 ఊదా"],
  game:["⚽ బంతి ఆట","🧩 పజిల్స్","🧸 బొమ్మలాట","🎨 రంగులాట","🎵 పాటలు"],
  animal:["🐘 ఏనుగు","🦁 సింహం","🐰 కుందేలు","🐶 కుక్క","🦜 చిలక","🦋 సీతాకోకచిలుక"],
  fruit:["🍎 ఆపిల్","🍌 అరటిపండు","🥭 మామిడి","🍇 ద్రాక్ష","🍊 నారింజ"],
  song:["🎵 తెలుగు పాటలు","🌟 English Rhymes","🔢 అంకెల పాటలు","📖 కథలు"]
 };
 const labels={color:"నాకు ఇష్టమైన రంగు",game:"నాకు ఇష్టమైన ఆట",animal:"నాకు ఇష్టమైన జంతువు / పక్షి",fruit:"నాకు ఇష్టమైన పండు",song:"నాకు ఇష్టమైనది"};
 const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
 const get=id=>panel.querySelector("#"+id);
 function save(){
  try{localStorage.setItem(key,JSON.stringify(profile));update();return true}
  catch(e){alert("ఫోటో లేదా వివరాలు సేవ్ కాలేదు. కొంచెం చిన్న ఫోటో ఎంచుకుని మళ్లీ ప్రయత్నించండి.");return false}
 }
 function update(){
  const name=document.getElementById("mySpaceNamePreview");
  const level=document.getElementById("mySpaceClassPreview");
  const avatar=document.getElementById("mySpaceAvatar");
  if(name)name.textContent=profile.name||"చిన్నారి";
  if(level)level.textContent=profile.level||"Playkids";
  if(avatar)avatar.innerHTML=profile.photo?'<img src="'+profile.photo+'" alt="నా ఫోటో">':esc(profile.avatar||"🧒");
 }
 function show(markup){
  panel.innerHTML=markup;
  panel.classList.remove("hidden");
  requestAnimationFrame(()=>panel.scrollIntoView({behavior:"smooth",block:"start"}));
 }
 function hidePanel(){panel.classList.add("hidden");panel.innerHTML=""}
 function choices(k){
  const customValue=profile[k]&&!options[k].includes(profile[k]);
  if(customValue&&!profile.customAnswers[k])profile.customAnswers[k]=profile[k];
  return '<div class="myspace-choice-grid">'+options[k].map(v=>'<button type="button" class="myspace-choice '+(profile[k]===v?"active":"")+'" data-k="'+k+'" data-v="'+esc(v)+'">'+v+'</button>').join("")+
   '<button type="button" class="myspace-choice '+((profile[k]==="custom"||customValue)?"active":"")+'" data-k="'+k+'" data-v="custom">➕ నాకు నచ్చినది లేదు</button></div>'+
   '<input data-custom="'+k+'" placeholder="నా సమాధానం నేనే రాస్తాను..." value="'+esc(profile.customAnswers?.[k]||"")+'" '+((profile[k]==="custom"||customValue)?"":"hidden")+'>';
 }
 function edit(){
  show('<h3>🧒 నా వివరాలు నింపుదాం</h3>'+
   '<div class="myspace-photo-editor"><label for="msPhoto">📸 నా ఫోటో ఎంచుకోండి</label>'+
   '<input id="msPhoto" type="file" accept="image/*" capture="user">'+
   '<div class="myspace-photo-crop"><canvas id="msPhotoCanvas" width="240" height="240" aria-label="ఫోటో Crop Preview"></canvas><span id="msPhotoPlaceholder" '+(profile.photo?"hidden":"")+'>'+esc(profile.avatar||"🧒")+'</span></div>'+
   '<p class="myspace-photo-help">ఫోటో ఎంచుకున్నాక Zoom, ఎడమ–కుడి, పై–కింద సర్దుకుని ముఖాన్ని మధ్యలో పెట్టండి.</p>'+
   '<label for="msZoom">🔍 Zoom</label><input id="msZoom" type="range" min="1" max="3" step="0.05" value="1">'+
   '<label for="msX">↔ ఎడమ – కుడి</label><input id="msX" type="range" min="0" max="100" value="50">'+
   '<label for="msY">↕ పై – కింద</label><input id="msY" type="range" min="0" max="100" value="50">'+
   '<button type="button" class="myspace-secondary" id="msRemovePhoto">ఫోటో తీసివేయి</button></div>'+
   '<div class="myspace-field"><label for="msName">నా పేరు</label><input id="msName" maxlength="40" placeholder="నా పేరు రాయండి" value="'+esc(profile.name)+'"></div>'+
   '<div class="myspace-field"><label for="msLevel">నా తరగతి</label><select id="msLevel">'+["Playkids","Nursery","Class 1","Class 2","Class 3","Class 4","Class 5"].map(v=>'<option '+(profile.level===v?"selected":"")+'>'+v+'</option>').join("")+'</select></div>'+
   '<div class="myspace-field"><label>నా Avatar</label><div class="myspace-choice-grid">'+["🧒","👧","🐻","🐰","🦊","🐼"].map(v=>'<button type="button" class="myspace-choice '+(profile.avatar===v?"active":"")+'" data-avatar="'+v+'">'+v+'</button>').join("")+'</div></div>'+
   Object.keys(options).map(k=>'<div class="myspace-field"><label>'+labels[k]+'</label>'+choices(k)+'</div>').join("")+
   '<div class="myspace-panel-actions"><button class="myspace-primary" id="msSave">💾 సేవ్ చేద్దాం</button><button class="myspace-secondary" id="msCancel">వద్దు</button></div>');
  const photoInput=get("msPhoto"),preview=get("msPhotoCanvas"),placeholder=get("msPhotoPlaceholder"),ctx=preview.getContext("2d");
  let photoSource=null;
  function drawCrop(){
   if(!photoSource)return;
   const zoom=Number(get("msZoom").value),px=Number(get("msX").value)/100,py=Number(get("msY").value)/100;
   const side=Math.min(photoSource.width,photoSource.height)/zoom;
   const sx=(photoSource.width-side)*px,sy=(photoSource.height-side)*py;
   ctx.clearRect(0,0,240,240);
   ctx.drawImage(photoSource,sx,sy,side,side,0,0,240,240);
  }
  function loadPhoto(src){
   const img=new Image();
   img.onload=()=>{photoSource=img;placeholder.hidden=true;drawCrop()};
   img.onerror=()=>alert("ఈ ఫోటోను తెరవలేకపోయాం. మరో ఫోటో ఎంచుకోండి.");
   img.src=src;
  }
  if(profile.photo)loadPhoto(profile.photo);
  photoInput.onchange=()=>{
   const file=photoInput.files&&photoInput.files[0];
   if(!file)return;
   if(!file.type.startsWith("image/")){alert("దయచేసి ఫోటో ఎంచుకోండి.");photoInput.value="";return}
   if(file.size>12*1024*1024){alert("12 MB కంటే చిన్న ఫోటో ఎంచుకోండి.");photoInput.value="";return}
   const reader=new FileReader();
   reader.onload=()=>{get("msZoom").value=1;get("msX").value=50;get("msY").value=50;loadPhoto(reader.result)};
   reader.onerror=()=>alert("ఫోటో చదవలేకపోయాం. మళ్లీ ఎంచుకోండి.");
   reader.readAsDataURL(file);
  };
  ["msZoom","msX","msY"].forEach(id=>get(id).addEventListener("input",drawCrop));
  get("msRemovePhoto").onclick=()=>{photoSource=null;profile.photo="";ctx.clearRect(0,0,240,240);placeholder.hidden=false;photoInput.value=""};
  panel.querySelectorAll("[data-avatar]").forEach(b=>b.onclick=()=>{
   panel.querySelectorAll("[data-avatar]").forEach(x=>x.classList.toggle("active",x===b));
   profile.avatar=b.dataset.avatar;
   if(!photoSource){placeholder.textContent=profile.avatar;placeholder.hidden=false}
  });
  panel.querySelectorAll("[data-k]").forEach(b=>b.onclick=()=>{
   const k=b.dataset.k,v=b.dataset.v;
   profile[k]=v;
   if(v!=="custom"){delete profile.customAnswers[k]}
   panel.querySelectorAll('[data-k="'+k+'"]').forEach(x=>x.classList.toggle("active",x===b));
   const custom=panel.querySelector('[data-custom="'+k+'"]');
   custom.hidden=v!=="custom";
   if(v==="custom")custom.focus();
  });
  panel.querySelectorAll("[data-custom]").forEach(el=>el.oninput=()=>profile.customAnswers[el.dataset.custom]=el.value);
  get("msSave").onclick=()=>{
   const name=get("msName").value.trim();
   if(!name){alert("ముందుగా మీ పేరు రాయండి.");get("msName").focus();return}
   profile.name=name;profile.level=get("msLevel").value;
   if(photoSource){
    const out=document.createElement("canvas");out.width=512;out.height=512;
    const outCtx=out.getContext("2d"),zoom=Number(get("msZoom").value),px=Number(get("msX").value)/100,py=Number(get("msY").value)/100;
    const side=Math.min(photoSource.width,photoSource.height)/zoom,sx=(photoSource.width-side)*px,sy=(photoSource.height-side)*py;
    outCtx.drawImage(photoSource,sx,sy,side,side,0,0,512,512);
    profile.photo=out.toDataURL("image/jpeg",.78);
   }
   Object.keys(options).forEach(k=>{if(profile[k]==="custom"||(profile[k]&&!options[k].includes(profile[k])))profile[k]=(profile.customAnswers[k]||"custom")});
   if(save())card();
  };
  get("msCancel").onclick=hidePanel;
 }
 function rounded(ctx,x,y,w,h,r){
  ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
 }
 function drawText(ctx,text,x,y,maxWidth,font,color){
  ctx.font=font;ctx.fillStyle=color;ctx.textAlign="left";
  let value=String(text||"");
  while(value.length>2&&ctx.measureText(value).width>maxWidth)value=value.slice(0,-2)+"…";
  ctx.fillText(value,x,y);
 }
 async function downloadCard(){
  const canvas=document.createElement("canvas");canvas.width=1200;canvas.height=760;
  const ctx=canvas.getContext("2d");
  const bg=ctx.createLinearGradient(0,0,1200,760);bg.addColorStop(0,"#dff4e7");bg.addColorStop(.55,"#fff6df");bg.addColorStop(1,"#e7f3ff");
  ctx.fillStyle=bg;ctx.fillRect(0,0,1200,760);
  rounded(ctx,35,35,1130,690,42);ctx.fillStyle="#ffffff";ctx.fill();
  ctx.save();rounded(ctx,35,35,1130,690,42);ctx.clip();
  const head=ctx.createLinearGradient(35,35,1165,180);head.addColorStop(0,"#1b8052");head.addColorStop(1,"#67b982");ctx.fillStyle=head;ctx.fillRect(35,35,1130,175);ctx.restore();
  ctx.fillStyle="#fff";ctx.font="800 52px Poppins, 'Noto Sans Telugu', sans-serif";ctx.textAlign="center";ctx.fillText("DIGITAL ANGANWADI",600,112);
  ctx.font="700 30px 'Noto Sans Telugu', sans-serif";ctx.fillText("నా బుల్లి ప్రపంచం",600,165);
  ctx.fillStyle="#eaf8ee";ctx.font="600 22px 'Noto Sans Telugu', sans-serif";ctx.fillText("నా చిన్నారి పరిచయ కార్డు",600,250);
  const px=115,py=300,pw=290,ph=290;
  ctx.save();rounded(ctx,px,py,pw,ph,35);ctx.clip();
  if(profile.photo){
   const img=new Image();img.src=profile.photo;
   try{await img.decode();ctx.drawImage(img,px,py,pw,ph)}catch(e){ctx.fillStyle="#e7f4eb";ctx.fillRect(px,py,pw,ph)}
  }else{ctx.fillStyle="#e7f4eb";ctx.fillRect(px,py,pw,ph);ctx.font="150px sans-serif";ctx.textAlign="center";ctx.fillStyle="#315d42";ctx.fillText(profile.avatar||"🧒",px+pw/2,py+205)}
  ctx.restore();
  ctx.textAlign="left";drawText(ctx,profile.name,465,375,610,"800 58px 'Noto Sans Telugu', sans-serif","#174b35");
  drawText(ctx,profile.level,465,445,610,"700 36px Poppins, 'Noto Sans Telugu', sans-serif","#286b46");
  const favs=[profile.animal,profile.color,profile.fruit].filter(v=>v&&v!=="custom").join("   •   ");
  drawText(ctx,favs,465,515,620,"600 25px 'Noto Sans Telugu', sans-serif","#557361");
  ctx.textAlign="center";ctx.font="42px sans-serif";ctx.fillText("🐘     🦋     🐰     🦜",600,655);
  ctx.fillStyle="#39734f";ctx.font="600 22px 'Noto Sans Telugu', sans-serif";ctx.fillText("చిన్న చిన్న అడుగులు… చక్కని ఎదుగుదల!",600,700);
  ctx.font="600 18px Poppins, sans-serif";ctx.fillText("A work by Godavari Creative Space",600,742);
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,"image/png"));
  if(blob){
   const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="My-Digital-Anganwadi-ID.png";document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);
  }else{
   const a=document.createElement("a");a.href=canvas.toDataURL("image/png");a.download="My-Digital-Anganwadi-ID.png";a.click();
  }
 }
 function card(){
  show('<h3>🪪 నా Digital Anganwadi ID Card</h3><div class="myspace-id-preview"><div class="myspace-id-top"><span style="font-size:30px">🏫</span><strong>DIGITAL ANGANWADI</strong></div><div class="myspace-id-body"><div class="myspace-id-avatar">'+(profile.photo?'<img src="'+profile.photo+'" alt="నా ఫోటో">':esc(profile.avatar))+'</div><div><h4>'+esc(profile.name||"చిన్నారి")+'</h4><p>'+esc(profile.level)+'</p><p>మన బుల్లి ప్రపంచం</p></div></div><p class="myspace-id-note">ఇది పిల్లల కోసం రూపొందించిన డిజిటల్ పరిచయ కార్డు. అధికారిక Student ID లేదా పాఠశాల గుర్తింపు కార్డు కాదు.</p><p class="myspace-id-note">A work by Godavari Creative Space</p></div><div class="myspace-panel-actions"><button class="myspace-primary" id="msDownloadCard">⬇️ ID Card Download</button><button class="myspace-secondary" id="msEdit">✏️ మార్చు</button><button class="myspace-secondary" id="msClose">మూసివేయి</button></div>');
  get("msDownloadCard").onclick=downloadCard;get("msEdit").onclick=edit;get("msClose").onclick=hidePanel;
 }
 function gifts(){
  show('<h3>🎁 నా చిన్న బహుమతులు</h3><p class="myspace-empty">ప్రతి ప్రయత్నం ఒక చిన్న విజయం! ఆటలు, పాటలు, కథలతో నేర్చుకుంటూ కొత్త బహుమతులను ఇక్కడ పొందుదాం. ఆటల పూర్తిచేసే రికార్డు కలిపే పని ఇంకా మిగిలి ఉంది.</p><div class="myspace-gift-grid"><div class="myspace-gift"><span>⭐</span><b>నక్షత్రం</b><small>చక్కని ప్రయత్నం</small></div><div class="myspace-gift"><span>🌈</span><b>ఇంద్రధనస్సు</b><small>కొత్త విషయం నేర్చుకున్నప్పుడు</small></div><div class="myspace-gift"><span>🌸</span><b>నవ్వుల పువ్వు</b><small>మంచి అలవాటు</small></div><div class="myspace-gift"><span>🏅</span><b>చిన్న విజయం</b><small>అభ్యాసం పూర్తి చేసినప్పుడు</small></div></div>');
 }
 function makeLink(){
  const data={avatar:profile.avatar,level:profile.level,favorites:Object.keys(options).map(k=>profile[k]).filter(v=>v&&v!=="custom")};
  const bytes=new TextEncoder().encode(JSON.stringify(data));let bin="";bytes.forEach(b=>bin+=String.fromCharCode(b));
  return location.origin+location.pathname+"#little-world="+btoa(bin).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
 }
 async function copyText(value){
  try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(value);alert("లింక్ కాపీ అయింది!");return}}
  catch(e){}
  const field=get("msLink");if(field){field.focus();field.select();try{if(document.execCommand("copy")){alert("లింక్ కాపీ అయింది!");return}}catch(e){}}
  prompt("ఈ లింక్‌ను Copy చేయండి",value);
 }
 async function share(){
  const url=makeLink();
  try{if(navigator.share)await navigator.share({title:"నా బుల్లి ప్రపంచం",text:"నా చిన్నారి ఇష్టాలు చూడండి!",url});else await copyText(url)}catch(e){}
 }
 function sharing(){
  const url=makeLink();
  show('<h3>📤 నా ప్రపంచాన్ని Share చేయి</h3><p class="myspace-share-note">ఈ లింక్‌లో Avatar, తరగతి, ఎంచుకున్న ఇష్టాలు మాత్రమే ఉంటాయి. పేరు, ఫోటో లేదా వ్యక్తిగత వివరాలు లింక్‌లో ఉండవు. Share చేసే ముందు Parent / Teacher సహాయం తీసుకో.</p><input id="msLink" class="myspace-share-link" readonly value="'+esc(url)+'"><div class="myspace-panel-actions"><button class="myspace-primary" id="msShare">📤 Share Link</button><button class="myspace-secondary" id="msCopy">🔗 Copy Link</button></div>');
  get("msShare").onclick=share;get("msCopy").onclick=()=>copyText(url);
 }
 function settings(){
  show('<h3>⚙️ నా Settings</h3><div class="myspace-setting-row"><span>భాష</span><select id="msLanguage"><option>తెలుగు</option><option>English</option></select></div><p class="myspace-empty">ప్రొఫైల్ వివరాలు ఈ పరికరంలోనే సేవ్ అవుతాయి. శబ్దం కోసం పై Speaker బటన్ ఉపయోగించండి.</p><div class="myspace-panel-actions"><button class="myspace-primary" id="msSettingsSave">సేవ్ చేయి</button></div>');
  get("msLanguage").value=profile.language||"తెలుగు";
  get("msSettingsSave").onclick=()=>{profile.language=get("msLanguage").value;if(save())alert("Settings సేవ్ అయ్యాయి.")};
 }
 function publicView(){
  const raw=location.hash.match(/little-world=([^&]+)/)?.[1];if(!raw)return;
  try{
   const b64=raw.replace(/-/g,"+").replace(/_/g,"/"),data=JSON.parse(decodeURIComponent(Array.from(atob(b64),c=>"%"+c.charCodeAt(0).toString(16).padStart(2,"0")).join("")));
   screen.classList.remove("hidden");document.getElementById("chooseScreen").classList.add("hidden");document.getElementById("dashboard").classList.add("hidden");
   document.querySelector(".footer")?.classList.add("hidden");document.querySelector(".top")?.classList.add("hidden");
   show('<h3>🌈 నా బుల్లి ప్రపంచం</h3><div class="myspace-id-preview"><div class="myspace-id-body"><div class="myspace-id-avatar">'+esc(data.avatar||"🧒")+'</div><div><h4>చిన్నారి ప్రపంచం</h4><p>'+esc(data.level||"")+'</p></div></div><b>నా ఇష్టాలు</b><p>'+esc((data.favorites||[]).join(" · "))+'</p></div>');
   document.querySelector(".myspace-home-back")?.classList.add("hidden");
  }catch(e){show('<h3>లింక్ తెరవలేకపోయాం</h3><p class="myspace-empty">ఈ Share Link సరిగా లేదు.</p>')}
 }
 document.getElementById("mySpaceHomeBack").onclick=()=>{
  screen.classList.add("hidden");hidePanel();
  const target=window.mySpaceReturnTo==="dashboard"?"dashboard":"chooseScreen";
  document.getElementById(target).classList.remove("hidden");
  document.querySelectorAll(".nav button").forEach(b=>b.classList.toggle("active",b.dataset.tab==="home"));
  window.scrollTo({top:0,behavior:"smooth"});
 };
 document.getElementById("mySpaceEditButton").onclick=edit;
 document.getElementById("mySpaceEditTop").onclick=edit;
 document.getElementById("mySpaceCardButton").onclick=card;
 screen.querySelectorAll("[data-myspace-panel]").forEach(b=>b.onclick=()=>({profile:edit,id:card,gifts,share:sharing,settings}[b.dataset.myspacePanel])());
 window.openMySpaceScreen=()=>{screen.classList.remove("hidden");update();hidePanel();window.scrollTo({top:0,behavior:"smooth"})};
 update();publicView();
})();