# v0.30.64: 세컨 캐릭터 기능 종료 — 두 캐릭터가 있던(세컨 자리를 연) 플레이어에게 💎500을 한 번만 돌려드리는지, 두 기록이 그대로 이어지는지
import sys,os
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../index.html'))
LG=sys.argv[1] if len(sys.argv)>1 else 'ko'
def ok(n,c,x=''):print(('OK  ' if c else 'FAIL'),n,x)
def hide(pg):pg.evaluate("['coach','howto'].forEach(i=>{const x=$(i);if(x)x.style.display='none'})")
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':780},device_scale_factor=2)
    c.add_init_script(f"if(!sessionStorage.getItem('x')&&!localStorage.getItem('qa_init')){{localStorage.clear();localStorage.setItem('ml_lang','{LG}');localStorage.setItem('qa_init','1');localStorage.setItem('ml_plz_ann','1')}}sessionStorage.setItem('x',1)")
    pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]));ev=pg.evaluate
    pg.goto(URL);pg.wait_for_timeout(4500)
    # 예전 버전에서 두 캐릭터를 만든 플레이어 흉내: 하은 저장 + 이팅 저장, life_slot2=1
    ev("localStorage.setItem('life_slot2_ref','1')")  # 만드는 동안은 보상창 막기
    ev("[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.c==='haeun').click()");pg.wait_for_timeout(300);ev("$('go').click()");pg.wait_for_timeout(2500);hide(pg)
    ev("['cine','modal'].forEach(i=>$(i).style.display='none');S.tok=300;S.money=777;save();stashCur();const c=CH.find(x=>x.id==='yiting');S=fresh(c.id,c.n);S.tok=300;S.money=555;save();localStorage.setItem('life_slot2','1');localStorage.removeItem('life_slot2_ref')")
    pg.reload();pg.wait_for_timeout(5000)
    ok('두 기록 그대로',sorted(ev("savedChs()"))==['haeun','yiting'],ev("savedChs()"))
    if ev("getComputedStyle($('pick')).display!=='none'"): ev("$('go').click()")
    for _ in range(8):
        pg.wait_for_timeout(1500);ev("(()=>{const h=$('howto');if(h&&getComputedStyle(h).display!=='none'){const x=h.querySelector('button');x&&x.click();h.style.display='none'}})()")
    print('DBG',ev("[!!S,S&&S.ch,localStorage.getItem('life_slot2'),localStorage.getItem('life_slot2_ref'),$('modal').style.display,$('cine').style.display,($('cine').innerText||'').slice(0,60),($('modal').innerText||'').slice(0,60)]"))
    t=ev("$('modal').style.display==='flex'?$('modal').innerText:''");ok('보상 안내창',('500' in t),t[:120].replace('\n',' '))
    pg.screenshot(path='/tmp/qa/refund_modal.png')
    T1=ev("S.tok");ok('💎500 지급',800<=T1<=830,T1)
    ev("[...document.querySelectorAll('#mb button')].pop().click()");pg.wait_for_timeout(300)
    ev("save()");pg.reload();pg.wait_for_timeout(5000)
    if ev("getComputedStyle($('pick')).display!=='none'"): ev("$('go').click()")
    pg.wait_for_timeout(5500)
    t=ev("$('modal').style.display==='flex'?$('modal').innerText:''");ok('두 번 주지 않음',ev("S.tok")<T1+100 and '500' not in t,ev("S.tok"))
    ev("['cine','modal'].forEach(i=>$(i).style.display='none');logout()");pg.wait_for_timeout(300);ev("[...document.querySelectorAll('#mb button')].pop().click()");pg.wait_for_timeout(800)
    other='haeun' if ev("PSEL")=='yiting' else 'yiting'
    ev(f"[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.c==='{other}').click()");pg.wait_for_timeout(300);ev("$('go').click()");pg.wait_for_timeout(2500)
    ok('다른 기록도 이어하기',ev("S.ch")==other and ev("S.tok")<T1+100,[ev("S.ch"),ev("S.money"),ev("S.tok")])
    ev("['cine','modal'].forEach(i=>$(i).style.display='none');logout()");pg.wait_for_timeout(300);ev("[...document.querySelectorAll('#mb button')].pop().click()");pg.wait_for_timeout(800)
    ev("[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.c==='dohyun').click()");pg.wait_for_timeout(300)
    ok('세 번째 새 캐릭터는 못 만듦',ev("PSEL")!='dohyun' and len(ev("savedChs()"))==2)
    print('errs',errs);b.close()
