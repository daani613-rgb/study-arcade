/* ===== engine (Bo Test Quest, 2026-12-27) =====
   One try per question. A miss explains THAT wrong answer, and the question comes back at the end of the station in a new order.
   Stars count first tries only. Everything is saved, so a station or a test part can be continued later. */
const app=document.getElementById("app"),$=id=>document.getElementById(id);
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const hw=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/____/g,"\u0001").replace(/[\u0590-\u05FF](?:[\u0590-\u05FF\s\u0001]*[\u0590-\u05FF\u0001])?/g,m=>`<bdi class="hb" lang="he" dir="rtl">${m}</bdi>`).replace(/\u0001/g,'<span class="blank" role="img" aria-label="blank"></span>');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const PRAISE=["Awesome!","Great job!","You got it!","Super!","Yasher koach!"],pr=()=>QUIET?"Right.":PRAISE[Math.random()*PRAISE.length|0];
/* no cheering next to the deaths of Makkas Bechoros */
let QUIET=false;const SAD=["k7","k8","k9","k10"];
const starStr=n=>"⭐".repeat(n)+"☆".repeat(3-n);
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},store=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let stars=load("botest-stars",{}),st=load("botest-state",{});st.pos=st.pos||{};st.rev=st.rev||{};
/* saved places belong to one version of the content */
const VER=ST.map(s=>s.steps.length).join("-")+"/"+TEST.length+"/"+FX.length+"/2";if(st.v!==VER){st.pos={};delete st.test;delete st.fix;st.v=VER}st.lp=st.lp||{};
const save=()=>{store("botest-stars",stars);store("botest-state",st)};
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
/* a fast second tap must not land on the next screen */
let GUARD=320,T0=-1e9;const drawn=()=>{T0=performance.now()};
document.addEventListener("click",e=>{if(performance.now()-T0<GUARD&&e.target.closest("#app button")){e.stopPropagation();e.preventDefault()}},true);
/* the phone's Back button goes to the map */
let away=false;const leave=()=>{if(!away){away=true;try{history.pushState({q:1},"")}catch(e){}}};addEventListener("popstate",()=>{away=false;home()});
const toTop=()=>{drawn();window.scrollTo({top:0,behavior:"auto"})};
const focusHead=()=>{const h=app.querySelector("[data-h]");if(h){h.tabIndex=-1;h.focus({preventScroll:true})}};
const LV={};ST.forEach(s=>LV[s.id]=s);
const starsFor=(ok,n)=>{const p=n?ok/n:1;return p>=.9?3:p>=.7?2:1};
/* read aloud (English; Hebrew words are skipped) */
let VOICE=null;const pickV=()=>{const v=(window.speechSynthesis?speechSynthesis.getVoices():[]).filter(x=>/^en(-|_)US/i.test(x.lang));VOICE=v.find(x=>/natural|premium|enhanced|samantha|aria|jenny/i.test(x.name))||v[0]||null};
if(window.speechSynthesis){pickV();speechSynthesis.onvoiceschanged=pickV}
const speak=t=>{if(!window.speechSynthesis)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.replace(/[\u0590-\u05FF]+/g," ").replace(/____/g," blank ").replace(/["()]/g,"").replace(/\s+/g," "));u.lang="en-US";u.rate=.88;if(VOICE)u.voice=VOICE;speechSynthesis.speak(u)};
const hush=()=>{if(window.speechSynthesis)speechSynthesis.cancel()};
const say=(t,l)=>`<button class="saybtn" data-say="${esc(t)}" aria-label="${l||"Read aloud"}">🔊</button>`;
document.addEventListener("click",e=>{const b=e.target.closest("[data-say]");if(b)speak(b.dataset.say)});

/* review after 1, 3 and 7 days */
const DAY=864e5,GAPS=[1,3,7],dayNo=()=>{const d=new Date(Date.now());return Math.floor((d.getTime()-d.getTimezoneOffset()*6e4)/DAY)};
const due=()=>ST.filter(s=>{const r=st.rev[s.id];return r&&r.s<3&&dayNo()-r.d>=GAPS[r.s]});

const isDone=s=>!!stars[s.id];
const nextSt=()=>ST.find(s=>!isDone(s));
function home(){hush();QUIET=false;toTop();const got=ST.filter(s=>s.id!=="s0"&&isDone(s)).length,nx=nextSt(),dv=due(),t=st.test;
  app.innerHTML=`<header class="hero"><h1 data-h>Bo Test Quest</h1><p>Shemos 11 to 12:28, for Rabbi Morris's test</p></header>
  <div class="panel">${DIA.staff(got)}<p class="say">${got===8?"All 8 notches! You know Chanan's secret.":got?`You collected ${got} of 8 notches.`:"Chanan's stick has 8 notches. One of them hides today's date."}</p>
  ${nx?`<button class="btn" id="cont">${st.pos[nx.id]?"Continue":"Go"}: ${esc(nx.name)} →</button>`:`<button class="btn" id="cont">Take the test 🏆</button>`}</div>
  ${dv.length?`<button class="station due" id="rev"><div class="ico">🔁</div><div class="txt"><h2>Time to review!</h2><small>A few quick questions, so it stays in your head.</small></div></button>`:""}
  <div class="stations">${ST.map((s,i)=>`<button class="station${s===nx?" now":""}" data-s="${s.id}"><div class="ico" aria-hidden="true">${s.ico}</div><div class="txt"><h2>${esc(s.name)}</h2><small>${esc(s.sub)}${st.pos[s.id]&&!isDone(s)?" · not finished yet":""}</small></div><span class="stars" aria-label="${stars[s.id]||0} of 3 stars">${starStr(stars[s.id]||0)}</span></button>`).join("")}
  <button class="station final" id="final"><div class="ico" aria-hidden="true">🏆</div><div class="txt"><h2>The test: cross the river</h2><small>${t?`Part ${t.p+1} of ${t.parts.length} is waiting for you`:"Rabbi Morris's questions and bonuses, plus new cases. In short parts!"}</small></div><span class="stars" aria-label="${stars.test||0} of 3 stars">${starStr(stars.test||0)}</span></button></div>`;
  app.querySelectorAll("[data-s]").forEach(b=>b.onclick=()=>openSt(b.dataset.s));
  $("cont").onclick=()=>nx?openSt(nx.id):testHome();$("final").onclick=testHome;if($("rev"))$("rev").onclick=review}

/* ---- station ---- */
const expand=s=>s.steps.map((_,i)=>String(i));
function openSt(id){leave();const s=LV[id];if(!st.pos[id]){st.pos[id]={q:expand(s),i:0,ok:0,n:0};save()}run(s)}
const isRetry=c=>c.endsWith("r");
function run(s){const P=st.pos[s.id];if(P.i>=P.q.length)return finish(s);hush();toTop();
  const code=P.q[P.i],rt=isRetry(code),[a,b]=code.replace("r","").split("."),x=s.steps[+a];
  const go=()=>{P.i++;save();run(s)};
  const again=c=>{c+="r";if(P.q.filter(z=>z===c).length>1)return;
    if(P.i===P.q.length-1){const o=shuffle(s.steps.map((z,k)=>z.y==="q"&&k!==+a?k+"r":0).filter(z=>z&&!P.q.includes(z)))[0];if(o)P.q.push(o)}P.q.push(c)};
  P.m=P.m||{};const mem={get:()=>P.m[code]||0,add:()=>{P.m[code]=(P.m[code]||0)+1;save()}};
  const score=ok=>{if(!rt){P.n++;if(ok)P.ok++}if(!ok&&"qso".includes(x.y))again(code.replace("r",""));P.i++;save()};
  const scoreAll=r=>{r.forEach((ok,j)=>{P.n++;if(ok)P.ok++;else again(a+"."+j)});P.i++;save()};
  app.innerHTML=`<div class="row"><button class="btn soft" id="back">← Map</button><span class="pill">${s.ico} ${P.i+1} / ${P.q.length}</span></div><div class="bar" aria-hidden="true"><i style="width:${P.i/P.q.length*100}%"></i></div><div class="panel" id="pn"></div>`;
  $("back").onclick=home;const pn=$("pn");
  if(x.y==="c")return card(pn,s,x,P,go);
  const nxt=()=>{run(s)};
  if(x.y==="q")ask(pn,x,rt?"🔁 Second chance!":x.t==="case"?"🧠 New case":x.t==="why"?"💭 Why?":"Quick question",ok=>score(ok),nxt,code.replace("r",""));
  if(x.y==="s")b===undefined?board(pn,x,scoreAll,nxt):sortOne(pn,x,x.items[+b],rt,score,nxt);
  if(x.y==="o")order(pn,x,score,nxt,mem);
  if(x.y==="door")door(pn,score,nxt,mem);
  if(x.y==="notch")notch(pn,score,nxt,mem);
  focusHead()}

function card(pn,s,c,P,go){
  pn.innerHTML=`<div class="picbox">${pic(c.pic)}</div><div class="wr"><h2 data-h>${hw(c.w)}</h2>${say(c.w+". "+c.s+" "+(c.ex||""),"Read this card aloud")}</div>
  ${c.he?`<p class="hbig" lang="he" dir="rtl">${c.he}</p>`:""}<p class="say">${hw(c.s)}</p>${c.ex?`<p class="ex">💡 ${hw(c.ex)}</p>`:""}<p class="src">From: ${esc(c.src)}</p>
  <div class="row"><button class="btn soft" id="prev" ${P.i===0||P.q[P.i-1].includes(".")||s.steps[+P.q[P.i-1]].y!=="c"?'style="visibility:hidden"':""}>← Back</button><button class="btn" id="next">Next →</button></div>`;
  $("prev").onclick=()=>{P.i--;save();run(s)};$("next").onclick=go;focusHead()}

const hint=t=>{const f=$("fb");f.className="fb no";f.textContent=t;f.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"})};
const mark=(b,s)=>b.insertAdjacentHTML("afterbegin",`<b class="l" aria-hidden="true">${s}</b>`);
/* where the right answers were last time, so they move */
function mix(n,right,key){let o,t=0;do{o=shuffle([...Array(n).keys()])}while(right===1&&st.lp[key]===o.indexOf(0)&&t++<30);st.lp[key]=o.indexOf(0);return o}
const btnNext=l=>`<p class="fb" id="fb" role="status"></p><button class="btn" id="go" hidden>${l||"Next →"}</button>`;
const fb=(ok,h)=>{const f=$("fb");f.className="fb "+(ok?"ok":"no");f.innerHTML=h;const g=$("go");g.hidden=false;g.focus({preventScroll:true});g.scrollIntoView({block:"nearest",behavior:calm()?"auto":"smooth"})};

function ask(pn,q,tag,onDone,next,key){const opts=[...q.c,...q.w.map(w=>w[0])],m=q.c.length>1,o=mix(opts.length,q.c.length,key||q.q);
  pn.innerHTML=`<div class="tags"><span class="tag">${tag}</span>${m||q.multi?`<span class="tag m">Choose ALL the right answers</span>`:""}</div><div class="wr"><p class="q" data-h>${hw(q.q)}</p>${say(q.q+" "+o.map(i=>opts[i]).join(". "),"Read the question aloud")}</div>
  <div class="opts">${o.map((i,k)=>`<button class="opt" data-i="${i}" ${m?'aria-pressed="false"':""}><span class="l">${m?"☐":"abcd"[k]}</span><span>${hw(opts[i])}</span></button>`).join("")}</div>${q.gl?`<p class="src">📖 ${hw(q.gl)}</p>`:""}
  ${m?`<button class="btn" id="chk" disabled>Check</button>`:""}${btnNext()}`;
  const B=[...pn.querySelectorAll(".opt")],pick=new Set();let over=false;
  const judge=()=>{over=true;const bad=[...pick].filter(i=>i>=q.c.length),ok=!bad.length&&pick.size===q.c.length;
    B.forEach(b=>{const i=+b.dataset.i;b.disabled=true;if(i<q.c.length){b.classList.add("ok");b.querySelector(".l").textContent="✓"}else if(pick.has(i)){b.classList.add("no");b.querySelector(".l").textContent="✗"}});
    if($("chk"))$("chk").hidden=true;$("go").onclick=next;onDone(ok);
    QUIET=q.k.some(k=>SAD.includes(k));fb(ok,ok?`<b>${pr()}</b> ${hw(q.why)}`:`${bad.map(i=>`<span class="wn"><b>${hw(opts[i])}</b>: ${hw(q.w[i-q.c.length][1])}</span>`).join("")||`<span class="wn">Good start, but there are ${q.c.length} right answers here.</span>`}<span class="wn">✓ ${hw(q.why)}</span>`)};
  B.forEach(b=>b.onclick=()=>{if(over)return;const i=+b.dataset.i;if(!m){pick.add(i);return judge()}
    pick.has(i)?pick.delete(i):pick.add(i);const on=pick.has(i);b.classList.toggle("pick",on);b.setAttribute("aria-pressed",on);b.querySelector(".l").textContent=on?"☑":"☐";$("chk").disabled=!pick.size});
  if(m)$("chk").onclick=judge;focusHead()}

/* the sorting table: place every card, change your mind, then check them all together */
function board(pn,x,done,next){const n=x.items.length,at=Array(n).fill(null),ord=shuffle(x.items.map((_,i)=>i));let sel=ord[0],over=false;
  pn.innerHTML=`<div class="tags"><span class="tag">🗂️ Sort them all, then check</span></div><div class="wr"><p class="q" data-h>${hw(x.q)}</p>${say(x.q+" "+ord.map(i=>x.items[i][1]).join(". "),"Read aloud")}</div><p class="src" id="how">Tap a card, then tap its box. Tap a card in a box to take it out.</p><div class="tray" id="tray"></div><div class="boxes" id="boxes"></div><button class="btn" id="chk" disabled>Check</button>${btnNext()}`;
  const chip=(i,z)=>{const it=x.items[i],r=over?(it[2]===at[i]?" ok":" no"):"";return `<button class="chip${i===sel&&!over?" pick":""}${r}" data-c="${i}" ${over?"disabled":""} aria-pressed="${i===sel}"><span aria-hidden="true">${over?(r===" ok"?"✓":"✗"):it[0]}</span><span>${hw(it[1])}</span></button>${over&&z?`<p class="cw">${hw(it[4])}</p>`:""}`};
  const draw=f=>{$("tray").innerHTML=ord.filter(i=>at[i]===null).map(i=>chip(i)).join("");$("tray").hidden=!$("tray").innerHTML;
    $("boxes").innerHTML=x.bins.map(b=>`<div class="box"><button class="boxh" data-b="${b[0]}" ${over||sel===null?"disabled":""}><span aria-hidden="true">${b[1]}</span> ${hw(b[2])}</button>${ord.filter(i=>at[i]===b[0]).map(i=>chip(i,1)).join("")}</div>`).join("");
    $("chk").disabled=at.includes(null);
    pn.querySelectorAll(".chip").forEach(c=>c.onclick=()=>{if(over)return;const i=+c.dataset.c;at[i]=null;sel=i;draw(`[data-c="${i}"]`)});
    pn.querySelectorAll(".boxh").forEach(h=>h.onclick=()=>{if(over||sel===null)return;at[sel]=h.dataset.b;const l=ord.find(i=>at[i]===null);sel=l===undefined?null:l;draw(sel===null?"#chk":`[data-b="${h.dataset.b}"]`)});
    if(f){const e=pn.querySelector(f);if(e)e.focus({preventScroll:true})}};
  $("chk").onclick=()=>{if(over||at.includes(null))return;over=true;draw();$("chk").hidden=true;$("how").hidden=true;const r=x.items.map((it,i)=>it[2]===at[i]),g=r.filter(Boolean).length;QUIET=x.items.some(i=>SAD.includes(i[3]));$("go").onclick=next;done(r);fb(g===n,g===n?`<b>${pr()}</b> All ${n} are in the right box.`:`${g} of ${n} are right. The others will come back later.`)};
  draw();focusHead()}

function sortOne(pn,x,it,rt,score,next){const [e,t,b,,why]=it;
  pn.innerHTML=`<div class="tags"><span class="tag">${rt?"🔁 Second chance!":"🗂️ Sort it"}</span></div><div class="wr"><p class="q" data-h>${hw(x.q)}</p>${say(x.q+" "+t,"Read aloud")}</div><div class="big-item"><div class="emo" aria-hidden="true">${e}</div><b>${hw(t)}</b></div>
  <div class="bins">${x.bins.map(z=>`<button class="bin" data-b="${z[0]}"><span aria-hidden="true">${z[1]}</span>${hw(z[2])}</button>`).join("")}</div>${btnNext()}`;
  const B=[...pn.querySelectorAll(".bin")];B.forEach(z=>z.onclick=()=>{const ok=z.dataset.b===b;B.forEach(y=>{y.disabled=true;if(y.dataset.b===b)y.classList.add("ok")});if(!ok)z.classList.add("no");$("go").onclick=next;score(ok);QUIET=SAD.includes(it[3]);fb(ok,`<b>${ok?pr():"Not that one."}</b> ${hw(why)}`)})}

function order(pn,x,score,next,mem){let n=0;const sh=shuffle(x.items.map((_,i)=>i));
  pn.innerHTML=`<div class="tags"><span class="tag">🔗 Put it in order</span></div><div class="wr"><p class="q" data-h>${hw(x.q)}</p>${say(x.q,"Read aloud")}</div><ol class="seq" id="seq" aria-label="Your order"></ol><div class="opts">${sh.map(i=>`<button class="opt tile" data-i="${i}"><span class="l" aria-hidden="true">${x.items[i][0].replace("1️⃣","🌸")}</span><span>${hw(x.items[i][1])}</span></button>`).join("")}</div>${btnNext()}`;
  const f=$("fb");pn.querySelectorAll(".tile").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===n){n++;b.hidden=true;$("seq").insertAdjacentHTML("beforeend",`<li>${hw(x.items[i][1])}</li>`);f.className="fb ok";f.textContent="Yes!";const nt=pn.querySelector(".tile:not([hidden])");if(nt)nt.focus({preventScroll:true});
      if(n===x.items.length){$("go").onclick=next;score(mem.get()===0);fb(true,"🎉 "+hw(x.done))}}
    else{mem.add();b.classList.add("no");setTimeout(()=>b.classList.remove("no"),500);hint(n?`Not yet. What comes right after "${x.items[n-1][1]}"?`:"Something else comes before that. Which is the very first?")}})}

/* build the door: every choice changes the picture */
function door(pn,score,next,mem){let k=0;const p=[];
  const S_=[["What will you dip in the blood?",[["A bundle of hyssop",1],["A willow branch",0,"The pasuk says hyssop (eizov)."],["A paint brush",0,"The pasuk says hyssop (eizov)."]]],
   ["How many stalks do you tie together?",[["1",0,"One stalk is not a bundle."],["3",1],["7",0,"Rashi says that fewer is enough for a bundle."]]],
   ["First, reach UP. What do you touch?",[["The lintel, on top of the door",1],["The roof of the house",0,"Not the roof. The pasuk says the mashkof."],["The window",0,"Not the window. The pasuk says the mashkof."]],"top"],
   ["Now the two sides. What do you touch?",[["The two walls",0,"Not the walls. The pasuk says the mezuzos."],["The two doorposts",1],["The two neighbors' doors",0,"Put it on the house where YOU eat the korban."]],"sides"],
   ["It is night. Where does your family stay?",[["Outside, next to the door",0,"The destroyer is out there!"],["Inside, until morning",1],["In the street, with Moshe",0,"Nobody may go out until morning."]],"fam"]];
  const draw=()=>{drawn();const [q,o,part]=S_[k];pn.innerHTML=`<div class="tags"><span class="tag">🚪 Get your house ready: ${k+1} / 5</span></div><div class="picbox">${DOOR(p,{nolabel:1})}</div><div class="wr"><p class="q" data-h>${q}</p>${say(q+" "+o.map(z=>z[0]).join(". "),"Read aloud")}</div><div class="opts">${shuffle(o).map(z=>`<button class="opt" data-t="${esc(z[0])}"><span>${z[0]}</span></button>`).join("")}</div>${btnNext("Now turn the door around →")}`;
   pn.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const z=o.find(y=>y[0]===b.dataset.t);if(z[1]){if(part&&part!=="fam")p.push(part);k++;if(k<S_.length)return draw();
       pn.querySelector(".picbox").innerHTML=DOOR(p,{nolabel:1});pn.querySelectorAll(".opt").forEach(y=>y.disabled=true);b.classList.add("ok");$("go").onclick=next;score(mem.get()===0);fb(true,"🎉 Your house is ready. But wait... on which SIDE of the door is the blood?")}
     else{mem.add();b.classList.add("no");mark(b,"✗");b.disabled=true;hint(z[2]);pn.querySelector(".opt:not(:disabled)").focus({preventScroll:true})}});focusHead()};draw()}

/* the riddle: which notch hides today's date? */
function notch(pn,score,next,mem){const L=ST.slice(1);
  pn.innerHTML=`<div class="tags"><span class="tag">🪵 The riddle</span></div><div class="picbox">${DIA.staff(8)}</div><div class="wr"><p class="q" data-h>Chanan says: "TODAY is the same date as the day we TOOK our lamb home." Which notch is it?</p>${say("Chanan says: today is the same date as the day we took our lamb home. Which notch is it?","Read aloud")}</div>
  <div class="opts">${L.map((s,i)=>`<button class="opt" data-i="${i}"><span class="l">${i+1}</span><span>${s.ico} ${esc(s.name)}</span></button>`).join("")}</div>${btnNext("What day is it? →")}`;
  pn.querySelectorAll(".opt").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===4){pn.querySelectorAll(".opt").forEach(y=>y.disabled=true);b.classList.add("ok");$("go").onclick=next;score(mem.get()===0);fb(true,"You found it! The day they took the lamb...")}
   else{mem.add();b.disabled=true;b.classList.add("no");mark(b,"✗");hint(i===5||i===6?"That notch has a date too! But today is the date they TOOK the lamb home.":"Not that one. On which notch did they TAKE a lamb home?");pn.querySelector(".opt:not(:disabled)").focus({preventScroll:true})}})}

function finish(s){const P=st.pos[s.id],sr=starsFor(P.ok,P.n),i=ST.indexOf(s);stars[s.id]=Math.max(stars[s.id]||0,sr);delete st.pos[s.id];if(!st.rev[s.id])st.rev[s.id]={d:dayNo(),s:0};save();toTop();const nx=ST[i+1];
  app.innerHTML=`<div class="panel mid"><div class="bigstars" aria-label="${sr} of 3 stars">${starStr(sr)}</div><h2 data-h>${esc(s.name)}: done!</h2>${s.id==="s0"?"":`<p class="say">You collected notch ${i}!</p>`}<div class="picbox">${DIA.staff(i,s.id==="s0"?0:i)}</div>
  <p class="src">Right on the first try: ${P.ok} of ${P.n}</p>${nx?`<p class="hook">${hw(nx.notch)}</p>`:`<p class="hook">You solved the riddle. Now cross the river: take the test!</p>`}
  <button class="btn" id="on">${nx?"Next: "+esc(nx.name)+" →":"To the test 🏆"}</button><button class="btn soft" id="map">Back to the map</button></div>`;
  $("on").onclick=()=>nx?openSt(nx.id):testHome();$("map").onclick=home;focusHead()}

/* ---- review ---- */
function review(){leave();const D=due(),per=Math.max(1,Math.ceil(8/D.length)),L=shuffle(D.flatMap(s=>shuffle(s.steps.filter(x=>x.y==="q")).slice(0,per).map(x=>({x,s:s.id}))));let i=0,ok=0;const R={};const q=[...L];
  const step=()=>{if(i>=q.length){/* a station moves on only if most of its questions were right; the next gap counts from today */D.forEach(s=>{const r=R[s.id],v=st.rev[s.id];if(r&&r[0]*2>=r[1]){v.s++;v.d=dayNo()}else v.d=dayNo()-GAPS[v.s]+1});save();toTop();app.innerHTML=`<div class="panel mid"><div class="bigstars">🔁✅</div><h2 data-h>Review done!</h2><p class="say">You remembered ${ok} of ${L.length} on the first try.</p><button class="btn" id="map">Back to the map</button></div>`;$("map").onclick=home;return focusHead()}
   toTop();app.innerHTML=`<div class="row"><button class="btn soft" id="back">← Map</button><span class="pill">🔁 ${i+1} / ${q.length}</span></div><div class="panel" id="pn"></div>`;$("back").onclick=home;
   const x=q[i],a=R[x.s]=R[x.s]||[0,0];ask($("pn"),x.x,"🔁 Do you remember?",r=>{if(i<L.length){a[1]++;if(r)a[0]++}if(r){if(i<L.length)ok++}else if(q.filter(z=>z===x).length<3)q.push(x);i++},step)};step()}

/* ---- the test: Rabbi Morris's question stays together with its bonuses; parts of at most 10 ---- */
const ALLQ=[...TEST,...FX];
/* order rules: question 19 comes after question 18's bonuses, and a new case comes only after every test question on the same idea */
function newTest(){const bl=[];TEST.forEach((q,i)=>{const l=bl[bl.length-1];if(q.b&&l&&TEST[l[0]].n===q.n)l.push(i);else bl.push([i])});
  const cap=[10,9,9,9,8,8],has=(b,n)=>TEST[b[0]].n===n;let best=null;
  for(let t=0;t<4000&&!best;t++){const lim=t<3000?cap:[10,10,10,10,10,10],bins=lim.map(()=>[]),size=z=>z.reduce((a,b)=>a+b.length,0);
    if(!shuffle(bl).sort((a,b)=>b.length-a.length).every(b=>{const c=shuffle(bins.map((z,k)=>k)).find(k=>size(bins[k])+b.length<=lim[k]);if(c===undefined)return false;bins[c].push(b);return true}))continue;
    const p=n=>bins.findIndex(z=>z.some(b=>has(b,n)));if(p(19)<p(18))continue;
    best=bins.map(z=>{z=shuffle(z);const a=z.findIndex(b=>has(b,19)),c=z.findIndex(b=>has(b,18));if(a>=0&&c>a)[z[a],z[c]]=[z[c],z[a]];return z.flat()})}
  const at=k=>Math.max(...best.map((z,i)=>z.some(q=>TEST[q].k.includes(k))?i:-1)),lim=best.map(z=>z.length);
  shuffle(FX.map((_,i)=>i)).map(i=>[i,Math.max(...FX[i].k.map(at))]).sort((a,b)=>b[1]-a[1]).forEach(([i,m])=>{const c=best.findIndex((z,k)=>k>=m&&z.length<10);if(c>=0)best[c].push(TEST.length+i)});
  st.test={parts:best,p:0,i:0,ok:0,n:0,pok:0,miss:[]};delete st.fix;save()}
function river(p,n){return `<div class="riv" role="img" aria-label="Part ${p} of ${n}">${[...Array(n)].map((_,i)=>`<span class="${i<p?"on":""}">${i===p-1?"🚶":i<p?"🪨":"🌊"}</span>`).join("")}<span>🏞️</span></div>`}
function testHome(){leave();hush();toTop();const t=st.test,open=ST.filter(s=>!isDone(s)).length;
  app.innerHTML=`<div class="row"><button class="btn soft" id="back">← Map</button></div><div class="panel mid"><div class="bigstars" aria-hidden="true">🏆</div><h2 data-h>Cross the river!</h2>${river(t?t.p:0,6)}<p class="say">6 short parts, up to 10 questions each. You can stop after any part. Every part takes you one step across the Yarden.</p>
  <p class="ex">Read EVERY choice. Some questions have more than one right answer. Watch for the word NOT!</p>${open?`<p class="src">You still have ${open} station${open>1?"s":""} to learn. It's better to finish them first.</p>`:""}
  ${st.fix?`<button class="btn" id="fx">🔧 Continue fixing: ${st.fix.q.length-st.fix.i} left</button>`:""}<button class="btn${st.fix?" soft":""}" id="go2">${t?`Continue: part ${t.p+1}`:"Start part 1"} →</button>${t?`<button class="btn soft" id="new">Start a new test</button>`:""}</div>`;
  $("back").onclick=home;$("go2").onclick=()=>{if(!st.test)newTest();testStep()};if($("fx"))$("fx").onclick=fixUp;if($("new"))$("new").onclick=()=>{const b=$("new");if(b.dataset.sure){newTest();testStep()}else{b.dataset.sure=1;b.textContent="Tap again: erase this test and start over"}};focusHead()}
function testStep(){const t=st.test,part=t.parts[t.p];if(t.i>=part.length)return partEnd();hush();toTop();const q=ALLQ[part[t.i]];
  app.innerHTML=`<div class="row"><button class="btn soft" id="back">← Map</button><span class="pill">🏆 Part ${t.p+1}: ${t.i+1} / ${part.length}</span></div><div class="bar" aria-hidden="true"><i style="width:${t.i/part.length*100}%"></i></div><div class="panel" id="pn"></div>`;$("back").onclick=home;
  ask($("pn"),q,q.b?`⭐ Bonus${q.n===17?"":" on question "+q.n}`:q.n?`Question ${q.n}`:"🧠 New case",ok=>{t.n++;if(ok){t.ok++;t.pok++}else t.miss.push(part[t.i]);t.i++;save()},testStep,"T"+part[t.i])}
function partEnd(){QUIET=false;const t=st.test,n=t.parts[t.p].length,last=t.p===t.parts.length-1,M=[...t.miss];toTop();
  const sc=starsFor(t.ok,t.n);if(last){stars.test=Math.max(stars.test||0,sc);save()}
  app.innerHTML=`<div class="panel mid">${last?`<div class="bigstars" aria-label="${sc} of 3 stars">${starStr(sc)}</div><h2 data-h>You crossed the Yarden!</h2>`:`<h2 data-h>Part ${t.p+1} done!</h2>`}${river(t.p+1,t.parts.length)}<div class="huge">${last?`${t.ok} / ${t.n}`:`${t.pok} / ${n}`}</div>${last?`<p class="src">In this part: ${t.pok} of ${n}</p>`:""}
  ${M.length?`<button class="btn" id="fix">Fix my ${M.length} mistake${M.length>1?"s":""} 🔧</button>`:`<p class="say">No mistakes. ${pr()}</p>`}<button class="btn ${M.length?"soft":""}" id="on">${last?"Finish":"Next part →"}</button>${last?"":`<button class="btn soft" id="map">Stop here for now</button>`}</div>`;
  const adv=()=>{if(last)delete st.test;else{t.p++;t.i=0;t.pok=0;t.miss=[]}save()};
  if(M.length)$("fix").onclick=()=>{adv();st.fix={q:M,i:0};save();fixUp()};$("on").onclick=()=>{adv();last?home():testStep()};if($("map"))$("map").onclick=()=>{adv();home()};focusHead()}
function fixUp(){leave();const F=st.fix,step=()=>{if(F.i>=F.q.length){delete st.fix;save();return st.test?testHome():home()}hush();toTop();app.innerHTML=`<div class="row"><button class="btn soft" id="back">← Map</button><span class="pill">🔧 ${F.i+1} / ${F.q.length}</span></div><div class="panel" id="pn"></div>`;$("back").onclick=home;const c=F.q[F.i];ask($("pn"),ALLQ[c],"🔧 Try it again",ok=>{if(!ok&&F.q.filter(z=>z===c).length<3)F.q.push(c);F.i++;save()},step,"T"+c)};step()}
matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>{const p=app.querySelector(".hero");if(p)home()});
home();
