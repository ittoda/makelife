# 캐릭터 전환 심화 점검: 창이 열린 채 전환 · 한쪽만 처음부터 다시 · 오프라인 수입 상한 · 다음 인생에서 유지되는 것
import sys,os
sys.argv=[sys.argv[0]]
from playwright.sync_api import sync_playwright
import importlib.util,re,http.server,threading,functools
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=ROOT));threading.Thread(target=sv.serve_forever,daemon=True).start()
URL=f'http://127.0.0.1:{sv.server_port}/index.html'
bad=[]
def ok(n,c,x=''):
    print('OK ' if c else '!! ',n,x)
    if not c: bad.append(n)
def hide(pg): pg.evaluate("if(!document.getElementById('qst')){const st=document.createElement('style');st.id='qst';st.textContent='#howto,#coach,#btqInv,#toast{display:none!important}';document.head.appendChild(st)};['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});if(S)S.tut=99;fireEvent=()=>{}")
def pick(pg,ch):
    pg.evaluate("localStorage.setItem('life_qa2','1');localStorage.setItem('life_slot2_ref','1')")  # v0.30.64부터 세컨 캐릭터 기능 종료 — 두 캐릭터 전환 코드는 점검 전용 스위치(life_qa2)로만 확인
    pg.evaluate(f"[...document.querySelectorAll('#pick .ch')].find(x=>x.outerHTML.includes('\"{ch}\"')||x.dataset.ch==='{ch}'||x.dataset.c==='{ch}').click()");pg.wait_for_timeout(200);pg.evaluate("$('go').click()");pg.wait_for_timeout(700)
    for _ in range(4):
        if pg.evaluate("getComputedStyle($('modal')).display!=='none'"):
            pg.evaluate("const b=[...document.querySelectorAll('#mb button')];(b.find(x=>x.className==='p')||b[b.length-1]).click()");pg.wait_for_timeout(600)
    hide(pg)
def out(pg): pg.evaluate("save();uiClear();PSEL=S.ch;LAUNCH_AWAY=0;showPick()");pg.wait_for_timeout(400)
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844});c.add_init_script("if(!localStorage.getItem('ml_lang'))localStorage.setItem('ml_lang','ko')")
    pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)[:300]));pg.route(re.compile(r'https://.*'),lambda r:r.abort())
    ev=pg.evaluate
    pg.goto(URL);pg.wait_for_timeout(4800);pick(pg,'haeun');ev("S.tok=2000;S.money=5e8;S.house=4;applyNation();S.pets={dog:1};drawRoom();render();save()")
    out(pg);pick(pg,'yiting');ev("S.money=7777;S.house=2;applyNation();drawRoom();render();save()")
    # 창이 열린 채 전환
    who=['haeun','yiting']
    for i,(n,js) in enumerate([('미니게임',"mgOpen(Object.keys(MGL)[0])"),('미니게임2',"mgOpen(Object.keys(MGL).find(k=>!mgLock(k)))"),('상점','shopOpen()'),('금융','finOpen()'),('부티크',"btqOpen('fit')"),('외출',"outing(outPick())"),('확인창',"modal('t','p',[['x',()=>{S.money=0}]])")]):
        try: ev(js)
        except Exception as e: print('  열기 실패',n,str(e)[:100])
        pg.wait_for_timeout(500);out(pg);t=who[i%2];pick(pg,t);pg.wait_for_timeout(400)
        r=ev("({ch:S.ch,h:S.house,m:S.money,ov:['shop','mg','modal','cine'].filter(i=>$(i)&&getComputedStyle($(i)).display!=='none'),busy:WK.busy,top:(e=>{while(e&&e!==document.body){if(getComputedStyle(e).position==='fixed'&&e.offsetHeight>400)return e.id||e.className;e=e.parentElement}return ''})(document.elementFromPoint(195,420))})")
        ok(n+' 열린 채 전환',r['ch']==t and r['h']==(4 if t=='haeun' else 2) and not r['ov'] and not r['top'] and (r['m']>=5e8 if t=='haeun' else r['m']<1e8),r)
    # 한쪽만 처음부터 다시
    cur=ev('S.ch')
    if cur!='yiting': out(pg);pick(pg,'yiting')
    tok=ev('S.tok');ev("TAB='rec';render();$('reset').click()");pg.wait_for_timeout(200);ev("$('mb').lastChild.click()");pg.wait_for_timeout(900)
    ok('다시 시작 후 다른 캐릭터 남음',ev("JSON.stringify(Object.keys(getSlots()))")=='["haeun"]',ev("JSON.stringify(Object.keys(getSlots()))"))
    pick(pg,'haeun');ok('다른 캐릭터 그대로',ev("S.ch+S.house+Object.keys(S.pets)")=='haeun4dog' and ev('S.tok')>=tok,ev('[S.money,S.tok]'))
    out(pg);pick(pg,'yiting');ok('다시 시작한 캐릭터는 처음부터',ev('S.house')==0,ev("[S.house,S.money]"));ok('새 캐릭터에 업데이트 안내 안 뜸',ev("S.news")=='v26')
    out(pg);pick(pg,'haeun')
    # 오프라인 수입 상한
    ev("S.mgr=3;S.jobs={sig:30};save()")
    for up,h in ((0,0),(1,4),(2,8),(3,12)):
        r=ev(f"(()=>{{S.mgrUp={up};$('modal').style.display='none';const m=S.money;offline(3600*30);const shown=$('modal').style.display==='flex'?$('mp').textContent:'';const b=[...$('mb').children].find(x=>x.textContent===T_('받기'));if(b)b.click();$('modal').style.display='none';return [S.money-m,mgrVal()*3600*{h}*.1,shown.slice(0,60)]}})()")
        ok(f'오프라인 {h}시간 상한',abs(r[0]-r[1])<=max(5,r[1]*.01),r)
    # 다음 인생: 토큰으로 산 것·반려동물 유지
    ev("S.house=HOUSES.length-1;S.money=1e18;S.btq={own:{t1:1},eq:{}};S.boost=600;S.mgrUp=2;prestige();$('mb').lastChild.click()");pg.wait_for_timeout(300)
    r=ev("[S.round,S.house,Object.keys(S.pets||{}).join(),S.mgrUp,S.boost>500,!!(S.btq&&S.btq.own.t1),S.news]");ok('다음 인생 유지',r==[2,0,'dog',2,True,True,'v26'],r)
    print('bad',bad,'errs',errs);b.close()
