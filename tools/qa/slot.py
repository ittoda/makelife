import json,sys
from playwright.sync_api import sync_playwright
import os
URL=sys.argv[1] if len(sys.argv)>1 else 'file://'+os.path.abspath(os.path.join(os.path.dirname(__file__),'../../index.html'))
SNAP="""(()=>({ch:S.ch,money:Math.round(S.money),house:S.house,round:S.round,tok:S.tok,fam:famOf().st,partner:(famOf().partner||{}).n||null,kids:famOf().kids.length,
 jobs:JSON.stringify(S.jobs),pets:JSON.stringify(S.pets||{}),pet:!!S.pet,month:S.month,hn:HOUSES[S.house].n,cur:moneyFmt(1e6),nat:natOf().city,hdr:$('date')?$('date').textContent:''}))()"""
def hide(pg):
    pg.evaluate("if(!document.getElementById('qst')){const st=document.createElement('style');st.id='qst';st.textContent='#howto,#coach,#btqInv{display:none!important}';document.head.appendChild(st)};['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});if(S)S.tut=99")
def pick(pg,ch):
    pg.evaluate("localStorage.setItem('life_qa2','1');localStorage.setItem('life_slot2_ref','1')")  # v0.30.64부터 세컨 캐릭터 기능 종료 — 두 캐릭터 전환 코드는 점검 전용 스위치(life_qa2)로만 확인
    pg.evaluate(f"[...document.querySelectorAll('#pick .ch')].find(x=>x.outerHTML.includes('\"{ch}\"')||x.dataset.ch==='{ch}').click()");pg.wait_for_timeout(300)
    pg.evaluate("$('go').click()");pg.wait_for_timeout(1200)
    # confirm modals (slot unlock / continue)
    for _ in range(4):
        if pg.evaluate("getComputedStyle($('modal')).display!=='none'"):
            txt=pg.evaluate("$('modal').innerText.slice(0,80)");print('  modal:',txt.replace('\n',' '))
            pg.evaluate("const b=[...document.querySelectorAll('#mb button')];(b.find(x=>/500|열기|Unlock|시작|확인|좋아/.test(x.textContent))||b[b.length-1]).click()");pg.wait_for_timeout(1200)
    pg.wait_for_timeout(1500);hide(pg)
def logout(pg):
    pg.evaluate("save();uiClear();PSEL=S.ch;LAUNCH_AWAY=0;showPick()");pg.wait_for_timeout(800)
with sync_playwright() as p:
    b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844});c.add_init_script("if(!sessionStorage.getItem('x')){localStorage.clear();localStorage.setItem('ml_lang','ko');sessionStorage.setItem('x',1)}")
    pg=c.new_page();errs=[];pg.on('pageerror',lambda x:errs.append((x.stack or str(x))[:600]))
    pg.goto(URL);pg.wait_for_timeout(5200)
    pick(pg,'haeun')
    pg.evaluate("S.money=123456789;S.house=3;S.tok=900;S.pet=1;S.jobs={...S.jobs,'x':1};Object.assign(famOf(),{st:2,love:100,partner:{n:'민준',job:'교사',flag:'🇰🇷',look:LOOK()},kids:[]});save();render()")
    A1=pg.evaluate(SNAP);print('A set',A1)
    print('A att before',pg.evaluate('canAtt()'));pg.evaluate("TAB='day';render();$('attB').click()");pg.wait_for_timeout(300);hide(pg);print('A att after',pg.evaluate('canAtt()'),pg.evaluate('S.att.n'))
    logout(pg)
    pick(pg,'yiting')
    B0=pg.evaluate(SNAP);print('B new',B0)
    print('B canAtt (should be False)',pg.evaluate('canAtt()'),pg.evaluate('S.att.n'))
    pg.evaluate("S.money=5555;S.house=1;Object.assign(famOf(),{st:1,love:20,partner:{n:'Wei',job:'Chef',flag:'🇹🇼'}});save();render()")
    B1=pg.evaluate(SNAP)
    logout(pg);pick(pg,'haeun');A2=pg.evaluate(SNAP);print('A back',A2)
    logout(pg);pick(pg,'yiting');B2=pg.evaluate(SNAP);print('B back',B2)
    pg.reload();pg.wait_for_timeout(5500);hide(pg)
    R=pg.evaluate("S?S.ch:null");print('after reload current',R, pg.evaluate(SNAP) if R else '')
    def cmp(x,y,keys):return {k:(x[k],y[k]) for k in keys if x[k]!=y[k]}
    keys=['ch','house','fam','partner','kids','pet','hn','nat','cur']
    print('A diff',cmp(A1,A2,keys+['money']),' (money may grow)')
    print('B diff',cmp(B1,B2,keys))
    print('tok A1',A1['tok'],'B0',B0['tok'],'A2',A2['tok'],'B2',B2['tok'])
    print('errs',errs)
    b.close()
