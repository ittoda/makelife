/* ───────── 광화문 (실제 모습에 가깝게) · 멀리 보이는 북악산 · 경복궁 ───────── */
const DC={roof:'#4a4a4f',roofL:'#5e5e64',tile:'#3b3b40',green:'#2f7a6c',teal:'#3f9a8c',blue:'#2e5d8a',red:'#8e3b2e',redL:'#a8503f',stone:'#cfc8b8',stoneD:'#b5ad9c',white:'#efe9dc'};
function hanokRoof(g,cx,y,w,h,ov,lift){ // 처마가 살짝 올라간 팔작지붕
 const L=cx-w/2-ov,R=cx+w/2+ov;g.fillStyle=DC.roof;g.beginPath();g.moveTo(L-4,y+h-lift);g.quadraticCurveTo(L+ov*1.2,y+h+2,cx-w/2+10,y+h*.35);g.lineTo(cx-w*.3,y);g.lineTo(cx+w*.3,y);g.lineTo(cx+w/2-10,y+h*.35);g.quadraticCurveTo(R-ov*1.2,y+h+2,R+4,y+h-lift);g.quadraticCurveTo(cx,y+h+6,L-4,y+h-lift);g.fill();
 g.strokeStyle='rgba(255,255,255,.08)';g.lineWidth=1;for(let x=L+8;x<R-8;x+=5){g.beginPath();g.moveTo(x,y+h*.38);g.lineTo(x+(x-cx)*.04,y+h);g.stroke()}
 g.fillStyle=DC.roofL;g.fillRect(cx-w*.3,y-3,w*.6,5);g.fillStyle=DC.tile;g.beginPath();g.moveTo(cx-w*.3-6,y-1);g.quadraticCurveTo(cx-w*.3-2,y-8,cx-w*.3+4,y-4);g.fill();g.beginPath();g.moveTo(cx+w*.3+6,y-1);g.quadraticCurveTo(cx+w*.3+2,y-8,cx+w*.3-4,y-4);g.fill();
 g.fillStyle='#e9e3d6';g.beginPath();g.moveTo(L-4,y+h-lift);g.quadraticCurveTo(cx,y+h+6,R+4,y+h-lift);g.quadraticCurveTo(cx,y+h+3.5,L-4,y+h-lift);g.fill()}
function dancheong(g,x,y,w,h){g.fillStyle=DC.green;g.fillRect(x,y,w,h);g.fillStyle=DC.teal;g.fillRect(x,y+h*.2,w,h*.25);for(let i=x+4;i<x+w-4;i+=14){g.fillStyle='#e9dfc6';g.beginPath();g.arc(i+5,y+h*.55,2.4,0,7);g.fill();g.fillStyle=DC.red;g.beginPath();g.arc(i+5,y+h*.55,1.2,0,7);g.fill()}g.fillStyle=DC.blue;g.fillRect(x,y+h-2,w,2)}
function pavilion(g,cx,y,w,h,pillars,lattice){g.fillStyle='#d9cdb5';g.fillRect(cx-w/2,y,w,h);if(lattice){for(let i=0;i<pillars-1;i++){const x0=cx-w/2+i*w/(pillars-1);g.fillStyle='#e9dfc6';g.fillRect(x0+4,y+4,w/(pillars-1)-8,h-8);g.strokeStyle='rgba(120,90,60,.35)';g.lineWidth=.7;for(let k=1;k<5;k++){g.beginPath();g.moveTo(x0+4+k*(w/(pillars-1)-8)/5,y+4);g.lineTo(x0+4+k*(w/(pillars-1)-8)/5,y+h-4);g.stroke()}for(let k=1;k<4;k++){g.beginPath();g.moveTo(x0+4,y+4+k*(h-8)/4);g.lineTo(x0+w/(pillars-1)-4,y+4+k*(h-8)/4);g.stroke()}}}
 for(let i=0;i<pillars;i++){const x=cx-w/2+i*w/(pillars-1);g.fillStyle=DC.red;g.fillRect(x-3,y,6,h);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x-2,y,1.5,h)}}
const GATE2=cache(720,240,g=>{const cx=360;
 // 궁장(양옆 담)
 [[0,cx-178],[cx+178,720]].forEach(([a,b])=>{g.fillStyle=DC.stone;g.fillRect(a,162,b-a,70);g.fillStyle='#e6dfcf';g.fillRect(a,150,b-a,14);g.fillStyle=DC.roof;g.beginPath();g.moveTo(a,152);g.lineTo(b,152);g.lineTo(b,144);g.quadraticCurveTo((a+b)/2,140,a,144);g.fill();g.strokeStyle='rgba(0,0,0,.08)';for(let y=170;y<232;y+=12){g.beginPath();g.moveTo(a,y);g.lineTo(b,y);g.stroke()}for(let x=a;x<b;x+=26){g.beginPath();g.moveTo(x,162);g.lineTo(x,232);g.stroke()}});
 // 석축
 g.fillStyle=gradV(g,112,236,'#d8d1c1','#bdb5a4');g.beginPath();g.moveTo(cx-190,236);g.lineTo(cx-180,112);g.lineTo(cx+180,112);g.lineTo(cx+190,236);g.fill();
 g.strokeStyle='rgba(90,80,60,.18)';g.lineWidth=1;for(let y=122;y<236;y+=11){g.beginPath();g.moveTo(cx-186,y);g.lineTo(cx+186,y);g.stroke();for(let x=cx-180+((y/11)%2)*15;x<cx+180;x+=30){g.beginPath();g.moveTo(x,y);g.lineTo(x,y+11);g.stroke()}}
 // 홍예문 3개 (가운데가 가장 큼)
 [[-92,40],[0,50],[92,40]].forEach(([dx,w])=>{const x=cx+dx,top=w===50?162:170;g.fillStyle='#d6cfbf';g.beginPath();g.moveTo(x-w/2-6,236);g.lineTo(x-w/2-6,top+4);g.arc(x,top+4,w/2+6,Math.PI,0);g.lineTo(x+w/2+6,236);g.fill();
  g.strokeStyle='rgba(90,80,60,.3)';for(let i=0;i<9;i++){const a=Math.PI+i*Math.PI/8;g.beginPath();g.moveTo(x+Math.cos(a)*(w/2),top+4+Math.sin(a)*(w/2));g.lineTo(x+Math.cos(a)*(w/2+6),top+4+Math.sin(a)*(w/2+6));g.stroke()}
  const gr=g.createLinearGradient(0,top-w/2,0,236);gr.addColorStop(0,'#2b2622');gr.addColorStop(1,'#4a4038');g.fillStyle=gr;g.beginPath();g.moveTo(x-w/2,236);g.lineTo(x-w/2,top+4);g.arc(x,top+4,w/2,Math.PI,0);g.lineTo(x+w/2,236);g.fill();
  g.fillStyle='rgba(255,240,210,.12)';g.fillRect(x-w/2+4,top+20,w-8,236-top-20)});
 // 석축 위 여장(난간)
 g.fillStyle='#e6dfcf';g.fillRect(cx-182,104,364,10);for(let x=cx-176;x<cx+176;x+=16){g.fillStyle='#cfc7b5';g.fillRect(x,98,10,7)}
 // 아래층 누각
 pavilion(g,cx,66,250,34,9,1);dancheong(g,cx-132,58,264,10);
 hanokRoof(g,cx,26,250,34,30,6);
 // 위층
 pavilion(g,cx,8,176,20,7,1);dancheong(g,cx-94,2,188,8);
 hanokRoof(g,cx,-24,176,28,24,5);
 // 현판 (검은 바탕 금색 글씨)
 g.fillStyle='#15120f';rr(g,cx-26,6,52,18,2);g.fill();g.strokeStyle='#c7a44a';g.lineWidth=1.2;rr(g,cx-24,8,48,14,1);g.stroke();g.save();g.font='700 11px '+FONT_SERIF;g.fillStyle='#e9d29a';g.textAlign='center';g.fillText('光化門',cx,19.5);g.restore()});
const HAECHI=cache(50,52,g=>{const S0='#e4ddcd',S2='#a9a08e';g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(25,49,20,4,0,0,7);g.fill();g.fillStyle=gradV(g,34,50,'#cfc7b5',S2);g.fillRect(6,36,38,13);
 g.fillStyle=gradH(g,8,42,[[0,S2],[.5,S0],[1,S2]]);g.beginPath();g.moveTo(12,36);g.quadraticCurveTo(8,22,16,16);g.quadraticCurveTo(25,6,34,14);g.quadraticCurveTo(42,20,38,36);g.closePath();g.fill();
 g.beginPath();g.arc(25,14,10,0,7);g.fill();g.strokeStyle='rgba(80,70,55,.5)';g.lineWidth=1;for(let i=0;i<5;i++){g.beginPath();g.arc(25,14,10+i*0.2,Math.PI*1.1+i*.25,Math.PI*1.3+i*.25);g.stroke()}
 g.fillStyle='#6b6152';g.beginPath();g.arc(21,13,1.3,0,7);g.arc(29,13,1.3,0,7);g.fill();g.beginPath();g.moveTo(25,4);g.lineTo(23,0);g.lineTo(27,0);g.fill();g.strokeStyle='#6b6152';g.beginPath();g.moveTo(21,19);g.quadraticCurveTo(25,22,29,19);g.stroke()});
/* 북악산과 경복궁 지붕들 (멀리서 천천히 움직임) */
const BACKDROP=cache(1500,300,g=>{const gr=g.createLinearGradient(0,0,0,300);gr.addColorStop(0,'#8ec5f0');gr.addColorStop(1,'#dcefff');g.fillStyle=gr;g.fillRect(0,0,1500,300);
 g.fillStyle='rgba(255,255,255,.7)';[[200,60,60],[560,40,80],[1100,70,70],[1350,45,50]].forEach(([x,y,r])=>{g.beginPath();g.ellipse(x,y,r,r*.32,0,0,7);g.ellipse(x+r*.5,y-6,r*.6,r*.28,0,0,7);g.fill()});
 g.fillStyle='#9bb8a2';g.beginPath();g.moveTo(0,230);g.bezierCurveTo(300,170,520,60,760,40);g.bezierCurveTo(900,30,1000,90,1150,120);g.bezierCurveTo(1300,150,1420,190,1500,200);g.lineTo(1500,300);g.lineTo(0,300);g.fill();
 g.fillStyle='#86a68f';for(let i=0;i<40;i++){const x=i*38+10,y=150+Math.sin(i*.7)*30+(Math.abs(i-20)*3);g.beginPath();g.arc(x,y,16,0,7);g.fill()}
 g.fillStyle='#7a9a84';g.beginPath();g.moveTo(0,260);g.bezierCurveTo(400,210,700,200,1000,215);g.bezierCurveTo(1200,222,1400,230,1500,240);g.lineTo(1500,300);g.lineTo(0,300);g.fill();
 // 경복궁 안쪽 지붕(흥례문·근정전·경회루)
 const roof=(cx,y,w,h)=>{g.fillStyle='#55565c';g.beginPath();g.moveTo(cx-w/2-12,y+h);g.quadraticCurveTo(cx-w/2,y+h*.4,cx-w*.3,y);g.lineTo(cx+w*.3,y);g.quadraticCurveTo(cx+w/2,y+h*.4,cx+w/2+12,y+h);g.quadraticCurveTo(cx,y+h+4,cx-w/2-12,y+h);g.fill();g.fillStyle='#3f7f72';g.fillRect(cx-w/2+6,y+h,w-12,4);g.fillStyle='#8e3b2e';for(let x=cx-w/2+10;x<cx+w/2-8;x+=12)g.fillRect(x,y+h+4,3,8)};
 roof(750,228,170,26);roof(750,200,110,20);roof(750,182,70,14);roof(470,246,110,18);roof(1040,246,110,18);
 g.fillStyle='#8a9a8e';g.fillRect(0,272,1500,28)});
