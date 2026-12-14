import sys,random,re,json,time
from playwright.sync_api import sync_playwright
lg=sys.argv[1];secs=int(sys.argv[2]) if len(sys.argv)>2 else 90
URL='file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html'))
rnd=random.Random(7+len(lg))
def vis(pg,sel):
    try: return pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');if(!e)return false;const c=getComputedStyle(e);return c.display!=='none'}})()")
    except: return False
def settle(pg,n=8):
    for _ in range(n):
        acted=False
        for sel,btn in [('#coach','#cskip'),('#cine','#cine button'),('#modal','#mb button')]:
            if vis(pg,sel):
                bs=pg.locator(btn)
                if bs.count():
                    try: bs.nth(rnd.randrange(bs.count())).click(timeout=500);acted=True
                    except: pass
        if vis(pg,'#shop'):
            try: pg.locator('#shopX').first.click(timeout=500);acted=True
            except: pg.evaluate("$('shop').style.display='none'")
        if not acted: break
        pg.wait_for_timeout(40)
with sync_playwright() as p:
    b=p.chromium.launch()
    ctx=b.new_context(viewport={'width':390,'height':844})
    ctx.add_init_script(f"""try{{localStorage.setItem('ml_lang','{lg}')}}catch(e){{}};
    window.alert=window.confirm=window.prompt=function(){{throw new Error('native dialog used')}};
    (function(){{const o=window.requestAnimationFrame.bind(window);let base=null;window.requestAnimationFrame=cb=>o(t=>{{if(base===null)base=t;cb(base+(t-base)*60)}})}})();""")
    pg=ctx.new_page();errs=[]
    pg.on('pageerror',lambda e:errs.append(str(e)[:220]))
    pg.route(re.compile(r'https?://.*'),lambda r:r.abort())
    pg.goto(URL);pg.wait_for_timeout(400)
    n=pg.locator('#pick .ch').count()
    pg.locator('#pick .ch').nth(rnd.randrange(n)).click();pg.locator('#go').click();pg.wait_for_timeout(200)
    settle(pg,20)
    t0=time.time();acts=0
    while time.time()-t0<secs:
        r=rnd.random()
        try:
            if r<.45:
                for i in range(rnd.randint(3,15)): pg.locator('#tap').click(force=True,timeout=300)
            elif r<.85:
                t=rnd.choice(['job','self','move','mart','decor','fam','fam','day','rec'])
                pg.evaluate(f"if(S){{TAB='{t}';render()}}")
                bs=pg.locator('#list button:not([disabled])');c=bs.count()
                if c:
                    i=rnd.randrange(c)
                    if (bs.nth(i).get_attribute('id') or '') not in ('reset','logoutB'):
                        bs.nth(i).click(timeout=500)
            elif r<.9:
                pg.evaluate("if(S){S.money+=Math.max(5e6,S.money*.5);S.tok+=200}")
            else:
                sel=rnd.choice(['#crB','#tokB','#boost','#help','#rR','#rL','#debtB'])
                if vis(pg,sel): pg.locator(sel).click(timeout=500)
            acts+=1
        except Exception as e: pass
        settle(pg)
        if not pg.evaluate("!!S"):
            # went back to pick (prestige/reset) → continue
            try:
                pg.locator('#go').click(timeout=800);settle(pg,10)
            except: pass
    st=pg.evaluate("S?{month:S.month,house:S.house,famst:(S.fam||{}).st,kids:((S.fam||{}).kids||[]).length,preg:(S.fam||{}).due,loans:((S.fin||{}).loans||[]).length,card:!!((S.fin||{}).card),cr:(S.fin||{}).score,karma:S.karma,round:S.round}:null")
    print(json.dumps({'lang':lg,'acts':acts,'state':st,'errs':errs[:10]},ensure_ascii=False))
    b.close()
