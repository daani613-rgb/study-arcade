// Test-wiseness fixes for SIE chapter 27. Usage: node /tmp/a27/ch27r.js [dir]   (default dir: /home/claude/sie/ch27)
// Edits ch27.js, ch27_words.js, f27_generators.js in place by exact unique string replacement; throws if any target is not found exactly once (no file is written unless all its targets match).
const fs=require('fs'),path=require('path');
const dir=process.argv[2]||'/home/claude/sie/ch27';
const E=Object.assign({},require('/tmp/a27/content_edits.js'),{"f27_generators.js":require('/tmp/a27/ch27r_gen.js')});
const out={};
for(const f in E){let s=fs.readFileSync(path.join(dir,f),'utf8');for(const [a,b] of E[f]){const n=s.split(a).length-1;if(n!==1)throw new Error(f+': target found '+n+' times: '+a.slice(0,100));s=s.replace(a,()=>b)}out[f]=s}
for(const f in out){fs.writeFileSync(path.join(dir,f),out[f]);console.log('edited',f,E[f].length,'replacements')}
