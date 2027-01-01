# MAKE LIFE(/home/claude/makelife/index.html 또는 인자 경로)에서 시제품용 그림을 뽑아요.
#  - assets/wear/<캐릭터id>.json : 옷(전체 그림)·신발·액세서리(겹쳐 그리는 그림) 앞/옆
#  - assets/rooms/h<집>_<방>.webp + assets/rooms.json : 집 단계별 모든 방(가족·아이·반려동물 포함)
import asyncio,json,base64,io,os,sys
from PIL import Image
from playwright.async_api import async_playwright
ML=sys.argv[1] if len(sys.argv)>1 else '/home/claude/makelife/index.html'
OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets')
ITEMS=[('f_tux','fit'),('f_gown','fit'),('f_hanbok','fit'),('f_fur','fit'),('f_track','fit'),('f_seq','fit'),
 ('a_s_ox','feet'),('a_s_heel','feet'),('a_s_rain','feet'),('a_s_loaf','feet'),
 ('a_top','head'),('a_beret','head'),('a_sun','eyes'),('a_heart','eyes'),('a_pearl','neck'),('a_chain','neck'),('a_bag','hand'),('a_watch','wrist'),('a_r_gold','ring'),('a_r_dia','ring')]
def webp(u,q=86):
  im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA').resize((180,202),Image.LANCZOS)
  if im.getbbox() is None: return ''
  b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
JS="""async(items)=>{const defs=document.querySelector('svg defs')?document.querySelector('svg defs').outerHTML:'';
 const draw=async(c,front)=>{const svg=`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 80 90' width='240' height='270'>${defs}${person({...c,front:front?1:0},40,26)}</svg>`;const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();const cv=document.createElement('canvas');cv.width=240;cv.height=270;cv.getContext('2d').drawImage(img,0,0);return cv};
 const diff=(a,b)=>{const A=a.getContext('2d').getImageData(0,0,240,270),B=b.getContext('2d').getImageData(0,0,240,270),o=new ImageData(240,270);let n=0;for(let i=0;i<A.data.length;i+=4){const d=Math.abs(A.data[i]-B.data[i])+Math.abs(A.data[i+1]-B.data[i+1])+Math.abs(A.data[i+2]-B.data[i+2])+Math.abs(A.data[i+3]-B.data[i+3]);if(d>40&&B.data[i+3]>20){o.data[i]=B.data[i];o.data[i+1]=B.data[i+1];o.data[i+2]=B.data[i+2];o.data[i+3]=B.data[i+3];n++}}const c=document.createElement('canvas');c.width=240;c.height=270;c.getContext('2d').putImageData(o,0,0);return n?c.toDataURL('image/png'):''};
 const out={};for(const c0 of CH){const c={...c0,eq:null};const r={f:!!c0.f};for(const front of [1,0]){const base=await draw(c,front);for(const [id,slot] of items){const e={};e[slot]=id;const it=await draw({...c,eq:e},front);(r[id]=r[id]||{})[front?'fr':'sd']=slot==='fit'?it.toDataURL('image/png'):diff(base,it)}}out[c0.id]=r}return out}"""
async def main():
  os.makedirs(OUT+'/wear',exist_ok=True);os.makedirs(OUT+'/rooms',exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch()
    c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);await c.add_init_script("localStorage.setItem('ml_lang','ko')")
    pg=await c.new_page();await pg.goto('file://'+ML);await pg.wait_for_timeout(4500)
    data=await pg.evaluate(JS,ITEMS) if not os.environ.get('ROOMS_ONLY') else {}
    gender={}
    for cid,r in data.items():
      gender[cid]=r.pop('f')
      o={k:{v:webp(u) for v,u in d.items() if u} for k,d in r.items()}
      json.dump(o,open(f'{OUT}/wear/{cid}.json','w'))
    if data: json.dump(gender,open(f'{OUT}/gender.json','w'))
    print('wear',len(data),sum(os.path.getsize(f'{OUT}/wear/'+f) for f in os.listdir(OUT+'/wear'))//1024,'KB')
    await c.close()
    # 집 전체 방
    CASES=[('haeun',1,4),('seoyun',2,3),('narae',3,2),('minjae',4,1),('faris',5,3)]
    meta=[]
    for hi,(ch,rnd,h) in enumerate(CASES):
      c=await b.new_context(viewport={'width':390,'height':844},device_scale_factor=2);await c.add_init_script("localStorage.setItem('ml_lang','ko')")
      pg=await c.new_page();await pg.goto('file://'+ML);await pg.wait_for_timeout(4500)
      await pg.evaluate(f"(()=>{{const x=[...document.querySelectorAll('#pick .ch')].find(x=>x.dataset.ch==='{ch}');if(x)x.click()}})()")
      await pg.locator('#go').click();await pg.wait_for_timeout(2500)
      await pg.evaluate("const st=document.createElement('style');st.textContent='#howto,#coach,#btqInv,#toast{display:none!important}';document.head.appendChild(st);['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});S.tut=99")
      await pg.evaluate(f"""(()=>{{S.round={rnd};S.house={h};S.money=1e12;applyNation();
        const P=LOOK();const k1=LOOK(),k2=LOOK();k1.acc=1;k2.acc=3;
        S.fam={{st:2,love:100,partner:{{n:'짝꿍',look:P}},kids:[{{n:'하나',born:S.month-9*12,pa:ageF()-9,look:k1,st:kidStage(9)}},{{n:'두리',born:S.month-5*12,pa:ageF()-5,look:k2,st:kidStage(5)}}],dateT:0}};
        S.pets={{dog:1}};S.pet='cat';S.decor=S.decor||{{}};for(let i=0;i<12;i++)S.decor[i]=1;
        drawRoom();hud();save();render()}})()""")
      await pg.wait_for_timeout(1500)
      await pg.add_style_tag(content='#walker{display:none!important} #scene > :not(svg){visibility:hidden!important}')
      n=await pg.evaluate("roomsOf(S.house).length")
      names=[]
      for j in range(n):
        await pg.evaluate(f"camGo({j},0)")
        await pg.wait_for_timeout(1400)
        nm=await pg.evaluate("$('rName').textContent.replace(/\\s*\\(\\d+\\/\\d+\\)$/,'')")
        el=await pg.query_selector('#scene');png=await el.screenshot(type='png')
        im=Image.open(io.BytesIO(png)).convert('RGB');im.save(f'{OUT}/rooms/h{hi}_{len(names)}.webp','WEBP',quality=80)
        if j>0 and nm.endswith('내 방'):
          os.remove(f'{OUT}/rooms/h{hi}_{len(names)}.webp');continue
        names.append(nm)
      meta.append({'n':['아파트 전세','수영장 딸린 빌라','파리 오스만 저택','한강 펜트하우스','맨해튼 금고 펜트하우스'][hi],'rooms':names})
      print(hi,n,names);await c.close()
    json.dump(meta,open(f'{OUT}/rooms.json','w'),ensure_ascii=False)
    await b.close()
asyncio.run(main())
