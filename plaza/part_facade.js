/* ───────── 종로 느낌 가게 외관 (가게마다 다른 벽·간판·층수) ───────── */
const FONT_SERIF='"Nanum Myeongjo","AppleMyungjo","Batang",serif';
function brickWall(g,x,y,w,h,c1,c2){g.fillStyle=c1;g.fillRect(x,y,w,h);g.strokeStyle=c2;g.lineWidth=.8;for(let r=0,yy=y;yy<y+h;r++,yy+=7){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke();for(let xx=x+(r%2?7:0);xx<x+w;xx+=14){g.beginPath();g.moveTo(xx,yy);g.lineTo(xx,yy+7);g.stroke()}}}
function tileWall(g,x,y,w,h,c1,c2,s=10){g.fillStyle=c1;g.fillRect(x,y,w,h);g.strokeStyle=c2;g.lineWidth=.6;for(let yy=y;yy<y+h;yy+=s){g.beginPath();g.moveTo(x,yy);g.lineTo(x+w,yy);g.stroke()}for(let xx=x;xx<x+w;xx+=s){g.beginPath();g.moveTo(xx,y);g.lineTo(xx,y+h);g.stroke()}}
function windowsRow(g,x,y,w,n,h,frame,glass,style){const gw=(w-(n+1)*6)/n;for(let i=0;i<n;i++){const wx=x+6+i*(gw+6);g.fillStyle=frame;g.fillRect(wx-1.5,y-1.5,gw+3,h+3);g.fillStyle=glass;g.fillRect(wx,y,gw,h);g.fillStyle='rgba(255,255,255,.28)';g.beginPath();g.moveTo(wx,y);g.lineTo(wx+gw*.45,y);g.lineTo(wx,y+h*.7);g.fill();
 if(style==='blind'){g.fillStyle='rgba(255,255,255,.45)';for(let k=0;k<4;k++)g.fillRect(wx,y+k*h/4,gw,1.2)}if(style==='split'){g.fillStyle=frame;g.fillRect(wx+gw/2-1,y,2,h)}if(style==='arch'){g.fillStyle=frame;g.beginPath();g.arc(wx+gw/2,y,gw/2,Math.PI,0);g.fill();g.fillStyle=glass;g.beginPath();g.arc(wx+gw/2,y,gw/2-2,Math.PI,0);g.fill()}}}
function awning(g,x,y,w,type,c1,c2){if(type==='stripe'){const n=Math.max(6,Math.round(w/18));for(let i=0;i<n;i++){g.fillStyle=i%2?c2:c1;g.beginPath();g.moveTo(x+i*w/n,y);g.lineTo(x+(i+1)*w/n,y);g.lineTo(x+(i+1)*w/n+2,y+16);g.lineTo(x+i*w/n+2,y+16);g.fill()}g.fillStyle=c1;for(let i=0;i<n;i++){g.beginPath();g.arc(x+(i+.5)*w/n+2,y+16,w/n/2,0,Math.PI);g.fill()}}
 else if(type==='solid'){g.fillStyle=c1;g.beginPath();g.moveTo(x-4,y);g.lineTo(x+w+4,y);g.lineTo(x+w+8,y+14);g.lineTo(x-8,y+14);g.fill();g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x-8,y+12,w+16,3)}
 else if(type==='round'){g.fillStyle=c1;g.beginPath();g.moveTo(x,y+14);g.quadraticCurveTo(x+w/2,y-10,x+w,y+14);g.closePath();g.fill();g.fillStyle=c2;const n=Math.round(w/12);for(let i=0;i<n;i++){g.beginPath();g.arc(x+(i+.5)*w/n,y+14,w/n/2,0,Math.PI);g.fill()}}
 else if(type==='scallop'){g.fillStyle=c1;g.fillRect(x,y,w,10);const n=Math.round(w/14);for(let i=0;i<n;i++){g.fillStyle=i%2?c2:c1;g.beginPath();g.arc(x+(i+.5)*w/n,y+10,w/n/2,0,Math.PI);g.fill()}}}
function bladeSign(g,x,y,w,h,bg,fg,txtV,round){g.fillStyle='#3a3d42';g.fillRect(x-6,y+4,6,3);g.fillRect(x-6,y+h-8,6,3);g.fillStyle='rgba(0,0,0,.2)';rr(g,x+2,y+2,w,h,round?w/2:3);g.fill();g.fillStyle=bg;rr(g,x,y,w,h,round?w/2:3);g.fill();g.strokeStyle='rgba(255,255,255,.5)';g.lineWidth=1;rr(g,x+2,y+2,w-4,h-4,round?w/2-2:2);g.stroke();
 const ch=[...txtV];g.font='900 '+Math.min(w*.62,h/ch.length*.9)+'px '+FONT;g.fillStyle=fg;g.textAlign='center';g.textBaseline='middle';ch.forEach((c,i)=>g.fillText(c,x+w/2,y+h*(i+.5)/ch.length));g.textBaseline='alphabetic'}
function glowText(g,t,x,y,size,col,glow,weight,font){g.save();g.font=(weight||900)+' '+size+'px '+(font||FONT);g.textAlign='center';g.shadowColor=glow;g.shadowBlur=8;g.fillStyle=col;g.fillText(t,x,y);g.shadowBlur=0;g.fillText(t,x,y);g.restore()}
function doorDraw(g,x,y,w,h,frame,glass,dbl){g.fillStyle=frame;g.fillRect(x-w/2-3,y-h-3,w+6,h+3);g.fillStyle=glass;if(dbl){g.fillRect(x-w/2,y-h,w/2-1,h);g.fillRect(x+1,y-h,w/2-1,h)}else g.fillRect(x-w/2,y-h,w,h);g.fillStyle='rgba(255,255,255,.3)';g.fillRect(x-w/2+2,y-h+2,3,h-4);g.fillStyle='#d4a04a';g.fillRect(dbl?x-4:x+w/2-6,y-h/2,2,8);if(dbl)g.fillRect(x+2,y-h/2,2,8)}
function planter(g,x,y,c){g.fillStyle=c||'#5a4632';rr(g,x-9,y-10,18,10,2);g.fill();g.fillStyle='#4f9148';for(let i=0;i<5;i++){g.beginPath();g.ellipse(x-6+i*3,y-14-(i%2)*3,3,6,i,0,7);g.fill()}}
function shopFacade(b){const st=b.st||{};const up=st.up||60,W=b.w,Hh=b.h+up;return cache(W,Hh,g=>{const base=Hh,sf=Math.min(st.sf||96,b.h-8),sfTop=base-sf;
 // 위층 벽
 const wallTop=st.roof||0;
 if(st.wall==='brick')brickWall(g,0,wallTop,W,sfTop-wallTop,st.c1||'#9b5a3c',st.c2||'#80462d');
 else if(st.wall==='tile')tileWall(g,0,wallTop,W,sfTop-wallTop,st.c1||'#ece8df',st.c2||'#d6d0c3',st.ts||10);
 else if(st.wall==='glass'){g.fillStyle=st.c1||'#5f7f99';g.fillRect(0,wallTop,W,sfTop-wallTop);for(let x=0;x<W;x+=16){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,wallTop,1.5,sfTop-wallTop)}for(let y=wallTop;y<sfTop;y+=18){g.fillStyle='rgba(255,255,255,.22)';g.fillRect(0,y,W,1.5)}g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.moveTo(0,wallTop);g.lineTo(W*.5,wallTop);g.lineTo(0,sfTop);g.fill()}
 else if(st.wall==='wood'){g.fillStyle=st.c1||'#6b4a2e';g.fillRect(0,wallTop,W,sfTop-wallTop);for(let x=0;x<W;x+=9){g.fillStyle='rgba(0,0,0,.12)';g.fillRect(x,wallTop,1,sfTop-wallTop)}}
 else{g.fillStyle=st.c1||'#efe9df';g.fillRect(0,wallTop,W,sfTop-wallTop);g.fillStyle='rgba(0,0,0,.05)';for(let y=wallTop+8;y<sfTop;y+=16)g.fillRect(0,y,W,1)}
 // 지붕 장식
 if(st.cornice!==false){g.fillStyle=st.cc||'rgba(0,0,0,.18)';g.fillRect(0,wallTop,W,5);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(0,wallTop+5,W,1.5)}
 if(st.giwa){g.fillStyle='#3d3a42';g.beginPath();g.moveTo(-6,sfTop-6);g.quadraticCurveTo(W*.1,sfTop-16,W*.2,sfTop-22);g.lineTo(W*.8,sfTop-22);g.quadraticCurveTo(W*.9,sfTop-16,W+6,sfTop-6);g.closePath();g.fill();for(let x=4;x<W;x+=7){g.fillStyle='#55525b';g.fillRect(x,sfTop-20,3,14)}g.fillStyle='#2f6f5e';g.fillRect(0,sfTop-6,W,5);g.fillStyle='#b23a2e';for(let x=6;x<W;x+=18)g.fillRect(x,sfTop-5,8,3)}
 // 위층 창문
 const rows=st.rows||[];rows.forEach(r=>windowsRow(g,r.x||0,r.y,r.w||W,r.n,r.h,r.frame||'#d9d4cb',r.glass||'#a9c8dc',r.style));
 // 위층 작은 간판(종로 느낌: 학원·한의원 등)
 (st.upSigns||[]).forEach(s=>{if(s.win){g.fillStyle=s.bg;g.fillRect(s.x,s.y,s.w,s.h);txt(g,s.t,s.x+s.w/2,s.y+s.h*.68,s.size||9,s.fg||'#fff',800)}else{g.fillStyle='rgba(0,0,0,.2)';rr(g,s.x+1.5,s.y+1.5,s.w,s.h,3);g.fill();g.fillStyle=s.bg;rr(g,s.x,s.y,s.w,s.h,3);g.fill();txt(g,s.t,s.x+s.w/2,s.y+s.h*.7,s.size||9,s.fg||'#fff',800)}});
 // 1층 가게
 const sfC=st.sfc||'#3a3f46';g.fillStyle=sfC;g.fillRect(0,sfTop,W,sf);
 if(st.sfWall==='brick')brickWall(g,0,sfTop,W,sf,st.c1||'#9b5a3c',st.c2||'#80462d');if(st.sfWall==='wood'){g.fillStyle=st.sw||'#5a3a22';g.fillRect(0,sfTop,W,sf);for(let x=0;x<W;x+=8){g.fillStyle='rgba(0,0,0,.14)';g.fillRect(x,sfTop,1,sf)}}
 // 진열창
 const wy=sfTop+(st.signH||28)+6,wh=base-wy-6;const glass=st.glassC||'#d6ecf7';
 g.fillStyle=st.frame||'#2b2d31';g.fillRect(8,wy-2,W-16,wh+2);g.fillStyle=glass;g.fillRect(10,wy,W-20,wh);
 const lit=g.createLinearGradient(0,wy,0,wy+wh);lit.addColorStop(0,st.warm?'rgba(255,214,150,.55)':'rgba(255,255,255,.25)');lit.addColorStop(1,st.warm?'rgba(255,190,120,.25)':'rgba(255,255,255,.05)');g.fillStyle=lit;g.fillRect(10,wy,W-20,wh);
 if(st.display)st.display(g,10,wy,W-20,wh);
 g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(10,wy);g.lineTo(10+(W-20)*.3,wy);g.lineTo(10,wy+wh*.6);g.fill();
 for(let x=10+(W-20)/ (st.panes||3);x<W-12;x+=(W-20)/(st.panes||3)){g.fillStyle=st.frame||'#2b2d31';g.fillRect(x-1,wy,2,wh)}
 // 문
 if(b.door){const dx=b.door.x-b.x;doorDraw(g,dx,base,st.dw||34,Math.min(wh+4,56),st.frame||'#2b2d31',glass,st.dbl)}
 // 어닝
 if(st.aw)awning(g,6,wy-10,W-12,st.aw,st.ac1,st.ac2);
 // 메인 간판
 const sg=st.sign||{};const sy=sfTop+3,sh=(st.signH||28)-2;
 if(sg.type==='channel'){if(sg.bg){g.fillStyle=sg.bg;g.fillRect(0,sy-3,W,sh+6)}glowText(g,sg.t,W/2,sy+sh*.78,sg.size||18,sg.fg,sg.glow||'rgba(0,0,0,0)',sg.w||900,sg.font)}
 else if(sg.type==='panel'){g.fillStyle='rgba(0,0,0,.25)';rr(g,W*.08+2,sy+2,W*.84,sh,4);g.fill();g.fillStyle=sg.bg;rr(g,W*.08,sy,W*.84,sh,4);g.fill();if(sg.border){g.strokeStyle=sg.border;g.lineWidth=1.5;rr(g,W*.08+3,sy+3,W*.84-6,sh-6,3);g.stroke()}txt(g,sg.t,W/2,sy+sh*.72,sg.size||16,sg.fg,sg.w||900);if(sg.sub)txt(g,sg.sub,W/2,sy+sh-2,7,sg.fg,700)}
 else if(sg.type==='hyeonpan'){g.fillStyle='#2b1d12';rr(g,W/2-52,sy-2,104,sh+4,2);g.fill();g.strokeStyle='#c7a44a';g.lineWidth=2;rr(g,W/2-49,sy+1,98,sh-2,2);g.stroke();g.save();g.font='900 '+(sg.size||18)+'px '+FONT_SERIF;g.fillStyle='#e9d9a8';g.textAlign='center';g.fillText(sg.t,W/2,sy+sh*.78);g.restore()}
 else if(sg.type==='neon'){g.fillStyle=sg.bg||'#1b1b22';g.fillRect(0,sy-3,W,sh+6);glowText(g,sg.t,W/2,sy+sh*.78,sg.size||18,sg.fg,sg.glow,900,sg.font)}
 else if(sg.type==='script'){g.fillStyle=sg.bg;g.fillRect(0,sy-3,W,sh+6);g.save();g.font='italic 800 '+(sg.size||17)+'px '+FONT_SERIF;g.fillStyle=sg.fg;g.textAlign='center';g.fillText(sg.t,W/2,sy+sh*.76);g.restore();if(sg.sub)txt(g,sg.sub,W/2,sy+sh+1,6.5,sg.fg,700)}
 // 돌출 간판
 if(st.blade){const bl=st.blade;bladeSign(g,bl.x,bl.y,bl.w||16,bl.h||54,bl.bg,bl.fg,bl.t,bl.round)}
 if(st.round){const r=st.round;g.fillStyle='#3a3d42';g.fillRect(r.x-14,r.y-1,14,2);g.fillStyle=r.bg;g.beginPath();g.arc(r.x+r.r,r.y+r.r,r.r,0,7);g.fill();g.strokeStyle=r.fg;g.lineWidth=1.5;g.beginPath();g.arc(r.x+r.r,r.y+r.r,r.r-3,0,7);g.stroke();txt(g,r.t,r.x+r.r,r.y+r.r+r.r*.35,r.r*1.05,'#000',400)}
 // 소품
 (st.props||[]).forEach(p=>p(g,W,base));
 if(st.lanterns){[W*.18,W*.82].forEach(x=>{g.strokeStyle='#3a2a1a';g.lineWidth=1;g.beginPath();g.moveTo(x,sfTop-4);g.lineTo(x,sfTop+4);g.stroke();g.fillStyle='#c0392b';rr(g,x-6,sfTop+4,12,16,5);g.fill();g.fillStyle='#1f4fa0';g.fillRect(x-6,sfTop+10,12,4);g.fillStyle='rgba(255,220,150,.6)';g.fillRect(x-3,sfTop+6,2,12)})}
})}
/* 진열창 안 */
const DISP={
 books:(g,x,y,w,h)=>{for(let s=0;s<3;s++){g.fillStyle='#6b4a2e';g.fillRect(x+4,y+h*(s+1)/3.2,w-8,2);for(let i=0;i<Math.floor((w-10)/6);i++){g.fillStyle=['#b3261e','#1d4f91','#2a7d3c','#e09f3e','#f3e3c8','#6a1b9a'][(i*3+s)%6];const hh=8+((i+s)%3)*3;g.fillRect(x+6+i*6,y+h*(s+1)/3.2-hh,5,hh)}}},
 cafe:(g,x,y,w,h)=>{for(let i=0;i<3;i++){const cx=x+w*(i+.5)/3;g.fillStyle='rgba(60,40,30,.55)';g.beginPath();g.ellipse(cx,y+h-10,12,3,0,0,7);g.fill();g.fillRect(cx-1.5,y+h-10,3,10);g.fillStyle='rgba(60,40,30,.35)';g.fillRect(cx-14,y+h-18,5,12);g.fillRect(cx+9,y+h-18,5,12)}for(let i=0;i<4;i++){g.fillStyle='rgba(255,230,170,.9)';g.beginPath();g.arc(x+w*(i+.5)/4,y+6,3,0,7);g.fill();g.strokeStyle='rgba(60,40,30,.4)';g.beginPath();g.moveTo(x+w*(i+.5)/4,y);g.lineTo(x+w*(i+.5)/4,y+4);g.stroke()}},
 bread:(g,x,y,w,h)=>{g.fillStyle='#a87d52';g.fillRect(x+4,y+h-14,w-8,3);for(let i=0;i<Math.floor(w/16);i++){g.fillStyle=['#d9913e','#e7b36a','#c8823a'][i%3];g.beginPath();g.ellipse(x+10+i*16,y+h-17,6,4,0,0,7);g.fill()}g.fillStyle='#a87d52';g.fillRect(x+4,y+h*.45,w-8,2);for(let i=0;i<Math.floor(w/22);i++){g.fillStyle='#e0a04e';g.save();g.translate(x+14+i*22,y+h*.45-4);g.rotate(-.2);rr(g,-9,-2.5,18,5,2.5);g.fill();g.restore()}},
 flower:(g,x,y,w,h)=>{for(let i=0;i<Math.floor(w/14);i++){const cx=x+8+i*14;g.strokeStyle='#4f8a3c';g.lineWidth=1;g.beginPath();g.moveTo(cx,y+h-4);g.lineTo(cx,y+h-18);g.stroke();flowerHead(g,cx,y+h-20,4,['#e84a5f','#ff9fb8','#ffd166','#fff','#c084fc'][i%5],['rose','tulip','sun','daisy','rose'][i%5])}},
 glasses:(g,x,y,w,h)=>{for(let r=0;r<2;r++)for(let i=0;i<Math.floor(w/30);i++)glassesDraw(g,x+16+i*30,y+h*(r+1)/3,i+r,['#f3f3f3','#d4a04a','#ff9fb8','#7fe8ff'][(i+r)%4])},
 cvs:(g,x,y,w,h)=>{for(let i=0;i<Math.floor(w/26);i++){g.fillStyle=['#ffd166','#ff7b9c','#7bd389','#5b8cff'][i%4];g.fillRect(x+6+i*26,y+6,18,24);g.fillStyle='#fff';g.fillRect(x+8+i*26,y+9,14,6)}g.fillStyle='rgba(0,0,0,.2)';g.fillRect(x+4,y+h-12,w-8,2)},
 chicken:(g,x,y,w,h)=>{for(let i=0;i<3;i++){const cx=x+w*(i+.5)/3;g.fillStyle='rgba(80,20,10,.45)';g.beginPath();g.ellipse(cx,y+h-9,13,3,0,0,7);g.fill();g.fillStyle='rgba(80,20,10,.3)';g.fillRect(cx-1.5,y+h-9,3,9)}g.fillStyle='#fff3';g.fillRect(x,y+4,w,3)},
 karaoke:(g,x,y,w,h)=>{for(let i=0;i<6;i++){g.fillStyle=['#ff5d8f','#7fe8ff','#ffd166','#c084fc'][i%4];g.globalAlpha=.6;g.beginPath();g.arc(x+w*(i+.5)/6,y+h*.5+(i%2?6:-6),5,0,7);g.fill()}g.globalAlpha=1},
 fashion:(g,x,y,w,h)=>{for(let i=0;i<Math.floor(w/40);i++){const cx=x+20+i*40;g.fillStyle='#f0e6da';g.beginPath();g.arc(cx,y+10,4,0,7);g.fill();g.fillStyle=['#ff9fb8','#2b2340','#d4a04a','#b8c0ff'][i%4];g.beginPath();g.moveTo(cx-7,y+15);g.lineTo(cx+7,y+15);g.lineTo(cx+10,y+h-6);g.lineTo(cx-10,y+h-6);g.fill()}}};
/* 가게별 외관 정하기 */
const FACADE={
 '책방 오늘':{up:64,wall:'tile',c1:'#e9e1d0',c2:'#d8cdb6',ts:12,rows:[{y:18,n:4,h:22,frame:'#2f4a3a',glass:'#b9cfd6',style:'split'},{y:50,n:4,h:22,frame:'#2f4a3a',glass:'#b9cfd6',style:'blind'}],sfWall:'wood',sw:'#2f4a3a',signH:30,sign:{type:'panel',t:'책방 오늘',bg:'#1f3a2c',fg:'#e7c873',border:'#c7a44a',size:16,sub:'BOOKS · SINCE 1998'},frame:'#1f3a2c',warm:1,display:DISP.books,blade:{x:196,y:76,w:16,h:46,bg:'#e7c873',fg:'#1f3a2c',t:'책방'},upSigns:[{x:30,y:82,w:70,h:12,bg:'#fff',fg:'#2f4a3a',t:'2층 북카페',win:1,size:7.5}]},
 '달빛 로스터리':{up:60,wall:'brick',c1:'#8e4a32',c2:'#733a26',rows:[{y:16,n:3,h:26,frame:'#2b2320',glass:'#c9dbe3',style:'arch'}],sfc:'#1f1a17',signH:26,sign:{type:'channel',t:'달빛 로스터리',fg:'#f3e3c8',size:16,font:FONT_SERIF,w:800},aw:'solid',ac1:'#1f1a17',warm:1,display:DISP.cafe,round:{x:184,y:72,r:12,bg:'#f3e3c8',fg:'#1f1a17',t:'☕'},props:[(g,W,B)=>{planter(g,14,B);planter(g,W-14,B)}]},
 '소담 한식당':{up:60,wall:'plain',c1:'#efe6d6',rows:[{y:16,n:3,h:20,frame:'#5a3a22',glass:'#e9dcc3',style:'split'}],giwa:1,sfWall:'wood',sw:'#5a3a22',signH:30,sign:{type:'hyeonpan',t:'소 담',size:18},frame:'#3a2414',glassC:'#f4e8d2',warm:1,lanterns:1,panes:4,dbl:1},
 '편의점 루미24':{up:60,wall:'tile',c1:'#f2f4f6',c2:'#dfe4e8',ts:14,rows:[{y:18,n:4,h:24,frame:'#cfd6dc',glass:'#b8d4e6'}],upSigns:[{x:20,y:46,w:160,h:12,bg:'#fff',fg:'#2a7d3c',t:'튼튼약국 · 2층',win:1,size:8}],sfc:'#ffffff',signH:26,sign:{type:'channel',bg:'#1f6f4a',t:'LUMI 24',fg:'#ffffff',size:17},frame:'#cfd6dc',glassC:'#e8f4fb',display:DISP.cvs,props:[(g,W,B)=>{g.fillStyle='#ff9f1a';g.fillRect(0,B-100+30,W,3);g.fillStyle='#2a8a5e';g.fillRect(0,B-100+33,W,3)}]},
 '꽃다방 플라워':{up:56,wall:'plain',c1:'#f7e1e6',rows:[{y:14,n:3,h:24,frame:'#ffffff',glass:'#d8e8ef',style:'arch'}],sfc:'#f3d2db',signH:26,sign:{type:'script',t:'꽃다방 Flower',bg:'#f3d2db',fg:'#a63d62',size:16},aw:'scallop',ac1:'#c75b7a',ac2:'#ffffff',frame:'#ffffff',warm:1,display:DISP.flower,props:[(g,W,B)=>{for(let i=0;i<3;i++){const b=bucketCv(['rose','tulip','sun'][i],['#e84a5f','#ff9fb8',''][i]);g.drawImage(b,6+i*20,B-26,18,28)}}]},
 '맑은안경':{up:60,wall:'glass',c1:'#38424c',sfc:'#111315',signH:28,sign:{type:'channel',t:'맑은안경',fg:'#ffffff',size:17,w:700},frame:'#111315',glassC:'#dfeaf1',display:DISP.glasses,blade:{x:184,y:66,w:14,h:44,bg:'#111315',fg:'#7fe8ff',t:'안경'},upSigns:[{x:30,y:18,w:140,h:12,bg:'rgba(255,255,255,.9)',fg:'#111315',t:'OPTICAL · 시력 검사 무료',win:1,size:7.5}]},
 '구름 커피':{up:70,wall:'plain',c1:'#eef3f8',rows:[{y:18,n:2,h:34,frame:'#ffffff',glass:'#b9d4ea'},{y:60,n:4,h:14,frame:'#ffffff',glass:'#c9dff0'}],sfc:'#5b7fa6',signH:28,sign:{type:'panel',t:'☁ 구름 커피',bg:'#ffffff',fg:'#4a6f96',size:15,sub:'CLOUD COFFEE'},aw:'round',ac1:'#ffffff',ac2:'#dce9f5',frame:'#ffffff',warm:1,display:DISP.cafe},
 '바삭바삭 치킨':{up:72,wall:'tile',c1:'#e8e2d8',c2:'#d4ccbf',rows:[{y:20,n:5,h:18,frame:'#bfb6a8',glass:'#a9c8dc'},{y:46,n:5,h:18,frame:'#bfb6a8',glass:'#a9c8dc',style:'blind'}],upSigns:[{x:16,y:70,w:80,h:14,bg:'#20365c',t:'한결 영어학원',size:7.5},{x:104,y:70,w:80,h:14,bg:'#6b4226',t:'새빛 부동산',size:7.5}],sfc:'#c8102e',signH:28,sign:{type:'channel',t:'바삭바삭 치킨',fg:'#ffe27a',glow:'rgba(255,200,60,.8)',size:17},frame:'#8a0a1f',warm:1,display:DISP.chicken,blade:{x:186,y:20,w:16,h:64,bg:'#ffe27a',fg:'#c8102e',t:'치킨'}},
 '노래방 별빛':{up:80,wall:'tile',c1:'#e4dde9',c2:'#cfc5d8',rows:[{y:22,n:4,h:20,frame:'#6a1b9a',glass:'#3b2a5a'},{y:52,n:4,h:20,frame:'#6a1b9a',glass:'#3b2a5a'}],sfc:'#1b1430',signH:28,sign:{type:'neon',t:'★ 별빛 노래방',fg:'#ffe9ff',glow:'#ff5dd8',size:16,bg:'#1b1430'},frame:'#6a1b9a',glassC:'#2b2050',display:DISP.karaoke,blade:{x:184,y:10,w:18,h:84,bg:'#ff5d8f',fg:'#ffffff',t:'노래방'},upSigns:[{x:16,y:80,w:70,h:14,bg:'#2b2d31',fg:'#ffd166',t:'2층 PC방',size:7.5}]},
 '밀담 베이커리':{up:60,wall:'plain',c1:'#f6eedd',rows:[{y:16,n:3,h:24,frame:'#8b5e34',glass:'#d9e6ea',style:'split'}],sfWall:'wood',sw:'#8b5e34',signH:28,sign:{type:'script',t:'밀담 Bakery',bg:'#8b5e34',fg:'#fff4e0',size:16,sub:'매일 아침 굽는 빵'},aw:'stripe',ac1:'#8b5e34',ac2:'#fff4e0',frame:'#5a3a22',warm:1,display:DISP.bread,round:{x:184,y:66,r:12,bg:'#fff4e0',fg:'#8b5e34',t:'🥐'}},
};
