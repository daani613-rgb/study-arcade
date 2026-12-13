# Play-through test (replaces lost test.js): answers every lesson check and the exam correctly via the real UI.
import sys,json
from playwright.sync_api import sync_playwright
N=sys.argv[1]; path=f"file:///home/claude/sie/sie-ch{N}.html"
errs=[]
with sync_playwright() as p:
    b=p.chromium.launch(); pg=b.new_page(viewport={"width":390,"height":844})
    pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto(path); pg.wait_for_timeout(300)
    D=pg.evaluate("DATA")
    bad=0
    for li,l in enumerate(D["lessons"]):
        for k,q in enumerate(l["checks"]):
            pg.evaluate(f"checks({li},{k},0)")
            key=q["o"][q["a"]][0]
            opts=pg.query_selector_all(".opt")
            hit=[o for o in opts if o.eval_on_selector("span:not(.l)","e=>e.childNodes[0].textContent").strip()==key.strip()]
            if len(hit)!=1: bad+=1; print("CHECK match",li,k,len(hit),key); continue
            hit[0].click()
            if "ok" not in (hit[0].get_attribute("class") or ""): bad+=1
    pg.evaluate("exam()"); pg.wait_for_timeout(100)
    for n in range(len(D["exam"])):
        en=pg.inner_text(".panel .q")
        q=[x for x in D["exam"] if x["en"].replace("<b>","").replace("</b>","")==en.strip()] or [x for x in D["exam"] if en.strip()[:60] in x["en"]]
        if len(q)!=1: bad+=1; print("EXAM match", len(q), en[:60])
        key=q[0]["o"][q[0]["a"]][0]
        opts=pg.query_selector_all(".opt"); hit=[o for o in opts if o.eval_on_selector("span:not(.l)","e=>e.childNodes[0].textContent").strip()==key.strip()]
        if len(hit)!=1: bad+=1
        hit[0].click()
        nx=pg.query_selector("#next") or pg.query_selector("#finish") or pg.query_selector("#end")
        if n<len(D["exam"])-1: pg.click("#next")
    pg.click("#fin"); pg.wait_for_timeout(300)
    big=pg.query_selector(".big"); score=big.inner_text() if big else "no result"
    print(f"ch{N}: checks/exam mismatches {bad}, exam score {score}, page errors {len(errs)}", errs[:3])
    b.close()
