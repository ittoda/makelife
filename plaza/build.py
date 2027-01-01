# tpl.html + data.json -> index.html (그 다음 node 문법 확인)
import subprocess,sys,os
d=os.path.dirname(os.path.abspath(__file__))
t=open(f'{d}/tpl.html').read();j=open(f'{d}/data.json').read()
open(f'{d}/index.html','w').write(t.replace('/*DATA*/',j))
js=t.split('<script>')[1].split('</script>')[0].replace('/*DATA*/','{ch:[],rooms:[]}')
open('/tmp/_plaza_chk.js','w').write('new Function('+repr(js).replace("\\'","'")+')' if False else js)
r=subprocess.run(['node','-e',"new Function(require('fs').readFileSync('/tmp/_plaza_chk.js','utf8'));console.log('SYNTAX_OK')"],capture_output=True,text=True)
print(r.stdout.strip() or r.stderr.strip()[:800]);sys.exit(0 if 'SYNTAX_OK' in r.stdout else 1)
