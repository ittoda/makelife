from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True,is_mobile=True);c.add_init_script("localStorage.setItem('ml_lang','ko')")
    pg=c.new_page();e=[];pg.on('pageerror',lambda x:e.append(str(x)))
    pg.goto('file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html')));pg.wait_for_timeout(5500)
    pg.locator('#pick .ch').first.click();pg.locator('#go').click();pg.wait_for_timeout(3500)
    pg.evaluate("const h=$('howto');if(h)h.remove();['coach','cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});mgLock=()=>0;const st=document.createElement('style');st.textContent='#howto,#coach{display:none!important}';document.head.appendChild(st);mgOpen('arrows')");pg.wait_for_timeout(300)
    pg.evaluate("const h=$('howto');if(h)h.remove();$('coach').style.display='none';$('mgGo').click()");pg.wait_for_timeout(300)
    tot=pg.evaluate("$('mgBody').textContent");print(tot[:20])
    r=pg.evaluate("(()=>{const r=document.querySelector('svg.mgarw').getBoundingClientRect();return [r.left,r.top,r.width,r.height]})()");print(r)
    pg.screenshot(path='/tmp/qa/arw0.png')
    sy0=pg.evaluate("scrollY")
    print('hit',pg.evaluate(f"(()=>{{const e=document.elementFromPoint({r[0]+150},{r[1]+150});return e.tagName+'#'+e.id+'.'+e.className.baseVal+'|'+(e.closest('#howto')?'HOWTO':'')+(e.closest('#coach')?'COACH':'')}})()"))
    pg.evaluate("document.querySelector('svg.mgarw').addEventListener('pointerdown',e=>window.__pd=(window.__pd||0)+1)")
    for rnd in range(25):
        for yy in range(7):
            for xx in range(7):
                pg.touchscreen.tap(r[0]+(xx+.5)*r[2]/7, r[1]+(yy+.5)*r[3]/7)
        t=pg.evaluate("$('mgPts')?$('mgPts').textContent:'end'");
        print(rnd,t,pg.evaluate('window.__pd'))
        if t=='end' or not pg.evaluate("!!document.querySelector('svg.mgarw')"):break
    print('pts',t,'scroll',sy0,pg.evaluate("scrollY"),e)
    pg.screenshot(path='/tmp/qa/arw1.png')
    b.close()
