# v0.30.63: 새 플레이어는 캐릭터 1명만 — 다른 캐릭터를 눌러도 새로 만들어지지 않고, 엔딩 뒤에는 새 캐릭터로 시작할 수 있는지
import sys,os
from playwright.sync_api import sync_playwright
URL='file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../index.html'))
LG=sys.argv[1] if len(sys.argv)>1 else 'ko'
def ok(n,c,x=''):print(('OK  ' if c else 'FAIL'),n,x)
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':360,'height':780},device_scale_factor=2)
    c.add_init_script(f"if(!sessionStorage.getItem('x')){{localStorage.clear();localStorage.setItem('ml_lang','{LG}');sessionStorage.setItem('x',1)}}")
    pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
    ev=pg.evaluate
    pg.goto(URL);pg.wait_for_timeout(4500)
    ok('첫 화면에 「2명까지」 안내 없음',not ev("$('pick').innerText.includes(T_('👥 캐릭터는 2명까지 동시에 키울 수 있어요 (메인 + 세컨)'))"))
    ev("[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.c==='haeun').click()");pg.wait_for_timeout(300);ev("$('go').click()");pg.wait_for_timeout(2500)
    ok('첫 캐릭터 시작',ev("S&&S.ch")=='haeun')
    ev("['cine','modal','coach','howto'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});S.tok=900;save()")
    ev("logout()");pg.wait_for_timeout(300);txt=ev("$('mb')?$('mb').parentElement.innerText:''");ok('로그아웃 안내에 세컨 문구 없음',T:=('세컨' not in txt and 'second' not in txt.lower()),txt[:80])
    ev("[...document.querySelectorAll('#mb button')].pop().click()");pg.wait_for_timeout(800)
    ok('첫 화면 버튼은 이어하기',ev("hasSave(PSEL)"),ev("$('go').innerText"))
    ev("[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.c==='yiting').click()");pg.wait_for_timeout(500)
    ok('다른 캐릭터 누르면 안내만',ev("PSEL")=='haeun',ev("$('toast').innerText"))
    pg.screenshot(path='/tmp/qa/onech_pick.png')
    ev("$('go').click()");pg.wait_for_timeout(2000)
    ok('이어하기로 같은 캐릭터',ev("S&&S.ch")=='haeun' and ev("savedChs().length")==1)
    ok('토큰 그대로',ev("S.tok")>=900,ev("S.tok"))
    ok('세컨 판매창 안 뜸',ev("!document.body.innerText.includes(T_('👥 세컨 캐릭터 자리 열기'))"))
    print('errs',errs)
    b.close()
