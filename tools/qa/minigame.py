import json,sys,os
from playwright.sync_api import sync_playwright
import os;os.makedirs('/tmp/qa/mg',exist_ok=True)
LANGS=sys.argv[1].split(',') if len(sys.argv)>1 else ['ko']
W=int(sys.argv[2]) if len(sys.argv)>2 else 360
IDX=''+'file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html'))+''
SMART=r"""(()=>{if(!MGS||MGS.done)return 'done';const b=$('mgBody');const id=MGS.id;
 if(id==='cook'){const s=[...b.querySelectorAll('.mgslots span')].find(x=>!x.classList.contains('on'));if(!s)return;const t=s.textContent;const btn=[...b.querySelectorAll('[data-i]')].find(x=>x.dataset.i===t);btn&&btn.click();return 'c'}
 if(id==='quiz'||id==='hw'){const q=b.querySelector('.mgq');if(!q)return;const opts=[...b.querySelectorAll('[data-o]')];if(opts.some(o=>o.disabled))return;const tx=q.innerText;let ans=null;let m=tx.match(/(\d+)\s*([+×])\s*(\d+)/);const num=s=>+String(s).replace(/[^\d]/g,'');
  if(m){const v=m[2]==='+'?+m[1]+ +m[3]:m[1]*m[3];ans=opts.find(o=>num(o.dataset.o)===v)}
  else{const sp=q.querySelector('span');const seg=sp?[...new Intl.Segmenter().segment(sp.textContent)].map(x=>x.segment).filter(x=>x.trim()):[];
   if(seg.length&&seg[seg.length-1]==='❓'){const s=seg.slice(0,-1);const P=[...new Set(s)];ans=opts.find(o=>o.dataset.o===P[1])}
   else if(seg.length){ans=opts.find(o=>+o.dataset.o===seg.length)}
   else{ans=opts.slice().sort((a,c)=>num(c.dataset.o)-num(a.dataset.o))[0]}}
  (ans||opts[0]).click();return 'q'}
 if(id==='hidden'){const t=[...b.querySelectorAll('.mgtg span')].find(x=>!x.classList.contains('on'));if(!t)return;const h=[...b.querySelectorAll('[data-h]')].find(x=>x.textContent===t.textContent);h&&h.click();return 'h'}
 if(id==='pack'){b.querySelectorAll('[data-c]').forEach(c=>{if(c.dataset.v==='box')c.click()});return 'p'}
 return 'x'})()"""
res={}
with sync_playwright() as p:
    br=p.chromium.launch()
    for lg in LANGS:
        c=br.new_context(viewport={'width':W,'height':780},device_scale_factor=1.5);c.add_init_script(f"localStorage.setItem('ml_lang','{lg}');localStorage.setItem('ml_plz_ann','1')")
        pg=c.new_page();errs=[];pg.on('pageerror',lambda x:errs.append(str(x)[:200]))
        pg.goto(IDX);pg.wait_for_timeout(4500)
        pg.evaluate("(()=>{const x=document.querySelector('#pick .ch');x&&x.click()})()");pg.locator('#go').click();pg.wait_for_timeout(2500)
        pg.evaluate("const st=document.createElement('style');st.textContent='#howto,#coach,#btqInv,#toast{display:none!important}';document.head.appendChild(st);['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});S.tut=99")
        pg.evaluate("""S.round=2;for(let h=0;h<12;h++){try{if(roomsOf(h).includes('kitchen')){S.house=h;break}}catch(e){}};S.money=5e9;const car=RIDE.find(v=>isCar(v[3]));vOwn()[car[0]]=1;Object.assign(famOf(),{st:2,love:100,partner:{n:'Mia',job:'Nurse',flag:'🇺🇸',look:LOOK()},kids:[{n:'Leo',born:S.month-12*10,pa:ageF()-10,look:LOOK()}]});applyNation();drawRoom();hud();render();
        window.__mgr=[];const _e=mgEnd;mgEnd=function(f,t){if(!MGS||MGS.done)return _e(f,t);const m0=S.money;_e(f,t);window.__mgr.push({id:MGS&&MGS.id,f,m0,d:S.money-m0,base:mgBase(),txt:($('mgBody')||{innerText:''}).innerText.replace(/\\n/g,' | ')})}""")
        out=[]
        for g in ['cook','quiz','hw','park','pack','hidden','arrows','archery']:
            pg.evaluate("S.mgd={};S.mgo={}")
            lk=pg.evaluate(f"mgLock('{g}')")
            if lk: out.append([g,'LOCK',lk]);continue
            pg.evaluate(f"mgOpen('{g}')");pg.wait_for_timeout(300)
            ov=pg.evaluate("""(()=>{const o=[];const W=document.documentElement.clientWidth;$('mg').querySelectorAll('*').forEach(e=>{const r=e.getBoundingClientRect();if(r.width&&(r.right>W+1||r.left<-1))o.push('OUT '+e.tagName+' '+(e.innerText||'').slice(0,20));if(['B','P','BUTTON','H3'].includes(e.tagName)&&e.scrollWidth>e.clientWidth+2)o.push('CLIP '+(e.innerText||'').slice(0,30))});return o})()""")
            pg.screenshot(path=f'/tmp/qa/mg/{lg}_{g}_0.png')
            pg.evaluate("$('mgGo').click()");pg.wait_for_timeout(400)
            pg.screenshot(path=f'/tmp/qa/mg/{lg}_{g}_1.png')
            if g in ('park','archery'):
                # timing: click when aligned
                for k in range(400):
                    st=pg.evaluate("""(()=>{if(!MGS||MGS.done)return 'done';if(MGS.id==='park'){const c=$('mgCar'),s=$('mgSlot');if(!c||!s)return;const cx=+(c.getAttribute('transform')||'translate(0').match(/translate\\(([-\\d.]+)/)[1],sx=+s.getAttribute('transform').match(/translate\\(([-\\d.]+)/)[1];if(Math.abs(cx-sx)<3&&$('mgRes').textContent===''){$('mgStop').click();return 'stop'}}
                      else{const t=$('tgt');const m=(t.style.transform||'').match(/translate\\(([-\\d.]+)px/);if(m&&Math.abs(+m[1]+36-150)<4){$('shoot').click();return 'shoot'}}})()""")
                    if st=='done':break
                    pg.wait_for_timeout(8)
            elif g=='arrows':
                for k in range(80):
                    st=pg.evaluate("""(()=>{if(!MGS||MGS.done)return 'done';const sv=document.querySelector('svg.mgarw');const gs=[...sv.querySelectorAll('[data-a]')].filter(e=>{const r=e.getBoundingClientRect(),R=sv.getBoundingClientRect();return r.left>R.left-5&&r.right<R.right+5&&r.top>R.top-5&&r.bottom<R.bottom+5});for(const e of gs){const pth=e.querySelector('path');const r=pth.getBoundingClientRect();const x=r.left+r.width/2,y=r.top+r.height/2;const before=+$('mgPts').textContent;sv.dispatchEvent(new PointerEvent('pointerdown',{clientX:x,clientY:y,bubbles:true}));if(+$('mgPts').textContent>before)return 'ok'}return 'none'})()""")
                    if st=='done':break
                    pg.wait_for_timeout(120)
            else:
                for k in range(300):
                    st=pg.evaluate(SMART)
                    if st=='done':break
                    pg.wait_for_timeout(120 if g!='pack' else 60)
            pg.wait_for_timeout(1200)
            pg.screenshot(path=f'/tmp/qa/mg/{lg}_{g}_2.png')
            r=pg.evaluate("window.__mgr.slice(-1)[0]")
            exp=pg.evaluate(f"(()=>{{const r=window.__mgr.slice(-1)[0];if(!r)return null;return {{shown_has_delta: r.txt.includes(won(r.d)), won:won(r.d)}}}})()")
            out.append([g,ov,r and {'id':r['id'],'f':round(r['f'],2),'d':r['d'],'txt':r['txt'][:160]},exp])
            pg.evaluate("mgClose()")
        res[lg]={'games':out,'errs':errs}
        print(json.dumps({lg:res[lg]},ensure_ascii=False))
        c.close()
    br.close()
