/* ───────── 광장 새 단장: 자세한 동상 · 미래형 호수 · 가로등 ───────── */
function gradV(g,y0,y1,c0,c1){const gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,c0);gr.addColorStop(1,c1);return gr}
function gradH(g,x0,x1,stops){const gr=g.createLinearGradient(x0,0,x1,0);stops.forEach(([o,c])=>gr.addColorStop(o,c));return gr}
/* 세종대왕 동상 (앉은 모습 · 익선관 · 곤룡포 · 책) */
const SEJONG2=cache(170,215,g=>{const cx=85;
 // 받침 3단
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(cx,210,82,6,0,0,7);g.fill();
 g.fillStyle=gradV(g,176,210,'#d9d3c7','#bfb8aa');g.fillRect(4,178,162,30);g.fillStyle='#cfc8bb';g.fillRect(4,178,162,4);for(let i=0;i<3;i++){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(4,186+i*7,162,1.2)}
 g.fillStyle=gradV(g,140,178,'#b8b0a1','#9e968a');g.fillRect(20,142,130,36);g.fillStyle='#c9c1b2';g.fillRect(16,138,138,6);
 g.fillStyle='#4e463a';rr(g,cx-28,150,56,18,2);g.fill();g.fillStyle=gradH(g,cx-26,cx+26,[[0,'#b98e34'],[.5,'#f0d27a'],[1,'#b98e34']]);txt(g,'세종대왕',cx,163.5,11,'#e7c873',800);
 g.fillStyle='rgba(255,255,255,.18)';txt(g,'ㄱ ㄴ ㄷ',cx-50,164,8,'rgba(70,60,50,.45)',700);txt(g,'ㅏ ㅑ ㅓ',cx+50,164,8,'rgba(70,60,50,.45)',700);
 g.fillStyle='#ada596';g.fillRect(34,130,102,10);g.fillStyle='#c3bbac';g.fillRect(30,127,110,4);
 const G0='#8a6420',G1='#b88a2e',G2='#d9ae4c',G3='#f2d27c';
 // 어좌(옥좌) 등받이
 g.fillStyle=gradV(g,22,130,G1,G0);rr(g,cx-42,30,84,98,10);g.fill();g.fillStyle=G2;rr(g,cx-42,24,84,12,6);g.fill();
 g.fillStyle=G0;for(let i=-2;i<=2;i++)g.fillRect(cx+i*14-1,40,2,62);g.fillStyle=G3;g.globalAlpha=.35;g.fillRect(cx-40,26,80,3);g.globalAlpha=1;
 g.fillStyle=gradV(g,78,130,G1,G0);rr(g,cx-52,78,18,50,6);g.fill();rr(g,cx+34,78,18,50,6);g.fill();g.fillStyle=G2;rr(g,cx-54,74,22,8,4);g.fill();rr(g,cx+32,74,22,8,4);g.fill();
 // 곤룡포: 무릎·다리 주름
 g.fillStyle=gradV(g,86,130,G2,G1);g.beginPath();g.moveTo(cx-36,92);g.quadraticCurveTo(cx-44,124,cx-38,128);g.lineTo(cx+38,128);g.quadraticCurveTo(cx+44,124,cx+36,92);g.closePath();g.fill();
 g.strokeStyle='rgba(120,80,20,.5)';g.lineWidth=1.2;[[-20,96,-24,126],[-6,98,-8,127],[8,98,8,127],[22,96,26,126]].forEach(([a,b,c,d])=>{g.beginPath();g.moveTo(cx+a,b);g.quadraticCurveTo(cx+(a+c)/2+2,(b+d)/2,cx+c,d);g.stroke()});
 g.fillStyle=G0;rr(g,cx-24,124,18,7,3);g.fill();rr(g,cx+6,124,18,7,3);g.fill();
 // 몸통
 g.fillStyle=gradH(g,cx-30,cx+30,[[0,G1],[.45,G3],[1,G1]]);g.beginPath();g.moveTo(cx-30,96);g.lineTo(cx-26,52);g.quadraticCurveTo(cx,40,cx+26,52);g.lineTo(cx+30,96);g.closePath();g.fill();
 g.strokeStyle='rgba(110,75,20,.55)';g.lineWidth=1.3;g.beginPath();g.moveTo(cx-10,50);g.lineTo(cx+4,80);g.stroke();
 // 흉배(용 문양)
 g.fillStyle=G0;g.beginPath();g.arc(cx,68,10,0,7);g.fill();g.fillStyle=G3;g.beginPath();g.arc(cx,68,8,0,7);g.fill();g.strokeStyle=G0;g.lineWidth=1.4;g.beginPath();g.moveTo(cx-5,72);g.quadraticCurveTo(cx-6,63,cx,63);g.quadraticCurveTo(cx+6,63,cx+4,69);g.quadraticCurveTo(cx+1,73,cx-2,69);g.stroke();
 // 옥대
 g.fillStyle=G0;rr(g,cx-30,86,60,6,2);g.fill();for(let i=-2;i<=2;i++){g.fillStyle=G3;g.fillRect(cx+i*11-2,87,4,4)}
 // 왼손: 책
 g.fillStyle=G1;g.beginPath();g.ellipse(cx-28,80,6,12,.4,0,7);g.fill();g.fillStyle=gradV(g,88,104,'#f0d890',G1);rr(g,cx-38,90,24,14,2);g.fill();g.strokeStyle=G0;g.lineWidth=1;g.strokeRect(cx-38,90,24,14);g.beginPath();g.moveTo(cx-26,90);g.lineTo(cx-26,104);g.stroke();for(let i=0;i<3;i++){g.fillStyle='rgba(110,75,20,.45)';g.fillRect(cx-36,93+i*3.5,8,1);g.fillRect(cx-24,93+i*3.5,8,1)}
 g.fillStyle=G2;g.beginPath();g.arc(cx-27,92,4,0,7);g.fill();
 // 오른손: 들어 올림
 g.fillStyle=G1;g.beginPath();g.moveTo(cx+24,56);g.quadraticCurveTo(cx+36,66,cx+30,78);g.lineTo(cx+22,74);g.quadraticCurveTo(cx+26,66,cx+20,60);g.fill();
 g.fillStyle=G2;g.beginPath();g.ellipse(cx+28,60,4.5,7,-.3,0,7);g.fill();g.strokeStyle='rgba(110,75,20,.5)';g.lineWidth=.8;for(let i=0;i<3;i++){g.beginPath();g.moveTo(cx+25+i*2,55);g.lineTo(cx+25.5+i*2,59);g.stroke()}
 // 얼굴
 g.fillStyle=gradH(g,cx-12,cx+12,[[0,G2],[.5,G3],[1,G2]]);g.beginPath();g.ellipse(cx,36,11,13,0,0,7);g.fill();
 g.fillStyle=G1;g.beginPath();g.ellipse(cx-11,37,2.5,4,0,0,7);g.ellipse(cx+11,37,2.5,4,0,0,7);g.fill();
 g.strokeStyle=G0;g.lineWidth=1.3;g.beginPath();g.moveTo(cx-6,34);g.lineTo(cx-2,34);g.moveTo(cx+2,34);g.lineTo(cx+6,34);g.stroke();g.beginPath();g.moveTo(cx-6,30.5);g.quadraticCurveTo(cx-4,29,cx-1.5,30.5);g.moveTo(cx+1.5,30.5);g.quadraticCurveTo(cx+4,29,cx+6,30.5);g.stroke();
 g.fillStyle=G0;g.beginPath();g.moveTo(cx-5,42);g.quadraticCurveTo(cx,44,cx+5,42);g.quadraticCurveTo(cx+3,54,cx,55);g.quadraticCurveTo(cx-3,54,cx-5,42);g.fill();g.strokeStyle=G0;g.lineWidth=1.2;g.beginPath();g.moveTo(cx-6,41);g.quadraticCurveTo(cx-9,44,cx-10,42);g.moveTo(cx+6,41);g.quadraticCurveTo(cx+9,44,cx+10,42);g.stroke();
 // 익선관
 g.fillStyle=gradV(g,14,30,'#6e4f18',G0);g.beginPath();g.moveTo(cx-12,29);g.quadraticCurveTo(cx-13,17,cx,15);g.quadraticCurveTo(cx+13,17,cx+12,29);g.closePath();g.fill();g.fillStyle=G0;rr(g,cx-13,26,26,5,2);g.fill();
 g.fillStyle='#6e4f18';g.beginPath();g.ellipse(cx-10,14,5,3.2,-.7,0,7);g.ellipse(cx+10,14,5,3.2,.7,0,7);g.fill();g.fillStyle=G3;g.globalAlpha=.5;g.fillRect(cx-6,18,4,2);g.globalAlpha=1;
});
/* 이순신 장군 동상 (갑옷 · 투구 · 긴 칼) + 거북선 */
const YISUN2=cache(110,260,g=>{const cx=55;const B0='#243630',B1='#35504a',B2='#4d6c63',B3='#7d9a8f';
 g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(cx,256,52,5,0,0,7);g.fill();
 g.fillStyle=gradV(g,228,256,'#d2ccc0','#b5ae9f');g.fillRect(4,230,102,24);g.fillStyle='#ccc5b7';g.fillRect(4,230,102,4);
 g.fillStyle=gradH(g,16,94,[[0,'#a39b8d'],[.5,'#bdb5a6'],[1,'#a39b8d']]);g.fillRect(16,120,78,110);g.fillStyle='#c8c0b1';g.fillRect(12,114,86,8);g.fillRect(12,222,86,8);
 g.strokeStyle='rgba(0,0,0,.08)';g.lineWidth=1;for(let i=0;i<6;i++){g.beginPath();g.moveTo(24+i*13,128);g.lineTo(24+i*13,216);g.stroke()}
 g.fillStyle='#4e463a';rr(g,cx-22,160,44,30,2);g.fill();txt(g,'충무공',cx,173,9,'#e7c873',800);txt(g,'이순신',cx,185,9,'#e7c873',800);
 // 발·다리
 g.fillStyle=B0;rr(g,cx-12,100,9,16,2);g.fill();rr(g,cx+3,100,9,16,2);g.fill();g.fillStyle=B1;rr(g,cx-14,110,12,5,2);g.fill();rr(g,cx+2,110,12,5,2);g.fill();
 // 망토
 g.fillStyle=gradV(g,34,108,B1,B0);g.beginPath();g.moveTo(cx-18,36);g.quadraticCurveTo(cx-30,70,cx-26,108);g.lineTo(cx+26,108);g.quadraticCurveTo(cx+30,70,cx+18,36);g.closePath();g.fill();
 // 갑옷 치마(비늘)
 g.fillStyle=gradH(g,cx-20,cx+20,[[0,B1],[.5,B3],[1,B1]]);g.beginPath();g.moveTo(cx-17,72);g.lineTo(cx-22,104);g.lineTo(cx+22,104);g.lineTo(cx+17,72);g.closePath();g.fill();
 g.strokeStyle='rgba(20,30,26,.55)';g.lineWidth=.9;for(let r=0;r<4;r++){const yy=78+r*7;for(let i=-3;i<=3;i++){g.beginPath();g.arc(cx+i*5.6,yy,2.8,0,Math.PI);g.stroke()}}
 // 몸통 갑옷
 g.fillStyle=gradH(g,cx-17,cx+17,[[0,B1],[.5,B3],[1,B1]]);g.beginPath();g.moveTo(cx-17,74);g.lineTo(cx-15,40);g.quadraticCurveTo(cx,34,cx+15,40);g.lineTo(cx+17,74);g.closePath();g.fill();
 for(let r=0;r<5;r++){g.fillStyle='rgba(20,30,26,.35)';g.fillRect(cx-15,46+r*5.6,30,1.2)}g.fillStyle=B0;g.fillRect(cx-17,70,34,5);g.fillStyle='#c7a44a';g.fillRect(cx-3,70.5,6,4);
 // 어깨 갑옷
 g.fillStyle=B2;g.beginPath();g.ellipse(cx-18,44,8,6,-.3,0,7);g.ellipse(cx+18,44,8,6,.3,0,7);g.fill();g.strokeStyle='rgba(20,30,26,.5)';g.lineWidth=.8;for(let i=0;i<2;i++){g.beginPath();g.arc(cx-18,46+i*3,6,0,Math.PI);g.stroke();g.beginPath();g.arc(cx+18,46+i*3,6,0,Math.PI);g.stroke()}
 // 팔: 왼팔 내림, 오른손 칼
 g.fillStyle=B1;rr(g,cx-25,44,8,26,3);g.fill();g.fillStyle=B3;g.beginPath();g.arc(cx-21,71,3.6,0,7);g.fill();
 g.fillStyle=B1;rr(g,cx+17,44,8,22,3);g.fill();
 g.fillStyle='#9fb5ad';g.fillRect(cx+20,70,3,40);g.fillStyle='#c9dad3';g.fillRect(cx+20.5,72,1,36);g.fillStyle=B0;g.fillRect(cx+15,66,13,3.5);g.fillStyle=B1;g.fillRect(cx+19.5,50,4,17);g.fillStyle='#c7a44a';g.beginPath();g.arc(cx+21.5,49,2.3,0,7);g.fill();
 g.fillStyle=B3;g.beginPath();g.arc(cx+21.5,62,3.8,0,7);g.fill();
 // 얼굴·수염
 g.fillStyle=gradH(g,cx-9,cx+9,[[0,B2],[.5,B3],[1,B2]]);g.beginPath();g.ellipse(cx,28,8.5,10,0,0,7);g.fill();
 g.strokeStyle=B0;g.lineWidth=1.2;g.beginPath();g.moveTo(cx-5,26);g.lineTo(cx-1.5,26.5);g.moveTo(cx+1.5,26.5);g.lineTo(cx+5,26);g.stroke();g.beginPath();g.moveTo(cx-5,23);g.lineTo(cx-1,24);g.moveTo(cx+1,24);g.lineTo(cx+5,23);g.stroke();
 g.fillStyle=B0;g.beginPath();g.moveTo(cx-5,32);g.quadraticCurveTo(cx,30,cx+5,32);g.quadraticCurveTo(cx+2,34,cx,33.5);g.quadraticCurveTo(cx-2,34,cx-5,32);g.fill();g.beginPath();g.moveTo(cx-2.5,35);g.quadraticCurveTo(cx,42,cx+2.5,35);g.fill();
 // 투구
 g.fillStyle=gradV(g,10,26,B2,B0);g.beginPath();g.moveTo(cx-10,25);g.quadraticCurveTo(cx-11,12,cx,10);g.quadraticCurveTo(cx+11,12,cx+10,25);g.closePath();g.fill();
 g.fillStyle=B0;g.beginPath();g.moveTo(cx-12,24);g.lineTo(cx+12,24);g.lineTo(cx+10,28);g.lineTo(cx-10,28);g.fill();g.beginPath();g.moveTo(cx-10,26);g.lineTo(cx-13,37);g.lineTo(cx-8,35);g.closePath();g.moveTo(cx+10,26);g.lineTo(cx+13,37);g.lineTo(cx+8,35);g.closePath();g.fill();
 g.fillStyle='#c7a44a';g.fillRect(cx-1,2,2,9);g.beginPath();g.arc(cx,2,2.2,0,7);g.fill();g.fillStyle='#8e2b2b';g.beginPath();g.moveTo(cx,4);g.quadraticCurveTo(cx+8,0,cx+10,6);g.quadraticCurveTo(cx+5,5,cx,7);g.fill();
});
const TURTLE=cache(120,56,g=>{const W='#3f5a52',D='#2a3d37',L='#6f8e84';g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(60,52,52,4,0,0,7);g.fill();
 g.fillStyle='#bdb5a6';rr(g,8,40,104,12,3);g.fill();
 g.fillStyle=gradV(g,22,42,L,D);g.beginPath();g.moveTo(10,40);g.quadraticCurveTo(14,26,36,22);g.lineTo(88,22);g.quadraticCurveTo(106,26,110,40);g.closePath();g.fill();
 g.fillStyle=W;g.beginPath();g.moveTo(20,26);g.quadraticCurveTo(60,6,100,26);g.closePath();g.fill();g.fillStyle='#c7a44a';for(let i=0;i<12;i++){const x=26+i*6.2,y=24-Math.sin((i/11)*Math.PI)*10;g.beginPath();g.moveTo(x,y);g.lineTo(x+1.5,y-4);g.lineTo(x+3,y);g.fill()}
 g.fillStyle=D;g.beginPath();g.moveTo(104,30);g.quadraticCurveTo(118,22,116,14);g.quadraticCurveTo(110,18,102,26);g.fill();g.fillStyle='#c7a44a';g.beginPath();g.arc(113,17,1.6,0,7);g.fill();
 g.strokeStyle=D;g.lineWidth=1.6;for(let i=0;i<8;i++){g.beginPath();g.moveTo(24+i*10,38);g.lineTo(20+i*10,48);g.stroke()}txt(g,'거북선',60,36,8,'#e7c873',800)});
const NEOL=cache(26,100,g=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(13,97,9,2.5,0,0,7);g.fill();g.fillStyle=gradH(g,10,16,[[0,'#cfd6de'],[.5,'#ffffff'],[1,'#aeb7c2']]);g.fillRect(11.5,16,3,80);g.fillStyle='#e9eef3';rr(g,7,92,12,5,2);g.fill();
 g.strokeStyle='#7fe8ff';g.lineWidth=2.6;g.beginPath();g.ellipse(13,14,9,4,0,0,7);g.stroke();g.strokeStyle='rgba(127,232,255,.35)';g.lineWidth=6;g.beginPath();g.ellipse(13,14,9,4,0,0,7);g.stroke();g.fillStyle='#e8fbff';g.beginPath();g.arc(13,14,2.5,0,7);g.fill()});
const LAKE={x:500,y:1062,rx:188,ry:92};
function drawLakeGround(g){const {x,y,rx,ry}=LAKE;
 g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(x,y+8,rx+22,ry+20,0,0,7);g.fill();
 g.fillStyle=gradV(g,y-ry-18,y+ry+18,'#eef1f4','#cdd3d9');g.beginPath();g.ellipse(x,y,rx+18,ry+16,0,0,7);g.fill();
 g.strokeStyle='#ffffff';g.lineWidth=2;g.beginPath();g.ellipse(x,y,rx+17,ry+15,0,Math.PI,2*Math.PI);g.stroke();
 g.strokeStyle='rgba(127,232,255,.45)';g.lineWidth=9;g.beginPath();g.ellipse(x,y,rx+4,ry+4,0,0,7);g.stroke();g.strokeStyle='#7fe8ff';g.lineWidth=2.5;g.beginPath();g.ellipse(x,y,rx+4,ry+4,0,0,7);g.stroke();
 const wg=g.createRadialGradient(x,y-20,10,x,y,rx);wg.addColorStop(0,'#5fd0e6');wg.addColorStop(.55,'#2b8fb3');wg.addColorStop(1,'#1d5f86');g.fillStyle=wg;g.beginPath();g.ellipse(x,y,rx,ry,0,0,7);g.fill();
 g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.ellipse(x-60,y-40,70,14,-.12,0,7);g.fill();
 // 가운데 섬
 g.fillStyle='rgba(0,0,0,.15)';g.beginPath();g.ellipse(x,y+6,42,17,0,0,7);g.fill();g.fillStyle=gradV(g,y-16,y+16,'#f4f6f8','#c9d0d7');g.beginPath();g.ellipse(x,y,40,16,0,0,7);g.fill();
 g.strokeStyle='#7fe8ff';g.lineWidth=2;g.beginPath();g.ellipse(x,y,32,12,0,0,7);g.stroke();
 // 바닥 빛줄(가운데 길)
 for(let yy=360;yy<1870;yy+=40){if(yy>y-ry-24&&yy<y+ry+24)continue;g.fillStyle='rgba(127,232,255,.55)';g.fillRect(498,yy,4,20)}
 txt(g,'빛의 호수',x,y+ry+34,13,'rgba(60,80,100,.55)',800)}
function lakeFx(L,t){const {x,y,rx,ry}=LAKE;const [sx,sy]=w2s(x,y);if(sy<-300||sy>H+300)return;
 // 물결 (바닥 위)
 g.save();g.beginPath();g.ellipse(sx,sy,rx*SC,ry*SC,0,0,7);g.clip();for(let k=0;k<4;k++){const ph=((t*.25+k/4)%1);g.strokeStyle=`rgba(255,255,255,${.35*(1-ph)})`;g.lineWidth=1.5*SC;g.beginPath();g.ellipse(sx,sy,(44+ph*150)*SC,(18+ph*70)*SC,0,0,7);g.stroke()}
 for(let i=0;i<14;i++){const a=i*2.4+t*.3,r=.35+.55*((i*37)%10)/10;g.fillStyle=`rgba(230,250,255,${.25+.25*Math.sin(t*2+i)})`;g.beginPath();g.ellipse(sx+Math.cos(a)*rx*r*SC,sy+Math.sin(a)*ry*r*SC,6*SC,1.6*SC,0,0,7);g.fill()}g.restore();
 // 가운데 빛 분수 (사람과 앞뒤가 맞게)
 L.push({y:y,f:()=>{const [cx,cy]=w2s(x,y);const hh=(70+10*Math.sin(t*2.2))*SC;const gr=g.createLinearGradient(0,cy-hh,0,cy);gr.addColorStop(0,'rgba(127,232,255,0)');gr.addColorStop(.35,'rgba(160,240,255,.55)');gr.addColorStop(1,'rgba(230,252,255,.9)');
  g.fillStyle=gr;g.beginPath();g.moveTo(cx-6*SC,cy);g.quadraticCurveTo(cx-2*SC,cy-hh*.6,cx,cy-hh);g.quadraticCurveTo(cx+2*SC,cy-hh*.6,cx+6*SC,cy);g.fill();
  for(let i=0;i<8;i++){const a=i/8*Math.PI*2+t*.6,r=26*SC;const px=cx+Math.cos(a)*r,py=cy+Math.sin(a)*r*.38;const h2=(26+8*Math.sin(t*3+i))*SC;g.strokeStyle='rgba(200,246,255,.75)';g.lineWidth=2*SC;g.beginPath();g.moveTo(px,py);g.quadraticCurveTo(px+(px-cx)*.25,py-h2,px+(px-cx)*.45,py-h2*.4);g.stroke()}
  for(let i=0;i<10;i++){const a=t*.7+i*.63,rr2=(54+((i*13)%20))*SC;const px=cx+Math.cos(a)*rr2,py=cy-40*SC-Math.sin(t*1.3+i)*20*SC+Math.sin(a)*8*SC;g.fillStyle=`rgba(180,245,255,${.45+.35*Math.sin(t*3+i)})`;g.beginPath();g.arc(px,py,2.4*SC,0,7);g.fill()}
  const hg=g.createRadialGradient(cx,cy-20*SC,2,cx,cy-20*SC,70*SC);hg.addColorStop(0,'rgba(127,232,255,.28)');hg.addColorStop(1,'rgba(127,232,255,0)');g.fillStyle=hg;g.fillRect(cx-80*SC,cy-100*SC,160*SC,110*SC)}})}
