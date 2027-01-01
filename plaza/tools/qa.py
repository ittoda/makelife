# 휴대폰 크기(390x844)로 모든 장소를 돌고, 친구 신청·거절·받는 신청·벤치·방명록을 확인해 스크린샷을 남겨요.
# 사용: python3 plaza/tools/qa.py [출력폴더]   → 마지막 줄에 장소별 인원, 앉은 수, fps, 오류 목록
import asyncio,sys,os
from playwright.async_api import async_playwright
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));OUT=sys.argv[1] if len(sys.argv)>1 else '/tmp/plaza_qa';os.makedirs(OUT,exist_ok=True)
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2,has_touch=True)
    pg=await c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
    await pg.goto('file://'+D+'/index.html');await pg.wait_for_timeout(1000);await pg.screenshot(path=f'{OUT}/00_intro.png')
    await pg.click('#enter');await pg.wait_for_timeout(2000);await pg.screenshot(path=f'{OUT}/01_plaza.png')
    ids=await pg.evaluate("Object.keys(__plaza.SCN)")
    for i,sc in enumerate(ids):
      await pg.evaluate(f"__plaza.goScene('{sc}')");await pg.wait_for_timeout(2000);await pg.screenshot(path=f'{OUT}/s{i:02d}_{sc}.png')
    await pg.evaluate("__plaza.goScene('book')");await pg.wait_for_timeout(1200)
    await pg.evaluate("(()=>{const P=__plaza;const q=P.PPL.find(p=>p!==P.ME&&!P.FR.has(p.c.id));q.sc='book';q.x=300;q.y=430;q.tx=null;P.openCard(q);window._q=q})()");await pg.wait_for_timeout(400);await pg.screenshot(path=f'{OUT}/20_card_book.png')
    await pg.click('#cReq');await pg.wait_for_timeout(2800);await pg.screenshot(path=f'{OUT}/21_after_req.png')
    await pg.evaluate("document.querySelector('[data-close]')&&document.querySelector('[data-close]').click()")
    await pg.evaluate("(()=>{const P=__plaza;const q=P.PPL.find(p=>p!==P.ME&&!P.FR.has(p.c.id)&&p!==window._q);q.sc='book';q.x=340;q.y=440;q.tx=null;P.incoming(true)})()");await pg.wait_for_timeout(400);await pg.screenshot(path=f'{OUT}/22_incoming.png')
    await pg.evaluate("document.querySelector('#iYes')&&document.querySelector('#iYes').click()")
    await pg.evaluate("(()=>{const P=__plaza;const f=P.PPL.find(p=>P.FR.has(p.c.id));if(f){P.toggleFollow(f);}})()")
    await pg.evaluate("__plaza.goScene('plaza')");await pg.wait_for_timeout(1500)
    await pg.evaluate("""(()=>{const P=__plaza,S=P.SCN.plaza,me=P.ME;const st=S.seats[2];if(st.by){st.by.seat=null;st.by=null}me.x=st.x;me.y=st.y;me.seat=st;st.by=me;P.updActs()})()""");await pg.wait_for_timeout(1500);await pg.screenshot(path=f'{OUT}/23_bench.png')
    await pg.evaluate("(()=>{const P=__plaza;const f=P.PPL.find(p=>P.FR.has(p.c.id));if(f){P.friendGuest(f);P.visit(f)}})()");await pg.wait_for_timeout(1200)
    if await pg.query_selector('#gbi'):
      await pg.fill('#gbi','시험 글이에요');await pg.click('#gbs');await pg.wait_for_timeout(3500);await pg.screenshot(path=f'{OUT}/24_guestbook.png');await pg.click('#vBack')
    await pg.evaluate("__plaza.openMe()");await pg.wait_for_timeout(400);await pg.screenshot(path=f'{OUT}/25_me.png');await pg.evaluate("document.querySelector('[data-close]').click()")
    await pg.wait_for_timeout(25000)
    st=await pg.evaluate("(()=>{const P=__plaza;const o={};P.PPL.forEach(p=>o[p.sc]=(o[p.sc]||0)+1);return [o,P.PPL.filter(p=>p.seat).length,Math.round(P.fps)]})()")
    print('RESULT',st,'ERRORS',errs)
    await b.close()
asyncio.run(main())
