# 가게 직원 그림(MAKE LIFE 캐릭터 얼굴 + 유니폼·앞치마·모자)을 만들어 data.json의 staff에 넣어요.
import asyncio,json,base64,io,os,sys
from PIL import Image
from playwright.async_api import async_playwright
ML=sys.argv[1] if len(sys.argv)>1 else '/home/claude/makelife/index.html'
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# id, 얼굴 빌릴 캐릭터, 셔츠색, 앞치마색(없으면 ''), 모자(toque/band/cap/''), 모자색
STAFF=[('barista','siwoo','#3b2a20','#e9dcc3','cap','#3b2a20'),('barista2','linh','#5b7fa6','#ffffff','',''),('chef','taejun','#ffffff','#ffffff','toque','#ffffff'),
 ('chef2','budi','#c8102e','#ffffff','toque','#ffffff'),('baker','emma','#8b5e34','#fff4e0','toque','#fff4e0'),('clerk','haeon','#1f6f4a','#2a8a5e','cap','#1f6f4a'),
 ('vendor','haeun','#d94b3b','#ffffff','band','#ffffff'),('vendor2','dohyun','#e09f3e','#ffffff','band','#d94b3b'),('florist','lucia','#c75b7a','#6b8f71','',''),
 ('bookseller','raymond','#2f4a3a','#8a6a4a','',''),('optician','yiting','#ffffff','','',''),('boutique','valentina','#b0476a','','',''),('shoes','liam','#3d5a80','','cap','#3d5a80'),
 ('toys','maria','#e09f3e','#ffd166','band','#ff5d8f'),('fc1','gabriel','#b3261e','#ffffff','toque','#ffffff'),('fc2','somchai','#e07b00','#ffffff','cap','#e07b00'),('fc3','ayse','#d94b3b','#ffffff','band','#ffffff'),('fc4','arman','#5bb8e0','#ffffff','cap','#5bb8e0'),('guard','taejun','#1f3a6b','#b23a2e','gat','#1b1b1b'),('guard2','minjae','#1f3a6b','#b23a2e','gat','#1b1b1b'),('hanbokst','narae','#f7e3a1','#c0392b','band','#c0392b')]
JS=r"""async(L)=>{const defs=document.querySelector('svg defs')?document.querySelector('svg defs').outerHTML:'';const X=40,Y=26,out={};
 for(const [id,base,c1,ap,hat,hc] of L){const c0=CH.find(c=>c.id===base);let body=person({...c0,c1,eq:null,front:1},X,Y);
  let extra='';if(ap){extra+=`<path d="M${X-12} ${Y+22} H${X+12} L${X+13} ${Y+48} H${X-13}Z" fill="${ap}" stroke="rgba(0,0,0,.12)" stroke-width=".6"/><rect x="${X-5}" y="${Y+28}" width="10" height="7" rx="1.5" fill="rgba(0,0,0,.07)"/><path d="M${X-12} ${Y+22} L${X-7} ${Y+13} M${X+12} ${Y+22} L${X+7} ${Y+13}" stroke="${ap}" stroke-width="2"/>`}
  let hatS='';if(hat==='toque')hatS=`<rect x="${X-10}" y="${Y-17}" width="20" height="8" rx="2" fill="${hc}" stroke="rgba(0,0,0,.1)" stroke-width=".6"/><ellipse cx="${X-6}" cy="${Y-21}" rx="7" ry="6" fill="${hc}"/><ellipse cx="${X+6}" cy="${Y-21}" rx="7" ry="6" fill="${hc}"/><ellipse cx="${X}" cy="${Y-24}" rx="7" ry="6.5" fill="${hc}"/>`;
  if(hat==='band')hatS=`<path d="M${X-15} ${Y-5} Q${X} ${Y-11} ${X+15} ${Y-5} L${X+15} ${Y-1} Q${X} ${Y-7} ${X-15} ${Y-1}Z" fill="${hc}"/>`;
  if(hat==='gat')hatS=`<ellipse cx="${X}" cy="${Y-6}" rx="24" ry="4.5" fill="rgba(20,20,20,.88)"/><rect x="${X-8}" y="${Y-22}" width="16" height="16" rx="4" fill="rgba(20,20,20,.92)"/>`;
  if(hat==='cap')hatS=`<path d="M${X-14} ${Y-4} Q${X-14} ${Y-17} ${X} ${Y-17} Q${X+14} ${Y-17} ${X+14} ${Y-4}Z" fill="${hc}"/><path d="M${X-14} ${Y-4} H${X+19} Q${X+17} ${Y-1} ${X+10} ${Y-1} H${X-14}Z" fill="${hc}" opacity=".85"/>`;
  // 앞치마는 팔 뒤, 모자는 맨 위
  const k=body.indexOf('<g class="armL">');if(k>0)body=body.slice(0,k)+extra+body.slice(k);else body+=extra;body=body.replace(/<\/g>$/,hatS+'</g>');
  const svg=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 90' width='240' height='270'>${defs}${body}</svg>`;const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();const cv=document.createElement('canvas');cv.width=240;cv.height=270;cv.getContext('2d').drawImage(img,0,0);out[id]=cv.toDataURL('image/png')}
 return out}"""
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch();c=await b.new_context(viewport={'width':390,'height':844});await c.add_init_script("localStorage.setItem('ml_lang','ko')")
    pg=await c.new_page();await pg.goto('file://'+ML);await pg.wait_for_timeout(4500)
    r=await pg.evaluate(JS,STAFF)
    out={}
    for k,u in r.items():
      im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA').resize((180,202),Image.LANCZOS);bb=io.BytesIO();im.save(bb,'WEBP',quality=86);out[k]='data:image/webp;base64,'+base64.b64encode(bb.getvalue()).decode()
      im.save(f'/tmp/plaza/staff_{k}.png')
    d=json.load(open(f'{D}/data.json'));d['staff']=out;json.dump(d,open(f'{D}/data.json','w'),ensure_ascii=False)
    print(len(out),sum(len(v) for v in out.values())//1024,'KB')
    await b.close()
asyncio.run(main())
