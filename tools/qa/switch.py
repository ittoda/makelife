from playwright.sync_api import sync_playwright
import re,os,http.server,threading,functools,json,sys
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
_sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT))
threading.Thread(target=_sv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{_sv.server_port}/index.html'
def ctx(b,lg='ko',w=390,h=844,hour=None,scale=1,qa2=False):
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=scale)
    init=f"if(!localStorage.getItem('ml_lang'))localStorage.setItem('ml_lang','{lg}');"
    if qa2: init+="localStorage.setItem('life_qa2','1');localStorage.setItem('life_slot2_ref','1');"
    if hour is not None: init+=f"Date.prototype.getHours=function(){{return {hour}}};"
    c.add_init_script(init)
    pg=c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append((e.stack or str(e))[:400]))
    pg.route(re.compile(r'https://.*'),lambda r:r.abort())
    pg.goto(URL);pg.wait_for_timeout(4500);pg.wait_for_selector('#pick .ch');return pg
def hide(pg):
    pg.evaluate("if(!document.getElementById('qst')){const st=document.createElement('style');st.id='qst';st.textContent='#howto,#coach,#btqInv,#toast{display:none!important}';document.head.appendChild(st)};['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});if(S)S.tut=99")
def closemodal(pg):
    for _ in range(5):
        if pg.evaluate("getComputedStyle($('modal')).display!=='none'"):
            pg.evaluate("const b=[...document.querySelectorAll('#mb button')];(b.find(x=>x.className==='p')||b[b.length-1]).click()");pg.wait_for_timeout(500)
def pick(pg,ch):
    pg.evaluate(f"(()=>{{const x=[...document.querySelectorAll('#pick [data-c]')].find(x=>x.dataset.c==='{ch}');x&&x.click()}})()")
    pg.wait_for_timeout(200);pg.evaluate("$('go').click()");pg.wait_for_timeout(700);closemodal(pg);hide(pg)
# v0.30.85: 보관 갈아타기(💎300) — 제목이 지금 캐릭터 이름인지, 예전 세컨 보상 💎500이 잘못 들어오지 않는지, 보관한 인생으로 무료 복귀
def snap(pg): return pg.evaluate("({ch:S.ch,tok:S.tok,round:S.round,house:S.house,fam:famOf().st,slots:Object.keys(getSlots()).join()})")
def topick(pg): pg.evaluate("save();uiClear();PSEL=S.ch;LAUNCH_AWAY=0;showPick()");pg.wait_for_timeout(500)
def clickch(pg,ch): pg.evaluate(f"[...document.querySelectorAll('#pick [data-c]')].find(x=>x.dataset.c==='{ch}').click()");pg.wait_for_timeout(500)
def mt(pg): return pg.evaluate("getComputedStyle($('modal')).display!=='none'?$('modal').innerText:''")
def yes(pg): pg.evaluate("const b=[...document.querySelectorAll('#mb button')];b[b.length-1].click()");pg.wait_for_timeout(900);closemodal(pg);hide(pg)
lg=sys.argv[1] if len(sys.argv)>1 else 'ko'
with sync_playwright() as p:
    b=p.chromium.launch();pg=ctx(b,lg,360,740);ok=True
    def chk(c,m):
        global ok
        print('OK  ' if c else 'FAIL',m);ok=ok and c
    pick(pg,'jakub');pg.evaluate("S.tok=1000;S.round=2;S.house=5;applyNation();save()");A=snap(pg)
    topick(pg);clickch(pg,'ava');chk(pg.evaluate("S.name||chOf().n") in mt(pg),'제목에 지금 캐릭터 이름 '+mt(pg)[:40]);yes(pg)
    chk(pg.evaluate("S.ch")=='ava','새 캐릭터로 시작');pg.wait_for_timeout(4500);t1=pg.evaluate("S.tok");chk(t1<=1000-300+20,f'💎300 차감·💎500 보상 없음 {t1}')
    topick(pg);chk(pg.evaluate("PSEL")=='ava','첫 화면 선택이 지금 캐릭터');clickch(pg,'nikos');chk('Ava' in mt(pg) or pg.evaluate("S.name") in mt(pg),'두 번째 갈아타기 제목 '+mt(pg)[:40]);pg.evaluate("$('modal').style.display='none'")
    clickch(pg,'jakub');pg.evaluate("$('go').click()");pg.wait_for_timeout(1200);closemodal(pg);hide(pg);B=snap(pg)
    chk(B['ch']=='jakub' and B['round']==2 and B['house']==5,'보관한 인생으로 무료 복귀 '+str(B));chk(B['tok']>=t1,'복귀에 토큰 안 씀')
    pg.reload();pg.wait_for_timeout(5000);chk(pg.evaluate("Object.keys(getSlots()).length+(S?1:0)")==2,'새로고침 뒤 두 기록 유지')
    print('errs',pg.errs);print('PASS' if ok and not pg.errs else 'FAIL')
