// automatic checks: tags/order, why_not, key, length ranks
const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);
vm.runInContext(fs.readFileSync(__dirname+"/content.js","utf8")+fs.readFileSync(__dirname+"/test.js","utf8")+"\nthis.ST=ST;this.TEST=TEST;this.FX=FX;",c);
const {ST,TEST,FX}=c;let err=0;const E=m=>{err++;console.log("FAIL",m)};
const taught={},asked={};let pos=0;
for(const s of ST){for(const x of s.steps){pos++;
  if(x.y==="c"){if(!x.src)E("no source "+x.w);x.k.forEach(k=>taught[k]??=pos);x.k.forEach(k=>taught["L"+k]=pos);
    const n=x.s.split(/\s+/).length;if(n>30)E("long card "+n+" "+x.w);if(0)console.log("long card",n,x.w)}
  else{const ks=x.items&&x.y==="s"?x.items.map(i=>i[3]):x.k;for(const k of ks){if(k==="st")continue;if(!taught[k])E(s.id+" asked before taught "+k+" "+(x.q||x.id));
     else{const gap=pos-taught["L"+k]-1;if(!asked[k]&&gap<2)E(s.id+` gap ${gap} for ${k}: ${x.q||x.id}`)}asked[k]=1}
    if(x.y==="q"){x.w.forEach(w=>{if(!w[1])E("no why_not "+w[0])});if(!x.why)E("no why")}}}
  const t=s.steps.filter(x=>x.t);if(s.id!=="s0"){if(!t.some(x=>x.t==="why"))E(s.id+" no why");if(!t.some(x=>x.t==="case"))E(s.id+" no case");if(!s.steps.some(x=>"sod".includes(x.y[0])&&x.y!=="c"&&x.y!=="q"))E(s.id+" no action")}}
for(const q of [...TEST,...FX]){q.k.forEach(k=>{if(!taught[k])E("test asks untaught "+k)});q.w.forEach(w=>{if(!w[1])E("no why_not "+w[0])})}
Object.keys(taught).filter(k=>/^k/.test(k)).forEach(k=>{if(!asked[k]&&k!=="k32")E("never asked in a station "+k)});
for(const k of Object.keys(taught).filter(k=>/^k/.test(k)&&!["k1","k7","k13b","k32"].includes(k)))if(!TEST.some(q=>q.k.includes(k)))E("not in test "+k);
const nQ=TEST.filter(q=>!q.b).length,nB=TEST.filter(q=>q.b).length;console.log("questions",nQ,"bonuses",nB);if(nQ!==24||nB!==29)E("count");
// key: letters from the short key, order of options from the test page
const KEY={1:["d"],2:["c"],3:["b"],4:["a","b"],5:["c"],6:["d"],7:["b"],8:["c"],9:["b"],10:["c"],11:["a"],12:["a"],13:["b"],14:["a"],15:["c"],16:["c"],18:["b"],19:["b","c","d"],20:["c"],21:["a","d"],22:["b"],23:["d"],24:["b"],25:["c"]};
const fam={"T":0};for(const [n,l] of Object.entries(KEY)){const q=TEST.find(q=>q.n==n&&!q.b);if(q.c.length!==l.length)E("key count Q"+n);if(q.c.length+q.w.length!==4)E("options Q"+n)}
// length ranks
const len=s=>s.replace(/[\u0591-\u05C7]/g,"").length;
const rank=(name,L)=>{L=L.filter(q=>q.c.length===1);let lo=0,sh=0,ex=0;const bad=[];L.forEach(q=>{const c=len(q.c[0]),w=q.w.map(x=>len(x[0]));ex+=1/(w.length+1);if(w.every(x=>x<c)){lo++;bad.push("L:"+q.c[0])}if(w.every(x=>x>c)){sh++;bad.push("S:"+q.c[0])}});
  const n=L.length,cap=n<10?ex+1:ex+.1*n;const f=(v,t)=>{if(v>cap)E(`${name}: correct is ${t} in ${v}/${n} (cap ${cap.toFixed(1)})`)};f(lo,"longest");f(sh,"shortest");console.log(name,"n",n,"longest",lo,"shortest",sh,"cap",cap.toFixed(1));if(process.argv[2]==="-v")console.log(bad.join("\n"))};
ST.forEach(s=>rank(s.id,s.steps.filter(x=>x.y==="q")));
rank("teacher's questions",TEST.filter(q=>!q.b));rank("bonuses",TEST.filter(q=>q.b));rank("new cases",FX);rank("type why",ST.flatMap(s=>s.steps.filter(x=>x.t==="why")));rank("type case",ST.flatMap(s=>s.steps.filter(x=>x.t==="case")));
console.log(err?err+" FAILURES":"ALL PASS");process.exitCode=err?1:0;
