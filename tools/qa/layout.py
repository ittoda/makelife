import json,sys,re
from playwright.sync_api import sync_playwright
import os;os.makedirs('/tmp/qa/lay',exist_ok=True)
LANGS=sys.argv[1].split(',');WS=[int(x) for x in sys.argv[2].split(',')];SHOT=len(sys.argv)>3
URL=''+'file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html'))+''
JS=r"""(sel)=>{const o=[];const W=document.documentElement.clientWidth;
 document.querySelectorAll(sel).forEach(root=>{root.querySelectorAll('*').forEach(e=>{if(!e.offsetParent&&getComputedStyle(e).position!=='fixed')return;const cs=getComputedStyle(e);if(e.closest('svg'))return;const r=e.getBoundingClientRect();if(!r.width)return;
  const txt=(e.innerText||'').replace(/\n/g,' ').trim().slice(0,28);
  if(e.children.length===0&&txt&&e.scrollWidth>e.clientWidth+2&&cs.overflow!=='visible'&&cs.overflowX!=='auto'&&cs.overflowX!=='scroll')o.push('CLIP '+txt);
  if(e.children.length===0&&txt&&cs.textOverflow==='ellipsis'&&e.scrollWidth>e.clientWidth+1)o.push('ELLIP '+txt);
  if(r.right>W+1&&!e.closest('[style*="overflow"]'))o.push('OUT '+e.tagName+' '+txt);
  if(e.tagName==='BUTTON'&&txt){const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!n.nodeValue.trim())continue;const rg=document.createRange();rg.selectNodeContents(n);const tops=new Set([...rg.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/4)));if(tops.size>=3)o.push('BTN'+tops.size+' '+n.nodeValue.trim().slice(0,30))}}
 })});return [...new Set(o)]}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for lg in LANGS:
      for W in WS:
        c=b.new_context(viewport={'width':W,'height':800},device_scale_factor=1.5 if SHOT else 1);c.add_init_script(f"localStorage.setItem('ml_lang','{lg}');localStorage.setItem('ml_plz_ann','1')")
        pg=c.new_page();errs=[];pg.on('pageerror',lambda x:errs.append(str(x)[:150]));pg.route(re.compile(r'https://.*'),lambda r:r.abort());pg.goto(URL);pg.wait_for_timeout(3500)
        rep={'pick':pg.evaluate(JS,'#pick')}
        if SHOT: pg.screenshot(path=f'/tmp/qa/lay/{lg}_{W}_pick.png')
        pg.evaluate("document.querySelector('#pick .ch').click()");pg.evaluate("$('go').click()");pg.wait_for_timeout(2300)
        pg.evaluate("['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});const st=document.createElement('style');st.textContent='#howto,#coach{display:none!important}';document.head.appendChild(st);S.tut=99;fireEvent=()=>{};S.round=2;S.house=4;S.money=4e9;S.tok=3000;applyNation();drawRoom();hud();render()")
        pg.wait_for_timeout(400)
        rep['top']=pg.evaluate(JS,'body > *:not(#list):not(#pick):not(#mg):not(#modal)')
        if SHOT: pg.screenshot(path=f'/tmp/qa/lay/{lg}_{W}_main.png')
        tabs={}
        for t in pg.evaluate("tabsNow().map(t=>t[0])"):
            pg.evaluate(f"TAB='{t}';render()");pg.wait_for_timeout(120)
            x=pg.evaluate(JS,'#list')
            if x: tabs[t]=x[:6]
            if SHOT and t in ('learn','move','fam','shop'): pg.screenshot(path=f'/tmp/qa/lay/{lg}_{W}_{t}.png',full_page=True)
        rep['tabs']=tabs
        for k in ['fit','fam','acc','tr','SHOP']:
            try:
                pg.evaluate("uiClear&&uiClear()");pg.evaluate("shopOpen()" if k=='SHOP' else f"btqOpen('{k}')");pg.wait_for_timeout(350)
                x=pg.evaluate(JS,'#shop')
                if x: rep['btq_'+k]=x[:8]
                if SHOT and k in ('fit','SHOP'): pg.screenshot(path=f'/tmp/qa/lay/{lg}_{W}_btq_{k}.png')
            except Exception as e: rep['btq_'+k]='ERR '+str(e)[:80]
        pg.evaluate("uiClear&&uiClear()")
        rep['errs']=errs
        print(lg,W,json.dumps(rep,ensure_ascii=False),flush=True);c.close()
    b.close()
