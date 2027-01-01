# (v0.30.76~) 카드 왼쪽 글 칸(제목·설명)이 버튼 열에 밀려 넘치는지 언어별 점검: python3 tools/qa/infov.py pl,de,ru 360
import json,sys,re
from playwright.sync_api import sync_playwright
import http.server,threading,functools
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self,*a): pass
sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../..'))))
threading.Thread(target=sv.serve_forever,daemon=True).start();URL=f'http://127.0.0.1:{sv.server_port}/index.html'
LANGS=sys.argv[1].split(',');W=int(sys.argv[2])
JS=r"""()=>{const o=[];document.querySelectorAll('#list .card .info').forEach(inf=>{const r=inf.getBoundingClientRect();[...inf.querySelectorAll('*')].concat([inf]).forEach(e=>{if(e.scrollWidth>e.clientWidth+1&&e.clientWidth>0){o.push((e.tagName)+' «'+e.innerText.replace(/\n/g,' ').slice(0,40)+'» '+e.scrollWidth+'>'+e.clientWidth)}});
 // 글자가 info 밖으로 나가는지 (range rect)
 const rg=document.createRange();rg.selectNodeContents(inf);[...rg.getClientRects()].forEach(q=>{if(q.right>r.right+2)o.push('SPILL «'+inf.innerText.replace(/\n/g,' ').slice(0,30)+'» '+Math.round(q.right-r.right)+'px')})});return [...new Set(o)]}"""
with sync_playwright() as p:
    b=p.chromium.launch()
    for lg in LANGS:
        c=b.new_context(viewport={'width':W,'height':800});c.add_init_script(f"localStorage.setItem('ml_lang','{lg}');localStorage.setItem('ml_plz_ann','1')")
        pg=c.new_page();pg.route(re.compile(r'https://.*'),lambda r:r.abort());pg.goto(URL);pg.wait_for_timeout(4000)
        pg.evaluate("[...document.querySelectorAll('#pick .ch')].find(x=>x.outerHTML.includes('\"jakub\"'))?.click()");pg.evaluate("$('go').click()");pg.wait_for_timeout(2300)
        pg.evaluate("['cine','modal'].forEach(i=>{const x=$(i);if(x)x.style.display='none'});S.tut=99;fireEvent=()=>{};S.round=2;S.house=4;S.money=4e9;S.tok=3000;S.jobs={sig:8};applyNation();render()")
        out={}
        for t in pg.evaluate("tabsNow().map(t=>t[0])"):
            pg.evaluate(f"TAB='{t}';render()");pg.wait_for_timeout(150)
            x=pg.evaluate(JS)
            if x: out[t]=x[:8]
        print(lg,W,json.dumps(out,ensure_ascii=False),flush=True);c.close()
