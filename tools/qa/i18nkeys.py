import json,re
from playwright.sync_api import sync_playwright
s=open(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html')).read()
keys=set()
for m in re.finditer(r'\bTf?_\(\s*"((?:[^"\\]|\\.)*)"',s): keys.add(json.loads('"'+m.group(1)+'"'))
for m in re.finditer(r"\bTf?_\(\s*'((?:[^'\\]|\\.)*)'",s): keys.add(m.group(1))
keys=[k for k in keys if re.search('[가-힣]',k)]
UNIT=re.compile(r'^[만억조경원해\s]*$')
keys=[k for k in keys if not UNIT.match(k)]
print('keys',len(keys))
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page();pg.goto(''+'file://'+__import__('os').path.abspath(__import__('os').path.join(__import__('os').path.dirname(__file__),'../../index.html'))+'');pg.wait_for_timeout(2500)
    r=pg.evaluate("""(keys)=>{const L=LANGS.map(x=>x[0]).filter(x=>x!=='ko');const out={};const li=['en','ja','zh','ru','fr','de','it','ar'],xl=['es','pt','id','vi','th'];
     for(const l of L){const miss=[];for(const k of keys){let ok;if(l==='tw')ok=I18N[k]&&I18N[k][2];else if(li.includes(l))ok=I18N[k]&&I18N[k][li.indexOf(l)];else if(xl.includes(l))ok=XT[k]&&XT[k][xl.indexOf(l)];else if(l==='tr')ok=TRD[k];else ok=EXD[l]&&EXD[l][k];if(!ok)miss.push(k)}out[l]=miss}return out}""",keys)
    for l,m in r.items(): print(l,len(m),m[:8])
    b.close()
