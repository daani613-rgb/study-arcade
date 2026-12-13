// Structure and leak checks (replaces the lost leak5.js). Usage: node check.js N
const N=process.argv[2],C=require(`/home/claude/sie/ch${N}/ch${N}.js`),W=require(`/home/claude/sie/ch${N}/ch${N}_words.js`);
const terms=C.lessons.flatMap(l=>l.terms.map(t=>t[0]));const bad=[];
const stop=new Set(["the","a","an","of","and","or","to","in","on","for","vs","vs.","with","by","its","is"]);
const toks=t=>t.toLowerCase().replace(/\(.*?\)/g," ").split(/[^a-z0-9]+/).filter(x=>x.length>2&&!stop.has(x));
for(const t of terms){const w=W.words[t];if(!w){bad.push("MISSING word "+t);continue}const d=w.def.toLowerCase();for(const k of toks(t))if(new RegExp("\\b"+k).test(d))bad.push(`LEAK ${t} -> ${k}`)}
for(const k of Object.keys(W.words))if(!terms.includes(k))bad.push("EXTRA word "+k);
const sc=[0,0,0,0];W.sorter.items.forEach(i=>sc[i[2]]++);
for(const p of W.pairs){for(const s of [p.a,p.b])if(!W.words[s])bad.push("PAIR term not a word: "+s);const a=p.items.filter(i=>i[2]==="a").length,b=p.items.length-a;if(!a||!b)bad.push("ONE-SIDED pair "+p.a)}
const all=[...C.exam,...C.lessons.flatMap(l=>l.checks)];all.forEach((q,i)=>{if(q.o.length!==4)bad.push("opts!=4 at "+i);if(new Set(q.o.map(o=>o[0])).size!==4)bad.push("dup option at "+q.en.slice(0,40))});
const txt=JSON.stringify([C,W]);if(/[–—]/.test(txt))bad.push("DASH found");
console.log("lessons",C.lessons.length,"exam",C.exam.length,C.lessons.map(l=>l.story.length+"/"+l.terms.length+"/"+l.checks.length).join(" "));
console.log("sorter",sc,"words",Object.keys(W.words).length,"pairs",W.pairs.length,"examWords",W.examWords.length);
console.log(bad.length?bad.join("\n"):"OK no problems");
