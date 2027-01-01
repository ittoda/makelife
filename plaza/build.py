# tpl.html + data.json -> index.html (그 다음 node 문법 확인)
import subprocess,sys,os
d=os.path.dirname(os.path.abspath(__file__))
t=open(f'{d}/tpl.html').read();j=open(f'{d}/data.json').read()
import json
LANGS=['en','ja','zh','tw','es','pt','fr','de','it','ru','ar','id','vi','th','tr','hi','pl','ms','nl','el']
I={}
for fn in sorted(os.listdir(f'{d}/i18n')) if os.path.isdir(f'{d}/i18n') else []:
  for ln in open(f'{d}/i18n/'+fn,encoding='utf-8'):
    ln=ln.rstrip('\n')
    if not ln.strip() or ln.startswith('#'):continue
    ps=ln.split('|');ko=ps[0];hdr=fn.split('.')[0].split('_')[1:] or LANGS
    e=I.setdefault(ko,{})
    for lg,v in zip(hdr,ps[1:]):
      if v!='':e[lg]='' if v=='∅' else v
ij=json.dumps(I,ensure_ascii=False)
out=t.replace('/*DATA*/',j).replace('/*I18N*/',ij)
open(f'{d}/index.html','w').write(out)
js=max(t.split('<script>')[1:],key=len).split('</script>')[0].replace('/*DATA*/','{ch:[],rooms:[]}').replace('/*I18N*/','{}')
open('/tmp/_plaza_chk.js','w').write('new Function('+repr(js).replace("\\'","'")+')' if False else js)
r=subprocess.run(['node','-e',"new Function(require('fs').readFileSync('/tmp/_plaza_chk.js','utf8'));console.log('SYNTAX_OK')"],capture_output=True,text=True)
print(r.stdout.strip() or r.stderr.strip()[:800]);sys.exit(0 if 'SYNTAX_OK' in r.stdout else 1)
