import sys,random,re,json
from playwright.sync_api import sync_playwright
LANGS=sys.argv[1].split(',')
SEED=int(sys.argv[2]) if len(sys.argv)>2 else 1
URL='file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html'))
out={};OV={}
def vis(pg,sel):
    try: return pg.evaluate(f"(()=>{{const e=document.querySelector('{sel}');if(!e)return false;const c=getComputedStyle(e);return c.display!=='none'&&c.visibility!=='hidden'}})()")
    except: return False
def settle(pg,rnd,errs,n=10):
    for _ in range(n):
        acted=False
        if vis(pg,'#coach'):
            try: pg.locator('#cskip').click(timeout=400);acted=True
            except: pass
        if vis(pg,'#cine'):
            bs=pg.locator('#cine button')
            if bs.count():
                try: bs.nth(rnd.randrange(bs.count())).click(timeout=600);acted=True
                except: pass
        if vis(pg,'#modal'):
            bs=pg.locator('#mb button')
            if bs.count():
                try: bs.nth(rnd.randrange(bs.count())).click(timeout=600);acted=True
                except: pass
            else:
                pg.evaluate("$('modal').style.display='none'");acted=True
        if vis(pg,'#shop'):
            bs=pg.locator('#shopIn button:not([disabled])')
            if bs.count() and rnd.random()<.6:
                try: bs.nth(rnd.randrange(bs.count())).click(timeout=600);acted=True
                except: pass
            else:
                try: pg.locator('#shopX').first.click(timeout=600);acted=True
                except: pg.evaluate("$('shop').style.display='none'");acted=True
        if vis(pg,'#pick') and pg.evaluate("!!S"):  # 로그아웃 버튼을 눌렀으면 이어하기로 돌아오기
            try: pg.locator('#go').click(timeout=600);acted=True;pg.wait_for_timeout(300)
            except: pass
        if vis(pg,'#mg'):  # 미니게임: 가끔 몇 번 눌러 보고 ✕로 닫기 (안 닫으면 뒤 화면을 하나도 못 눌러요)
            if rnd.random()<.5:
                for _k in range(6):
                    bs=pg.locator('#mg button:not(#mgX):not([disabled])')
                    if not bs.count(): break
                    try: bs.nth(rnd.randrange(bs.count())).click(timeout=300)
                    except: pass
                    pg.wait_for_timeout(60)
            try: pg.locator('#mgX').click(timeout=600)
            except: pg.evaluate("mgClose()")
            acted=True
        else:  # 그 밖의 전체 화면 창(부티크·앨범 등): 하나 눌러 보고 닫기
            o=pg.evaluate("""(()=>{const e=document.elementFromPoint(innerWidth/2,innerHeight/2);let p=e;while(p&&p!==document.body){if(getComputedStyle(p).position==='fixed'&&p.offsetHeight>innerHeight*.5&&!['coach','cine','modal','shop','mg','pick','splash'].includes(p.id)){p.setAttribute('data-qaov','1');return p.id||p.className||'?'}p=p.parentElement}return ''})()""")
            if o:
                OV[o]=OV.get(o,0)+1
                bs=pg.locator('[data-qaov] button:not([disabled])')
                try: bs.nth(rnd.randrange(bs.count())).click(timeout=500)
                except: pass
                for x in range(min(bs.count(),40)):
                    try:
                        if '✕' in bs.nth(x).inner_text(timeout=200): bs.nth(x).click(timeout=400);break
                    except: pass
                pg.evaluate("document.querySelectorAll('[data-qaov]').forEach(e=>e.removeAttribute('data-qaov'))")
                acted=True
        pg.wait_for_timeout(25)
        if not acted: break
with sync_playwright() as p:
    b=p.chromium.launch()
    for lg in LANGS:
        rnd=random.Random(SEED*100+sum(map(ord,lg))%97)  # 같은 시드면 항상 같은 순서
        ctx=b.new_context(viewport={'width':390,'height':844})
        ctx.add_init_script(f"try{{localStorage.setItem('ml_lang','{lg}')}}catch(e){{}};window.alert=window.confirm=window.prompt=function(){{throw new Error('native dialog used')}}")
        pg=ctx.new_page();errs=[];cons=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:220]))
        pg.on('console',lambda m:cons.append(m.text[:200]) if m.type=='error' and 'fonts' not in m.text and 'ERR_' not in m.text and 'Failed to load resource' not in m.text else None)
        pg.route(re.compile(r'https?://.*'),lambda r:r.abort())
        pg.goto(URL);pg.wait_for_timeout(400)
        n=pg.locator('#pick .ch').count()
        pg.locator('#pick .ch').nth(rnd.randrange(n)).click();pg.locator('#go').click();pg.wait_for_timeout(300)
        settle(pg,rnd,errs,20)
        pg.evaluate("S.tut=99;S.money+=1e9;S.tok=(S.tok||0)+5000;hud()")
        clicks=0;miss=0
        for rnd_i in range(2):
            pg.evaluate("S.money+=Math.max(1e9,S.money);S.tok+=3000;hud()")
            for t in ['job','self','move','mart','decor','fam','day','rec']:
                pg.evaluate(f"TAB='{t}';render()")
                for k in range(9):
                    bs=pg.locator('#list button:not([disabled])')
                    c=bs.count()
                    if not c: break
                    i=rnd.randrange(c)
                    try:
                        txt=bs.nth(i).inner_text(timeout=300)
                        if 'reset' in (bs.nth(i).get_attribute('id') or '') : continue
                        bs.nth(i).click(timeout=700);clicks+=1
                    except Exception as e: miss+=1
                    pg.wait_for_timeout(30);settle(pg,rnd,errs)
                    if not pg.evaluate("!!S"): break
                    pg.evaluate(f"if(S){{TAB='{t}';render()}}")
                if not pg.evaluate("!!S"): break
            if not pg.evaluate("!!S"): break
            for sel in ['#help','#crB','#tokB','#boost','#dressB','#muteB','#rL','#rR','#debtB']:
                if vis(pg,sel):
                    try: pg.locator(sel).click(timeout=600);clicks+=1
                    except: pass
                    settle(pg,rnd,errs)
            for i in range(10): 
                try: pg.locator('#tap').click(force=True,timeout=300)
                except: pass
            settle(pg,rnd,errs)
        alive=pg.evaluate("!!S")
        # leftover korean in non-ko
        kor=[]
        if lg!='ko' and alive:
            for t in ['job','self','move','mart','decor','fam','day','rec']:
                pg.evaluate(f"TAB='{t}';render()")
                txt=pg.inner_text('#app')
                for m in re.findall(r'[가-힣][가-힣 ·()]*',txt):
                    m=m.strip()
                    if m and m not in ('한국어','언어') and m not in kor: kor.append(m)
        st=pg.evaluate("S?{house:S.house,fam:(S.fam||{}).st,kids:((S.fam||{}).kids||[]).length,loans:((S.fin||{}).loans||[]).length,card:!!((S.fin||{}).card),money:S.money}:null")
        out[lg]={'clicks':clicks,'missed':miss,'overlays':dict(OV),'errs':errs[:8],'cons':cons[:5],'state':st,'kor':kor[:25]}
        ctx.close()
    b.close()
print(json.dumps(out,ensure_ascii=False,indent=1))
