// Generator validity and rank balance for a chapter's calcs. Usage: node gen.js N [samples]
const fs=require("fs");const N=process.argv[2],M=+(process.argv[3]||20000);
const h=fs.readFileSync(`/home/claude/sie/sie-ch${N}.html`,"utf8");const i=h.indexOf("<script>const DATA=")+"<script>const DATA=".length;const D=JSON.parse(h.slice(i,h.indexOf("</script>",i)).trim().replace(/;$/,""));
const s=h.indexOf("const Rn"),e=h.indexOf("function calcHome");let js=h.slice(s,e);
global.shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pre=h.slice(h.indexOf("const bidi"),h.indexOf("const Rn"));
eval(pre.replace(/\bconst /g,"var ")+js.replace(/\bconst (Rn|r2|nm|usd|CF|calcItem)\b/g,"var $1").replace(/^function calcItem/m,"var calcItem=function"));
for(const k of D.calcs){let badN=0;const rank=[0,0,0,0];for(let t=0;t<M;t++){let it;try{it=calcItem(k)}catch(x){badN++;continue}const hs=it.opts.map(o=>String(o.h));if(it.opts.length!==4||new Set(hs).size!==4||hs.some(x=>/NaN|undefined|Infinity/.test(x)))badN++;const num=x=>parseFloat(String(x).replace(/[^0-9.\-]/g,""));const ok=it.opts.find(o=>o.ok);const r=it.opts.filter(o=>num(o.h)<num(ok.h)).length;rank[r]++}
console.log(k.padEnd(9),"bad",badN,"rank (smallest..largest):",rank.map(x=>Math.round(x/M*100)+"%").join(" "))}
