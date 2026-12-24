# 메인↔세컨 12번 왕복: 서로 다른 나라·인생 단계
from playwright.sync_api import sync_playwright
import re,json,sys
import os
# 실제 앱처럼 http로 열어요 (file:// 는 크롬이 새로고침 직후 저장소를 비어 보이게 할 때가 있어 오탐이 나요)
import http.server,threading,functools
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
_sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'))))
threading.Thread(target=_sv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{_sv.server_port}/index.html'
def start(b,lg,ch,scale=1,hour=None):
    c=b.new_context(viewport={'width':390,'height':844},device_scale_factor=scale)
    init=f"if(!localStorage.getItem('ml_lang'))localStorage.setItem('ml_lang','{lg}')"
    if hour is not None: init+=f";Date.prototype.getHours=function(){{return {hour}}}"
    c.add_init_script(init)
    pg=c.new_page();pg.errs=[];pg.on('pageerror',lambda e:pg.errs.append((e.stack or str(e))[:400]))
    pg.route(re.compile(r'https://.*'),lambda r:r.abort())
    pg.goto(URL);pg.wait_for_timeout(4800);pg.wait_for_selector('#pick .ch');pick(pg,ch);return pg
def hide(pg):
    pg.evaluate("if(!document.getElementById('qst')){const st=document.createElement('style');st.id='qst';st.textContent='#howto,#coach,#btqInv,#toast{display:none!important}';document.head.appendChild(st)};['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});if(S)S.tut=99")
def pick(pg,ch):
    pg.evaluate("localStorage.setItem('life_qa2','1');localStorage.setItem('life_slot2_ref','1')")  # v0.30.64부터 세컨 캐릭터 기능 종료 — 두 캐릭터 전환 코드는 점검 전용 스위치(life_qa2)로만 확인
    i=pg.evaluate(f"CH.findIndex(c=>c.id==='{ch}')")
    n=pg.evaluate(f"(()=>{{const e=[...document.querySelectorAll('#pick .ch')];const x=e.find(x=>x.outerHTML.includes('\"{ch}\"')||x.dataset.ch==='{ch}'||x.dataset.c==='{ch}');if(x){{x.click();return 1}}return 0}})()")
    pg.wait_for_timeout(200);pg.evaluate("$('go').click()");pg.wait_for_timeout(700)
    for _ in range(4):
        if pg.evaluate("getComputedStyle($('modal')).display!=='none'"):
            pg.evaluate("const b=[...document.querySelectorAll('#mb button')];(b.find(x=>x.className==='p')||b[b.length-1]).click()");pg.wait_for_timeout(700)
    hide(pg)
    for _ in range(20):  # 느린 기기: 들어갈 때까지 기다리기
        if pg.evaluate('!!S'): break
        pg.wait_for_timeout(300)
    hide(pg);g=pg.evaluate("S&&S.ch")
    if g!=ch: print('!! pick wanted',ch,'got',g)
SN="""(()=>({ch:S.ch,round:S.round,house:S.house,hn:HOUSES[S.house].n,tag:$('htag').textContent,fam:famOf().st,partner:(famOf().partner||{}).n||null,kids:famOf().kids.map(k=>k.n).join(),jobs:JSON.stringify(S.jobs),pets:JSON.stringify(S.pets||{}),vehs:JSON.stringify(S.vehs||{}),btq:JSON.stringify(S.btq||{}),ach:Object.keys(S.ach).sort().join(),city:natOf().city,loans:finOf().loans.length,cr:Math.round(finOf().cr),card:!!finOf().card,hdr:$('date').textContent,tap:$('tapT').textContent,view:HOUSES[S.house].view,age:ageOf(),bgm:BGM.on}))()"""
def out(pg): pg.evaluate("save();uiClear();PSEL=S.ch;LAUNCH_AWAY=0;showPick()");pg.wait_for_timeout(400)
with sync_playwright() as p:
    b=p.chromium.launch();pg=start(b,'es','gabriel')
    pg.evaluate("fireEvent=()=>{};S.round=3;S.house=9;S.tok=3000;applyNation();S.money=7e13;S.btq={own:{f_gold:1,t1:1},eq:{fit:'f_gold'}};S.pets={dog:1};S.vehs={suv:1};finOf().cr=810;Object.assign(famOf(),{st:2,love:100,partner:{n:'Ana',job:'x',flag:'🇧🇷',look:LOOK()},kids:[{n:'Rui',born:S.month-120,pa:ageF()-10,look:LOOK()}]});drawRoom();render();hud();save()")
    pg.wait_for_timeout(1300);A=pg.evaluate(SN);print('A',A)
    pg.evaluate("TAB='day';render();const a=$('attB');a&&a.click()");pg.wait_for_timeout(300);hide(pg);print('att A',pg.evaluate("canAtt()"))
    out(pg);pick(pg,'ayse')
    pg.evaluate("S.round=2;S.house=6;applyNation();S.money=4e9;S.jobs={sig:12,cafe:3};finOf().loans=[{t:'credit',p:1e8,r:.1,m:20,pay:5e6}];drawRoom();render();hud();save()");pg.wait_for_timeout(1300);B=pg.evaluate(SN);print('B',B,'attB',pg.evaluate("canAtt()"))
    bad=0
    for i in range(12):
        ch,ref=(('gabriel',A) if i%2==0 else ('ayse',B));out(pg);t0=pg.evaluate("walletTok()");pick(pg,ch);pg.wait_for_timeout(500);x=pg.evaluate(SN)
        if i==11: pg.reload();pg.wait_for_timeout(5300);pick(pg,ch);pg.wait_for_timeout(1500);x=pg.evaluate(SN)  # 새로고침 뒤 첫 화면에서 이어하기
        d={k:(ref[k],x[k]) for k in ref if ref[k]!=x[k] and k not in('ach','bgm')}
        miss=set(ref['ach'].split(','))-set(x['ach'].split(','))
        if d or miss: bad+=1;print(i,ch,d,miss)
        print(i,ch,'tok',t0,pg.evaluate("S.tok"),'ach',len(x['ach'].split(',')),'bgm',x['bgm'])
    for k in range(8):
        pg.reload();pg.wait_for_timeout(900+k*600);r=pg.evaluate("[S&&S.ch,S&&S.round,S&&S.house,S&&S.tok,Object.keys(getSlots())]")
        if r[:3]!=['ayse',2,6] or 'gabriel' not in r[4]: bad+=1;print('새로고침 유실',k,r)
    print('bad',bad,pg.errs);b.close()
