# Full play in 3 sizes x light/dark; modes right / wrong (every first try wrong) / random; reload; fake clock; exports.
import sys,json,random,pathlib
from playwright.sync_api import sync_playwright
G=sys.argv[1];OUT=pathlib.Path(sys.argv[2]);OUT.mkdir(parents=True,exist_ok=True);URL='file://'+G
HELP='''()=>{window.HT={
 kind(){if(document.querySelector('.boxh'))return 'b';if(document.querySelector('.bin'))return 's';if(document.querySelector('.tile'))return 'o';if(document.querySelector('.opt'))return 'q';if(document.getElementById('next'))return 'c';return 'x'},
 cur(){const m=document.querySelector('[data-h]').textContent;return m},
 audit(){const r=[];const w=document.documentElement;if(w.scrollWidth>w.clientWidth)r.push('overflow '+w.scrollWidth);
  document.querySelectorAll('button,a.lib-back').forEach(b=>{const q=b.getBoundingClientRect();if(q.width&&getComputedStyle(b).visibility!=='hidden'&&(q.width<44||q.height<44))r.push('small '+b.textContent.slice(0,20)+' '+q.width+'x'+q.height)});
  document.querySelectorAll('#app *').forEach(e=>{if(!e.closest('svg')&&e.scrollWidth>e.clientWidth+2&&e.clientWidth>0&&!['svg','BDI','SPAN'].includes(e.tagName)&&getComputedStyle(e).display!=='inline')r.push('clip '+e.className+' '+e.textContent.slice(0,30))});return r}}}'''
errs=[];log={}
def click(pg,sel):pg.eval_on_selector(sel,'e=>e.click()')
def answer(pg,mode,first=True):
    """answers the screen that is shown; returns False if it is not a question screen"""
    k=pg.evaluate('HT.kind()')
    if k=='c':click(pg,'#next');return True
    if k=='x':return False
    if pg.query_selector('#go:not([hidden])'):click(pg,'#go');return True
    if k=='b':
        sol=pg.evaluate("()=>{const d=document.createElement('div'),h=document.querySelector('[data-h]').textContent;for(const s of ST)for(const x of s.steps)if(x.y==='s'){d.innerHTML=hw(x.q);if(d.textContent===h)return x.items.map(i=>i[2])}}")
        bs=pg.eval_on_selector_all('.boxh','e=>e.map(x=>x.dataset.b)')
        for i,z in enumerate(sol):
            c=z if mode=='right' else random.choice([x for x in bs if x!=z]) if mode=='wrong' else random.choice(bs)
            click(pg,f'.chip[data-c="{i}"]');click(pg,f'.boxh[data-b="{c}"]')
        if mode=='random':click(pg,'.box .chip');click(pg,'.boxh')
        click(pg,'#chk')
    elif k=='s':
        t=pg.evaluate("document.querySelector('.big-item b').textContent")
        b=pg.evaluate("t=>{const d=document.createElement('div');for(const s of ST)for(const x of s.steps)if(x.y==='s')for(const i of x.items){d.innerHTML=hw(i[1]);if(d.textContent===t)return i[2]}}",t)
        bs=pg.eval_on_selector_all('.bin','e=>e.map(x=>x.dataset.b)')
        c=b if mode=='right' or (mode=='wrong' and not first) else random.choice([x for x in bs if x!=b]) if mode=='wrong' else random.choice(bs)
        click(pg,f'.bin[data-b="{c}"]')
    elif k=='o':
        n=pg.evaluate("document.querySelectorAll('.tile').length")
        if mode!='right':click(pg,f'.tile[data-i="{n-1}"]')
        for i in range(n):click(pg,f'.tile[data-i="{i}"]')
    else:
        tag=pg.inner_text('.tags')
        if 'house ready' in tag:
            for _ in range(5):
                o=pg.eval_on_selector_all('.opt','e=>e.map(x=>x.dataset.t)');R=['A bundle of hyssop','3','The lintel, on top of the door','The two doorposts','Inside, until morning']
                if mode!='right':
                    w=[x for x in o if x not in R][0];pg.evaluate("t=>[...document.querySelectorAll('.opt')].find(b=>b.dataset.t===t).click()",w)
                pg.evaluate("t=>[...document.querySelectorAll('.opt')].find(b=>t.includes(b.dataset.t)).click()",R)
        elif 'riddle' in tag:
            if mode!='right':click(pg,'.opt[data-i="3"]')
            click(pg,'.opt[data-i="4"]')
        else:
            info=pg.evaluate("()=>{const h=document.querySelector('[data-h]').textContent;const d=document.createElement('div');const all=[...ST.flatMap(s=>s.steps),...TEST,...FX].filter(x=>x.y==='q');const o=[...document.querySelectorAll('.opt')].map(b=>[+b.dataset.i,b.children[1].textContent]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]).join('|');const q=all.find(x=>{d.innerHTML=hw(x.q);if(d.textContent!==h)return false;return [...x.c,...x.w.map(w=>w[0])].map(t=>{d.innerHTML=hw(t);return d.textContent}).join('|')===o});return q?[q.c.length,q.w.length]:null}")
            if not info:errs.append('question not found '+pg.evaluate('HT.cur()'));return False
            c,w=info
            good=mode=='right' or (mode=='wrong' and not first)
            if c==1:click(pg,f'.opt[data-i="{0 if good else (random.randrange(1,1+w) if mode=="wrong" else random.randrange(0,1+w))}"]')
            else:
                for i in (range(c) if good else [c]):click(pg,f'.opt[data-i="{i}"]')
                click(pg,'#chk')
    if pg.query_selector('#go[hidden]') or not pg.query_selector('#go'):errs.append('no next after answer: '+pg.evaluate('HT.cur()'));return False
    return True
def station(pg,sid,mode,rec=None,shots=None,reload=False):
    pg.evaluate('s=>openSt(s)',sid);n=0
    while n<200:
        n+=1
        k=pg.evaluate('HT.kind()')
        if k=='x':break
        a=pg.evaluate('HT.audit()')
        if a:errs.append(f'{sid} {mode} {a[:3]} @ {pg.evaluate("HT.cur()")[:40]}')
        if shots:pg.screenshot(path=str(OUT/f'{shots}-{sid}-{n:02d}.png'),full_page=True)
        if rec is not None:rec.append((sid,k,pg.inner_text('#pn')))
        if k=='c':click(pg,'#next');continue
        first='Second' not in pg.inner_text('.tags')
        if not answer(pg,mode,first):break
        if rec is not None:rec.append((sid,'f',pg.inner_text('#fb')))
        if shots and (n%4==0):pg.screenshot(path=str(OUT/f'{shots}-{sid}-{n:02d}f.png'),full_page=True)
        if reload and n==6:
            i=pg.evaluate("s=>st.pos[s].i",sid);pg.reload();pg.evaluate(HELP);pg.evaluate('GUARD=0')
            if pg.evaluate("s=>st.pos[s].i",sid)!=i:errs.append('reload lost place')
            pg.evaluate('s=>openSt(s)',sid);continue
        click(pg,'#go')
    if not pg.evaluate('s=>!!stars[s]',sid):errs.append(f'{sid} {mode} did not finish (n={n})')
    return pg.evaluate('s=>stars[s]',sid)
def test(pg,mode,shots=None):
    pg.evaluate('()=>{delete st.test;newTest();testStep()}');seen=[];parts=0
    P=pg.evaluate('st.test.parts');flat=[i for p in P for i in p]
    pos={i:(a,b) for a,p in enumerate(P) for b,i in enumerate(p)}
    KS=pg.evaluate("[...TEST,...FX].map(q=>[q.n||0,q.k])")
    for i in flat:
        if i>=53 and any(pos[j]>pos[i] for j in range(53) if set(KS[j][1])&set(KS[i][1])):errs.append(f'new case {i} before its idea')
    if min(pos[j] for j in range(53) if KS[j][0]==19)<max(pos[j] for j in range(53) if KS[j][0]==18):errs.append('Q19 before Q18')
    if max(map(len,P))>10 or sorted(i for i in flat if i<53)!=list(range(53)) or len(set(flat))!=len(flat):errs.append('test parts wrong '+str([len(p) for p in P]))
    for _ in range(300):
        if pg.query_selector('#on'):
            parts+=1
            if shots:pg.screenshot(path=str(OUT/f'{shots}-part{parts}.png'),full_page=True)
            last=pg.inner_text('#on')=='Finish'
            if pg.query_selector('#fix') and mode!='right':
                click(pg,'#fix')
                for _ in range(40):
                    if not pg.query_selector('#pn'):break
                    answer(pg,'right');click(pg,'#go')
                if last:break
                if pg.query_selector('#go2'):click(pg,'#go2')
            else:
                click(pg,'#on')
                if last:break
            continue
        a=pg.evaluate('HT.audit()')
        if a:errs.append(f'test {a[:3]} @ {pg.evaluate("HT.cur()")[:40]}')
        if shots and len(seen)%6==0:pg.screenshot(path=str(OUT/f'{shots}-q{len(seen):02d}.png'),full_page=True)
        seen.append(1);answer(pg,mode);click(pg,'#go')
    if parts!=6 or not pg.evaluate('!!stars.test'):errs.append(f'test {mode} ended after {parts} parts')
    return pg.evaluate('stars.test'),len(seen)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    def page(w,h,dark):
        c=b.new_context(viewport={'width':w,'height':h},color_scheme='dark' if dark else 'light',reduced_motion='reduce')
        c.route('**/fonts.googleapis.com/**',lambda r:r.abort());pg=c.new_page()
        pg.on('pageerror',lambda e:errs.append('JS '+str(e)));pg.on('console',lambda m:errs.append('console '+m.text) if m.type=='error' and 'ERR_FAILED' not in m.text else None)
        pg.goto(URL);pg.evaluate(HELP);pg.evaluate('GUARD=0');return pg
    ids=None
    for (w,h) in [(390,844),(320,640),(820,1180)]:
        for dark in (0,1):
            pg=page(w,h,dark);ids=pg.evaluate('ST.map(s=>s.id)');tag=f'{w}{"d" if dark else "l"}'
            rec=[] if (w==390 and not dark) else None
            s=[station(pg,i,'right',rec,tag if (w!=820 or dark) else tag) for i in ids]
            pg.evaluate('home()');pg.screenshot(path=str(OUT/f'{tag}-home.png'),full_page=True)
            t=test(pg,'right',tag);print(tag,'stars',s,'test',t)
            if set(s)!={3} or t[0]!=3:errs.append('right mode must give 3 stars')
            if rec is not None:
                (OUT/'screens.json').write_text(json.dumps(rec,ensure_ascii=False))
    for mode in ('wrong','random'):
        random.seed(7);pg=page(390,844,0);s=[station(pg,i,mode,reload=(mode=='random')) for i in ids];print(mode,s,test(pg,mode))
        if mode=='wrong' and max(s)>1:errs.append('wrong first tries must not earn stars above 1')
    # double taps with the guard on: right answers stay right, no card is skipped
    pg=page(390,844,0);pg.evaluate('GUARD=320')
    for sid in ('s6','s8'):
        pg.evaluate('s=>openSt(s)',sid);pg.evaluate("T0=-1e9")
        for _ in range(60):
            if pg.evaluate('HT.kind()')=='x':break
            i0=pg.evaluate("s=>st.pos[s]?st.pos[s].i:-1",sid)
            if pg.query_selector('#next'):
                pg.wait_for_timeout(330);pg.dblclick('#next')
                i1=pg.evaluate("s=>st.pos[s]?st.pos[s].i:-1",sid)
                if i1!=i0+1:errs.append(f'double tap skipped a card {sid} {i0}->{i1}')
            elif 'house ready' in pg.inner_text('.tags'):
                for t in ['A bundle of hyssop','3','The lintel, on top of the door','The two doorposts','Inside, until morning']:
                    pg.wait_for_timeout(330);el=pg.query_selector(f'.opt[data-t="{t}"]');el.dblclick() if t!='Inside, until morning' else el.click()
                if pg.query_selector('.opt.no'):errs.append('double tap hurt the door')
                pg.wait_for_timeout(330);pg.click('#go')
            else:
                pg.evaluate('GUARD=0');answer(pg,'right');click(pg,'#go');pg.evaluate('GUARD=320;T0=-1e9')
        if pg.evaluate('s=>stars[s]',sid)!=3:errs.append('double taps lost stars '+sid)
    # mistakes list survives a reload
    pg=page(390,844,0);pg.evaluate('()=>{newTest();testStep()}')
    for _ in range(12):
        if pg.query_selector('#fix'):break
        answer(pg,'wrong');click(pg,'#go')
    click(pg,'#fix');n=pg.evaluate('st.fix.q.length');pg.reload();pg.evaluate(HELP);pg.evaluate('GUARD=0;testHome()')
    if n!=10 or not pg.query_selector('#fx') or pg.evaluate('st.test.p')!=1:errs.append('mistake list lost')
    # reviews: all wrong comes back tomorrow; right moves on; nothing collapses after a long break
    pg=page(390,844,0)
    for i in ids:station(pg,i,'right')
    pg.evaluate('()=>{window.R0=Date.now();Date.now=()=>R0+8*864e5;review()}')
    for _ in range(60):
        if not pg.query_selector('#pn'):break
        answer(pg,'wrong');
        if pg.query_selector('#go:not([hidden])'):click(pg,'#go')
    if pg.evaluate('Object.values(st.rev).some(r=>r.s>0)'):errs.append('failed review moved on')
    if pg.evaluate('due().length'):errs.append('review again on the same day')
    pg.evaluate('()=>{Date.now=()=>R0+9*864e5}')
    if pg.evaluate('due().length')!=len(ids):errs.append('failed review does not return tomorrow')
    pg.evaluate('review()')
    for _ in range(60):
        if not pg.query_selector('#pn'):break
        answer(pg,'right');click(pg,'#go')
    if pg.evaluate('Object.values(st.rev).some(r=>r.s!==1)') or pg.evaluate('due().length'):errs.append('good review did not move all stations by one')
    pg.evaluate('home()');pg.evaluate("openSt('s1')");pg.go_back();pg.wait_for_timeout(200)
    if not pg.query_selector('.hero'):errs.append('Back does not go to the map')
    # reminder: fake clock
    pg=page(390,844,0);station(pg,'s1','right')
    for d,want in [(0,0),(1,1),(2,0),(4,1),(5,0),(11,1),(30,0)]:
        pg.evaluate('d=>{window.R0=window.R0||Date.now();Date.now=()=>R0+d*864e5;home()}',d);got=1 if pg.query_selector('#rev') else 0
        if got!=want:errs.append(f'reminder day {d}: {got} want {want}')
        if got:
            click(pg,'#rev')
            for _ in range(30):
                if not pg.query_selector('#pn'):break
                answer(pg,'right');click(pg,'#go')
            click(pg,'#map')
    b.close()
u=sorted(set(errs));print(len(u),'problems');print('\n'.join(u[:40]))
