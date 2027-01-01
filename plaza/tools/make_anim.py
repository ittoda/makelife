# MAKE LIFE 캐릭터로 움직임 그림을 만들어요(걷기·앉기·마시기).
#  assets/anim/<id>.json : 기본 옷 움직임 프레임  {fw1,fw3,sw0,sw2,sit,dr,sdr}
#  assets/wear/<id>.json : 옷(fit)은 전체 프레임 9장, 신발은 다리 프레임별, 나머지 장신구는 fr/sd
import asyncio,json,base64,io,os,sys
from PIL import Image
from playwright.async_api import async_playwright
ML=sys.argv[1] if len(sys.argv)>1 else '/home/claude/makelife/index.html'
OUT=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'assets')
FITS=['f_tux','f_gown','f_hanbok','f_fur','f_track','f_seq','f_santa','f_gold','f_velvet']
SHOES=['a_s_ox','a_s_heel','a_s_rain','a_s_loaf','a_s_clog']
OTHER=[('a_top','head'),('a_beret','head'),('a_sun','eyes'),('a_heart','eyes'),('a_round','eyes'),('a_horn','eyes'),('a_cat','eyes'),('a_avi','eyes'),('a_star','eyes'),('a_goldr','eyes'),('a_mono','eyes'),
 ('a_pearl','neck'),('a_chain','neck'),('a_bag','hand'),('a_watch','wrist'),('a_r_gold','ring'),('a_r_dia','ring'),
 ('a_crown','head'),('a_tiara','head'),('a_shat','head'),('a_cap','head'),('a_fedora','head'),('a_cowboy','head'),('a_ushanka','head'),('a_flower','head'),('a_kanzashi','head'),('a_wianek','head'),
 ('a_dia','neck'),('a_ear','ear'),('a_w_gold1','wrist'),('a_w_smart','wrist'),('a_w_tank','wrist'),('a_w_tick','wrist'),
 ('a_b_bissa','hand'),('a_b_guzil','hand'),('a_b_tong','hand'),('a_b_ssuk','hand'),('a_r_ruby','ring')]
POSES=['fr','sd','fw1','fw3','sw0','sw2','sit','dr','sdr']
LEGP=['fr','sd','fw1','fw3','sw0','sw2','sit']
def webp(u,q=82):
  im=Image.open(io.BytesIO(base64.b64decode(u.split(',')[1]))).convert('RGBA').resize((180,202),Image.LANCZOS)
  if im.getbbox() is None: return ''
  b=io.BytesIO();im.save(b,'WEBP',quality=q,method=5);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
JS=r"""async([cid,FITS,SHOES,OTHER,POSES,LEGP])=>{const defs=document.querySelector('svg defs')?document.querySelector('svg defs').outerHTML:'';const X=40,Y=26;
 const c0=CH.find(c=>c.id===cid);const NS='http://www.w3.org/2000/svg';
 const pose=(svgStr,p)=>{const doc=new DOMParser().parseFromString(`<svg xmlns='${NS}'>${svgStr}</svg>`,'image/svg+xml');const root=doc.documentElement.firstElementChild;if(!root)return svgStr;
  const legs=root.querySelector('.legs'),lg=root.querySelectorAll('.lg'),aL=root.querySelector('.armL'),aR=root.querySelector('.armR');
  const tr=(el,t)=>{if(!el)return;const o=el.getAttribute('transform')||'';el.setAttribute('transform',t+' '+o)};
  const rot=(el,a,cx,cy)=>tr(el,`rotate(${a} ${cx} ${cy})`);
  if(p==='fw1'||p==='fw3'){const L=lg[p==='fw1'?0:1];tr(L,`translate(0 ${Y+42}) scale(1 .8) translate(0 ${-(Y+42)})`);rot(aL,p==='fw1'?-9:9,X-17,Y+17);rot(aR,p==='fw1'?-9:9,X+17,Y+17)}
  if(p==='sw0'||p==='sw2'){const s=p==='sw0'?1:-1;tr(lg[0],'translate(3.5 0)');tr(lg[1],'translate(-3.5 0)');rot(lg[0],24*s,X-6,Y+43);rot(lg[1],-24*s,X+6,Y+43);rot(aL,-20*s,X-17,Y+17);rot(aR,20*s,X+17,Y+17)}
  if(p==='sit'||p==='sdr'){const pc=(lg[0]&&lg[0].querySelector('rect'))?lg[0].querySelector('rect').getAttribute('fill'):'#333';
   [...root.children].forEach(ch=>{if(ch!==legs&&ch.tagName!=='defs'&&ch.tagName!=='clipPath')tr(ch,'translate(0 7)')});
   tr(legs,`translate(0 ${Y+57}) scale(1 .5) translate(0 ${-(Y+57)})`);
   const lap=doc.createElementNS(NS,'rect');lap.setAttribute('x',X-12);lap.setAttribute('y',Y+44);lap.setAttribute('width',24);lap.setAttribute('height',10);lap.setAttribute('rx',4.5);lap.setAttribute('fill',pc);lap.setAttribute('transform','translate(0 3)');
   const sh=doc.createElementNS(NS,'rect');sh.setAttribute('x',X-12);sh.setAttribute('y',Y+47);sh.setAttribute('width',24);sh.setAttribute('height',2);sh.setAttribute('fill','rgba(0,0,0,.15)');sh.setAttribute('transform','translate(0 3)');
   if(aL)root.insertBefore(lap,aL);else root.appendChild(lap);root.insertBefore(sh,lap.nextSibling)}
  if(p==='dr'||p==='sdr'){rot(aR,100,X+17,Y+17)}
  return new XMLSerializer().serializeToString(root)};
 const draw=async(c,p)=>{const front=p!=='sd'&&!/^sw/.test(p);let body=person({...c,front:front?1:0},X,Y);if(p!=='fr'&&p!=='sd')body=pose(body,p);
  const svg=`<svg xmlns='${NS}' viewBox='0 0 80 90' width='240' height='270'>${defs}${body}</svg>`;const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await img.decode();const cv=document.createElement('canvas');cv.width=240;cv.height=270;cv.getContext('2d').drawImage(img,0,0);return cv};
 const diff=(a,b)=>{const A=a.getContext('2d').getImageData(0,0,240,270),B=b.getContext('2d').getImageData(0,0,240,270),o=new ImageData(240,270);let n=0;for(let i=0;i<A.data.length;i+=4){const d=Math.abs(A.data[i]-B.data[i])+Math.abs(A.data[i+1]-B.data[i+1])+Math.abs(A.data[i+2]-B.data[i+2])+Math.abs(A.data[i+3]-B.data[i+3]);if(d>40&&B.data[i+3]>20){o.data.set([B.data[i],B.data[i+1],B.data[i+2],B.data[i+3]],i);n++}}const c=document.createElement('canvas');c.width=240;c.height=270;c.getContext('2d').putImageData(o,0,0);return n?c.toDataURL('image/png'):''};
 const c={...c0,eq:null};const anim={},base={};for(const p of POSES){base[p]=await draw(c,p);if(p!=='fr'&&p!=='sd')anim[p]=base[p].toDataURL('image/png')}
 const wear={};for(const f of FITS){wear[f]={};for(const p of POSES)wear[f][p]=(await draw({...c,eq:{fit:f}},p)).toDataURL('image/png')}
 for(const s of SHOES){wear[s]={};for(const p of LEGP)wear[s][p]=diff(base[p],await draw({...c,eq:{feet:s}},p))}
 for(const [id,slot] of OTHER){wear[id]={};for(const p of ['fr','sd']){const e={};e[slot]=id;wear[id][p]=diff(base[p],await draw({...c,eq:e},p))}}
 return {anim,wear}}"""
async def main():
  os.makedirs(OUT+'/anim',exist_ok=True);os.makedirs(OUT+'/wear',exist_ok=True)
  async with async_playwright() as p:
    b=await p.chromium.launch()
    c=await b.new_context(viewport={'width':390,'height':844});await c.add_init_script("localStorage.setItem('ml_lang','ko')")
    pg=await c.new_page();await pg.goto('file://'+ML);await pg.wait_for_timeout(4500)
    ids=await pg.evaluate("CH.map(c=>c.id)")
    only=os.environ.get('ONLY');ids=[i for i in ids if not only or i in only.split(',')]
    for cid in ids:
      r=await pg.evaluate(JS,[cid,FITS,SHOES,OTHER,POSES,LEGP])
      json.dump({k:webp(v) for k,v in r['anim'].items()},open(f'{OUT}/anim/{cid}.json','w'))
      json.dump({k:{pp:webp(u) for pp,u in d.items() if u} for k,d in r['wear'].items()},open(f'{OUT}/wear/{cid}.json','w'))
      print(cid,os.path.getsize(f'{OUT}/anim/{cid}.json')//1024,os.path.getsize(f'{OUT}/wear/{cid}.json')//1024,flush=True)
    await b.close()
asyncio.run(main())
