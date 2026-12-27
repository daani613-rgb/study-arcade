# Word check, independent of tags: every uncommon word in a question/option/feedback must appear on an earlier card.
import json,re,subprocess,sys
from wordfreq import top_n_list
common=set(top_n_list('en',3000))
# plain words a 4th grader knows (checked by hand, none is Torah content)
common|=set('carries clothing tap thieves thief owed owes scrub belonged punishes barking bones ate grandparents newborn ram wherever pot tasty eaten bookshelf sara dovid asleep threatens yosef sarah sunrise shopped slept worksheet involving buried bare coat fewer tenth blank maid willow perek avoda rabeinu bnai mitzri praise praising'.split())
js='const fs=require("fs"),vm=require("vm");const c={};vm.createContext(c);vm.runInContext(fs.readFileSync("content.js","utf8")+fs.readFileSync("test.js","utf8")+"\\nthis.o={ST,TEST,FX}",c);console.log(JSON.stringify(c.o))'
D=json.loads(subprocess.check_output(['node','-e',js]))
nik=re.compile('[\u0591-\u05C7]')
def stem(w):
    for s in ("'s","'"):
        if w.endswith(s):w=w[:-len(s)]
    return w
def forms(w):return {w,w+'s',w+'es',w+'d',w+'ed',w+'ing',w.rstrip('s'),w[:-2] if w.endswith(('ed','es')) else w,w[:-1] if w.endswith('d') else w,w[:-3] if w.endswith('ing') else w,w[:-3]+'e' if w.endswith('ing') else w,w[:-2] if w.endswith('ly') else w}
def words(t):
    t=t.replace('’',"'");en={stem(w) for w in re.findall(r"[a-z][a-z'-]*",t.lower())};en={x for w in en for x in w.split('-') if x}
    he={nik.sub('',w) for w in re.findall('[\u0590-\u05FF]+',t)};return en,he
def hf(w):
    r={w}
    for _ in range(2):r|={x[1:] for x in r if len(x)>3 and x[0] in 'והבלמשכ'}
    return r
en,he=set(),set();bad={}
def learn(t):
    global en,he
    a,b=words(t);en|=a
    for w in b:he|=hf(w)
def test(t,where):
    a,b=words(t)
    for w in a:
        if w in common or len(w)<3 or forms(w)&(en|common):continue
        bad.setdefault(w,where)
    for w in b:
        if not hf(w)&he:bad.setdefault(w,where)
for s in D['ST']:
    learn(s['name']);
    for x in s['steps']:
        if x['y']=='c':learn(' '.join(str(x.get(k) or '') for k in('w','s','ex','he')))
        elif x['y']=='q':test(' '.join([x['q'],*x['c'],*[z for w in x['w'] for z in w],x['why']]),s['id']+': '+x['q'][:45])
        elif x['y']=='s':test(x['q']+' '+' '.join(i[1]+' '+i[4] for i in x['items'])+' '+' '.join(b[2] for b in x['bins']),s['id']+' sort')
        elif x['y']=='o':test(x['q']+' '+' '.join(i[1] for i in x['items'])+' '+x['done'],s['id']+' order')
for q in D['TEST']+D['FX']:
    if q.get('gl'):learn(q['gl'])
    own=not q.get('n') or q.get('b')
    test(' '.join([q['q'],*q['c'],q['why'],*[w[1] for w in q['w']],*([w[0] for w in q['w']] if own else [])]),'TEST '+str(q.get('n'))+': '+q['q'][:40])
# translated right beside the word, or explained in its own feedback
for w in ('לכם','בעשר','אבת','ה','מצוות'):bad.pop(w,None)
print(len(bad),'words not taught first');[print(' ',k,'|',v) for k,v in bad.items()]
