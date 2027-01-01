import json,sys
import os;os.makedirs('/tmp/qa/deep',exist_ok=True)
from playwright.sync_api import sync_playwright
CASES=[
 ('ko','siwoo','L2_h0_dating',"S.round=2;S.house=0;S.money=93144041;S.tok=365;Object.assign(famOf(),{st:1,love:37,partner:{n:'올리비아',job:'제빵사',flag:'🇺🇸',look:LOOK()},dateT:0})"),
 ('ko','haeun','L1_h0_fresh',"S.round=1;S.house=0;S.money=3e5"),
 ('en','dohyun','L1_h4_kids',"S.round=1;S.house=4;S.money=8e8;Object.assign(famOf(),{st:2,love:100,partner:{n:'Mia',job:'Nurse',flag:'🇺🇸',look:LOOK()},kids:[{n:'Leo',born:S.month-12*6,pa:ageF()-6,look:LOOK()},{n:'Ava',born:S.month-12*15,pa:ageF()-15,look:LOOK()}]})"),
 ('tr','ayse','L3_h2_rich',"S.round=3;S.house=2;S.money=5e10;S.tok=900"),
 ('ja','seoyun','L4_h1',"S.round=4;S.house=1;S.money=2e11"),
 ('ar','narae','L5_h3',"S.round=5;S.house=3;S.money=3e13;Object.assign(famOf(),{st:2,love:100,partner:{n:'Omar',job:'Pilot',flag:'🇦🇪',look:LOOK()},kids:[{n:'Sara',born:S.month-12*24,pa:ageF()-24,look:LOOK()}]})"),
]
sel=sys.argv[1:] 
with sync_playwright() as p:
    b=p.chromium.launch()
    for lg,ch,tag,setup in CASES:
        if sel and tag not in sel: continue
        c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=1.5);c.add_init_script(f"localStorage.setItem('ml_lang','{lg}');localStorage.setItem('ml_plz_ann','1')")
        pg=c.new_page();errs=[];pg.on('pageerror',lambda x:errs.append(str(x)[:200]))
        pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html')));pg.wait_for_timeout(5200)
        ok=pg.evaluate(f"(()=>{{const x=[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.ch==='{ch}'||x.dataset.c==='{ch}'||x.outerHTML.includes('\"{ch}\"'));if(x)x.click();return !!x}})()")
        pg.locator('#go').click();pg.wait_for_timeout(3000)
        pg.evaluate("const st=document.createElement('style');st.textContent='#howto,#coach,#btqInv,#toast{display:none!important}';document.head.appendChild(st);['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});S.tut=99")
        pg.evaluate(setup+";applyNation();drawRoom();hud();save();render()");pg.wait_for_timeout(500)
        tabs=pg.evaluate("tabsNow().map(t=>t[0])")
        rep={'case':tag,'ch':pg.evaluate('S.ch'),'tabs':tabs,'issues':[]}
        if rep['ch']!=ch: rep['issues'].append(['WRONG CHARACTER',ch])
        for t in tabs:
            pg.evaluate(f"TAB='{t}';render();updateBuy()");pg.wait_for_timeout(250)
            iss=pg.evaluate("""(()=>{const out=[];const L=$('list');if(!L.innerText.trim())out.push('EMPTY TAB');
             L.querySelectorAll('.buy').forEach(b=>{if(b.disabled)return;const n=+b.dataset.need;if(n&&n>S.money&&!(b.dataset.card&&CASH()>=n))out.push('ENABLED-UNAFFORDABLE: '+b.innerText.replace(/\\n/g,' ')+' need='+n)});
             document.querySelectorAll('#tabs span,#crB,#tokB').forEach(e=>{if(e.scrollWidth>e.clientWidth+1)out.push('CLIP: '+e.innerText)});L.querySelectorAll('.buy,b,small,p,h3,span').forEach(e=>{if(e.scrollWidth>e.clientWidth+3&&getComputedStyle(e).overflow!=='visible'&&e.clientWidth>0)out.push('CLIP: '+e.tagName+' '+e.innerText.slice(0,40))});
             const W=document.documentElement.clientWidth;L.querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>0&&(r.right>W+2||r.left<-2))out.push('OVERFLOW-X: '+e.tagName+'.'+e.className+' '+(e.innerText||'').slice(0,30))});
             return [...new Set(out)].slice(0,12)})()""")
            if iss: rep['issues'].append([t,iss])
            pg.screenshot(path=f'/tmp/qa/deep/{tag}_{t}.png',full_page=True)
        if lg!='ko':
            kor=pg.evaluate("(()=>{const r=[];const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){const t=n.nodeValue.trim();if(/[가-힣]/.test(t)&&n.parentElement&&n.parentElement.offsetParent!==null)r.push(t.slice(0,40))}return [...new Set(r)].slice(0,15)})()")
            rep['kor_last_tab']=kor
        rep['errs']=errs
        print(json.dumps(rep,ensure_ascii=False))
        c.close()
    b.close()
