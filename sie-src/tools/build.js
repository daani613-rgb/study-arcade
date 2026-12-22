// Build games/sie-chN.html from chN/chN.js + chN/chN_words.js using the recovered engine template.
// Usage: node build.js N
const fs=require("fs"),path=require("path");const N=process.argv[2];
const root="/home/claude/sie",C=require(`${root}/ch${N}/ch${N}.js`),Wd=require(`${root}/ch${N}/ch${N}_words.js`);
let seed=Number(N)*7919+17;const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const sh=q=>{const idx=q.o.map((_,i)=>i);for(let i=idx.length-1;i>0;i--){const j=Math.floor(rnd()*(i+1));[idx[i],idx[j]]=[idx[j],idx[i]]}const key=q.a||0;return {...q,o:idx.map(i=>q.o[i]),a:idx.indexOf(key)}};
const D={id:C.id,section:C.section,title:C.title,heTitle:C.heTitle,lessons:C.lessons.map(l=>({...l,checks:l.checks.map(sh)})),exam:C.exam.map(sh),calcs:Wd.calcs,words:Wd.words,examWords:Wd.examWords,sorter:Wd.sorter,pairs:Wd.pairs};
const tpl=fs.readFileSync(`${root}/engine_site.html`,"utf8");
const out=tpl.replace("__DATA__",()=>JSON.stringify(D)).replace(/<title>[^<]*<\/title>/,()=>`<title>SIE Study: ${C.title.replace(/^Chapter \d+: /,"")}</title>`);
if(!/<\/html>\s*$/.test(out)||out.split("</html>").length!==2||out.split("<script").length!==out.split("</script>").length)throw new Error("build guard: text after </html> or unbalanced script tags");fs.writeFileSync(`/home/claude/study-arcade/games/sie-ch${N}.html`,out);fs.writeFileSync(`${root}/sie-ch${N}.html`,out);
console.log("built",N,out.length);
