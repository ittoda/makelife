/* ───────── 유럽식 분수 정원 (트라팔가·나보나·베르사유 느낌) ───────── */
function seShape(g,cx,cy,a,b,n){g.beginPath();for(let i=0;i<=72;i++){const t=i/72*Math.PI*2,c=Math.cos(t),s=Math.sin(t);const x=cx+a*Math.sign(c)*Math.pow(Math.abs(c),2/n),y=cy+b*Math.sign(s)*Math.pow(Math.abs(s),2/n);i?g.lineTo(x,y):g.moveTo(x,y)}g.closePath()}
function drawLakeGround(g){const {x,y,rx,ry}=LAKE;
 // 둥근 박석 광장(성 베드로 광장처럼 동심원 + 방사선)
 for(let k=6;k>=0;k--){g.fillStyle=k%2?'#e2dccf':'#d6cfc0';g.beginPath();g.ellipse(x,y+6,rx+70+k*16,ry+44+k*9,0,0,7);g.fill()}
 g.strokeStyle='rgba(150,140,120,.35)';g.lineWidth=1;for(let i=0;i<32;i++){const t=i/32*Math.PI*2;g.beginPath();g.moveTo(x+Math.cos(t)*(rx+40),y+6+Math.sin(t)*(ry+26));g.lineTo(x+Math.cos(t)*(rx+166),y+6+Math.sin(t)*(ry+98));g.stroke()}
 g.strokeStyle='#c9b98f';g.lineWidth=3;g.beginPath();g.ellipse(x,y+6,rx+118,ry+70,0,0,7);g.stroke();
 // 그림자와 바깥 테두리(대리석 난간)
 g.fillStyle='rgba(0,0,0,.16)';seShape(g,x,y+9,rx+20,ry+15,3.6);g.fill();
 g.fillStyle=gradV(g,y-ry-20,y+ry+20,'#f7f3ea','#d9d1c0');seShape(g,x,y,rx+20,ry+15,3.6);g.fill();
 g.strokeStyle='#bfb49c';g.lineWidth=1.6;seShape(g,x,y,rx+20,ry+15,3.6);g.stroke();
 g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=1.5;seShape(g,x,y-1.5,rx+16,ry+11,3.6);g.stroke();
 g.fillStyle='#cfc4ad';seShape(g,x,y+2,rx+6,ry+5,3.6);g.fill();
 // 물
 const wg=g.createLinearGradient(0,y-ry,0,y+ry);wg.addColorStop(0,'#2f7f9a');wg.addColorStop(.5,'#4aa3bd');wg.addColorStop(1,'#2a6f8a');g.fillStyle=wg;seShape(g,x,y+2,rx,ry,3.6);g.fill();
 g.save();seShape(g,x,y+2,rx,ry,3.6);g.clip();g.strokeStyle='rgba(255,255,255,.07)';g.lineWidth=1;for(let i=-rx;i<rx;i+=18){g.beginPath();g.moveTo(x+i,y-ry);g.lineTo(x+i,y+ry+4);g.stroke()}for(let j=-ry;j<ry;j+=12){g.beginPath();g.moveTo(x-rx,y+j);g.lineTo(x+rx,y+j);g.stroke()}
 g.fillStyle='rgba(255,255,255,.16)';g.beginPath();g.ellipse(x-70,y-38,80,12,-.08,0,7);g.fill();g.fillStyle='rgba(255,255,255,.08)';g.beginPath();g.ellipse(x+80,y+30,70,10,.1,0,7);g.fill();g.restore();
 // 가운데 팔각 받침(물속)
 g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(x,y+10,48,18,0,0,7);g.fill();
 g.fillStyle=gradV(g,y-14,y+16,'#f3eee2','#cbbfa6');seShape(g,x,y+2,46,17,2.6);g.fill();g.strokeStyle='#b5a888';g.lineWidth=1.2;seShape(g,x,y+2,46,17,2.6);g.stroke();
 g.fillStyle='#3f93ad';seShape(g,x,y+1,38,13,2.6);g.fill();
 // 가운데 길 장식 줄
 for(let yy=360;yy<1870;yy+=40){if(yy>y-ry-140&&yy<y+ry+110)continue;g.fillStyle='rgba(201,185,143,.6)';g.fillRect(497,yy,6,20)}
 txt(g,'광화문 분수 정원',x,y+ry+62,13,'rgba(110,95,70,.65)',800)}
/* 가운데 3단 분수 */
const FOUNT=cache(130,200,g=>{const cx=65;const S0='#efe9dc',S1='#d8cfbc',S2='#b9ad93';
 g.fillStyle=gradH(g,cx-20,cx+20,[[0,S2],[.5,S0],[1,S2]]);g.beginPath();g.moveTo(cx-18,196);g.lineTo(cx-14,150);g.lineTo(cx+14,150);g.lineTo(cx+18,196);g.fill();
 for(let i=0;i<3;i++){g.fillStyle='rgba(0,0,0,.07)';g.fillRect(cx-16+i*2,160+i*12,32-i*4,1.5)}
 // 큰 그릇
 g.fillStyle=gradV(g,132,156,S1,S2);g.beginPath();g.ellipse(cx,140,56,14,0,0,Math.PI);g.quadraticCurveTo(cx-30,166,cx,160);g.quadraticCurveTo(cx+30,166,cx+56,140);g.fill();
 g.fillStyle=S0;g.beginPath();g.ellipse(cx,140,56,12,0,0,7);g.fill();g.fillStyle='#5cb2c9';g.beginPath();g.ellipse(cx,140,50,9,0,0,7);g.fill();g.strokeStyle=S2;g.lineWidth=1;g.beginPath();g.ellipse(cx,140,56,12,0,0,7);g.stroke();
 for(let i=0;i<10;i++){const t=i/10*Math.PI;g.fillStyle='rgba(0,0,0,.08)';g.fillRect(cx+Math.cos(t)*48-1,146+Math.sin(t)*6,2,8)}
 // 기둥
 g.fillStyle=gradH(g,cx-9,cx+9,[[0,S2],[.5,S0],[1,S2]]);g.fillRect(cx-7,86,14,52);g.fillStyle=S1;g.fillRect(cx-10,84,20,5);g.fillRect(cx-10,132,20,5);
 for(let i=0;i<3;i++){g.fillStyle='rgba(0,0,0,.08)';g.fillRect(cx-5+i*4,90,1.5,40)}
 // 작은 그릇
 g.fillStyle=gradV(g,72,90,S1,S2);g.beginPath();g.ellipse(cx,76,32,8,0,0,Math.PI);g.quadraticCurveTo(cx-16,94,cx,90);g.quadraticCurveTo(cx+16,94,cx+32,76);g.fill();
 g.fillStyle=S0;g.beginPath();g.ellipse(cx,76,32,7,0,0,7);g.fill();g.fillStyle='#5cb2c9';g.beginPath();g.ellipse(cx,76,27,5,0,0,7);g.fill();
 // 꼭대기
 g.fillStyle=gradH(g,cx-5,cx+5,[[0,S2],[.5,S0],[1,S2]]);g.fillRect(cx-4,44,8,32);g.fillStyle=S1;g.beginPath();g.ellipse(cx,44,9,3,0,0,7);g.fill();
 g.fillStyle=gradH(g,cx-8,cx+8,[[0,S2],[.5,'#fbf8f1'],[1,S2]]);g.beginPath();g.moveTo(cx,22);g.quadraticCurveTo(cx+9,32,cx+6,42);g.lineTo(cx-6,42);g.quadraticCurveTo(cx-9,32,cx,22);g.fill();
 g.strokeStyle='rgba(0,0,0,.1)';g.lineWidth=.8;for(let i=0;i<4;i++){g.beginPath();g.moveTo(cx-6+i*1,27+i*4);g.lineTo(cx+6-i*1,27+i*4);g.stroke()}
});
/* 돌고래 분수 조각 */
const DOLPHIN=cache(44,40,g=>{const S0='#efe9dc',S2='#b9ad93';g.fillStyle=gradV(g,22,40,'#e2dac8',S2);rr(g,8,26,28,13,3);g.fill();
 g.fillStyle=gradH(g,8,36,[[0,S2],[.5,S0],[1,S2]]);g.beginPath();g.moveTo(14,28);g.quadraticCurveTo(6,12,18,6);g.quadraticCurveTo(30,2,32,12);g.quadraticCurveTo(28,10,24,14);g.quadraticCurveTo(20,20,24,28);g.closePath();g.fill();
 g.beginPath();g.moveTo(31,10);g.lineTo(38,8);g.lineTo(33,14);g.fill();g.fillStyle='#4a4030';g.beginPath();g.arc(27,9,1,0,7);g.fill();g.beginPath();g.moveTo(14,8);g.lineTo(10,2);g.lineTo(17,6);g.fill()});
/* 돌 화분(꽃) */
const URN=cache(34,50,g=>{const S0='#efe9dc',S2='#b9ad93';g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(17,48,12,3,0,0,7);g.fill();
 g.fillStyle=gradH(g,8,26,[[0,S2],[.5,S0],[1,S2]]);g.fillRect(10,38,14,10);g.fillRect(13,30,8,9);g.beginPath();g.moveTo(4,18);g.lineTo(30,18);g.quadraticCurveTo(28,32,17,32);g.quadraticCurveTo(6,32,4,18);g.fill();g.fillStyle='#d8cfbc';g.fillRect(3,16,28,4);
 const C=['#e84a5f','#ffd166','#ff9fb8','#ffffff','#c084fc'];g.fillStyle='#4f9148';for(let i=0;i<7;i++){g.beginPath();g.ellipse(7+i*3.4,13-(i%2)*3,3,5,i,0,7);g.fill()}for(let i=0;i<9;i++){g.fillStyle=C[i%5];g.beginPath();g.arc(6+i*2.8,9-((i*7)%4)*1.6,2.2,0,7);g.fill()}});
/* 고전 가로등 */
const CLAMP=cache(28,110,g=>{g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(14,107,10,3,0,0,7);g.fill();g.fillStyle='#2b2d31';g.fillRect(8,96,12,10);g.fillRect(12.5,34,3,64);g.fillRect(10,60,8,3);g.fillRect(9,92,10,4);
 g.beginPath();g.moveTo(6,34);g.lineTo(22,34);g.lineTo(19,30);g.lineTo(9,30);g.fill();g.fillStyle='#fff2c4';g.beginPath();g.moveTo(8,30);g.lineTo(20,30);g.lineTo(22,14);g.lineTo(6,14);g.closePath();g.fill();g.strokeStyle='#2b2d31';g.lineWidth=1.6;g.stroke();g.beginPath();g.moveTo(14,14);g.lineTo(14,30);g.stroke();
 g.fillStyle='#2b2d31';g.beginPath();g.moveTo(4,14);g.lineTo(24,14);g.lineTo(14,6);g.closePath();g.fill();g.beginPath();g.arc(14,5,2,0,7);g.fill()});
function lakeFx(L,t){const {x,y,rx,ry}=LAKE;const [sx,sy]=w2s(x,y);if(sy<-320||sy>H+320)return;
 g.save();seShape(g,sx,sy+2*SC,rx*SC,ry*SC,3.6);g.clip();
 for(let k=0;k<3;k++){const ph=((t*.22+k/3)%1);g.strokeStyle=`rgba(255,255,255,${.3*(1-ph)})`;g.lineWidth=1.3*SC;g.beginPath();g.ellipse(sx,sy+4*SC,(52+ph*120)*SC,(20+ph*52)*SC,0,0,7);g.stroke()}
 for(let i=0;i<16;i++){const a=i*2.4+t*.25,r=.3+.6*((i*37)%10)/10;g.fillStyle=`rgba(235,250,255,${.2+.22*Math.sin(t*2+i)})`;g.beginPath();g.ellipse(sx+Math.cos(a)*rx*r*SC,sy+Math.sin(a)*ry*r*SC,7*SC,1.5*SC,0,0,7);g.fill()}
 // 돌고래 물줄기 (가운데로)
 const SP=[[x-rx+18,y],[x+rx-18,y],[x,y-ry+8],[x,y+ry-6]];SP.forEach(([px,py],i)=>{const [a,b]=w2s(px,py-14);const [c2,d]=w2s(x+(px-x)*.32,y+(py-y)*.32);g.strokeStyle='rgba(225,248,255,.8)';g.lineWidth=2.2*SC;g.setLineDash([6*SC,4*SC]);g.lineDashOffset=-t*40;g.beginPath();g.moveTo(a,b);g.quadraticCurveTo((a+c2)/2,Math.min(b,d)-34*SC,c2,d);g.stroke();g.setLineDash([])});
 g.restore();
 // 돌고래 조각 (앞뒤 맞추기)
 [[x-rx+18,y],[x+rx-18,y],[x,y-ry+8],[x,y+ry-6]].forEach(([px,py],i)=>L.push({y:py+2,f:()=>{const [a,b]=w2s(px,py);g.save();g.translate(a,b);if(px>x)g.scale(-1,1);g.drawImage(DOLPHIN,-22*SC,-36*SC,44*SC,40*SC);g.restore()}}));
 // 가운데 3단 분수 + 흐르는 물
 L.push({y:y+4,f:()=>{const [cx,cy]=w2s(x,y+4);const w=130*SC,h=200*SC;g.drawImage(FOUNT,cx-w/2,cy-h+4*SC,w,h);const top=cy-h+4*SC;
  const sheet=(yy,rw,len)=>{for(let s=-1;s<=1;s+=2){const gr=g.createLinearGradient(0,yy,0,yy+len);gr.addColorStop(0,'rgba(220,246,255,.85)');gr.addColorStop(1,'rgba(220,246,255,.15)');g.fillStyle=gr;g.beginPath();g.moveTo(cx+s*rw,yy);g.quadraticCurveTo(cx+s*(rw+5*SC),yy+len*.5,cx+s*(rw+3*SC),yy+len);g.lineTo(cx+s*(rw-5*SC),yy+len);g.quadraticCurveTo(cx+s*(rw-2*SC),yy+len*.5,cx+s*(rw-4*SC),yy);g.fill()}
   g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=1*SC;for(let k=0;k<6;k++){const xx=cx-rw+(k+.5)*(2*rw/6),ph=(t*1.6+k*.3)%1;g.beginPath();g.moveTo(xx,yy+ph*len);g.lineTo(xx,yy+Math.min(len,ph*len+6*SC));g.stroke()}};
  sheet(top+140*SC,55*SC,40*SC);sheet(top+76*SC,31*SC,26*SC);
  const jh=(20+6*Math.sin(t*3))*SC;g.strokeStyle='rgba(235,250,255,.9)';g.lineWidth=2.4*SC;g.beginPath();g.moveTo(cx,top+22*SC);g.lineTo(cx,top+22*SC-jh);g.stroke();
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2+t;g.strokeStyle='rgba(225,248,255,.7)';g.lineWidth=1.3*SC;g.beginPath();g.moveTo(cx,top+22*SC-jh);g.quadraticCurveTo(cx+Math.cos(a)*10*SC,top+14*SC-jh,cx+Math.cos(a)*14*SC,top+30*SC);g.stroke()}
  for(let i=0;i<5;i++){const ph=(t*.9+i/5)%1;g.strokeStyle=`rgba(255,255,255,${.5*(1-ph)})`;g.lineWidth=1.2*SC;g.beginPath();g.ellipse(cx,cy,(44+ph*30)*SC,(16+ph*10)*SC,0,0,7);g.stroke()}}})}
