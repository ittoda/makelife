/* 경복궁 (실제 배치: 흥례문 → 영제교 → 근정문 → 근정전 → 사정전 → 강녕전, 서쪽 경회루, 북쪽 향원정) */
function gateHall(w,h,name,opt){opt=opt||{};return cache(w,h,g=>{const cx=w/2;const by=h;
 g.fillStyle='rgba(0,0,0,.14)';g.fillRect(8,by-8,w-16,8);g.fillStyle=gradV(g,by-22,by,'#dcd5c5','#c4bca9');g.fillRect(10,by-22,w-20,22);
 const pw=w-60,ph=opt.ph||46;pavilion(g,cx,by-22-ph,pw,ph,opt.pil||7,1);
 if(opt.open){g.fillStyle='#3a3029';g.fillRect(cx-opt.open/2,by-22-ph+8,opt.open,ph-8)}
 dancheong(g,cx-pw/2-8,by-22-ph-10,pw+16,10);
 if(opt.two){pavilion(g,cx,by-22-ph-10-30-22,pw*.66,22,opt.pil||5,1);hanokRoof(g,cx,by-22-ph-10-30,pw,30,22,6);dancheong(g,cx-pw*.33-6,by-22-ph-10-30-22-8,pw*.66+12,8);hanokRoof(g,cx,by-22-ph-10-30-22-8-30,pw*.66,30,18,5)}
 else hanokRoof(g,cx,by-22-ph-10-(opt.rh||36),pw,opt.rh||36,26,7,opt.noRidge);
 if(name){g.fillStyle='#15120f';rr(g,cx-26,by-22-ph-4+ (opt.two?-64:0),52,15,2);g.fill();g.strokeStyle='#c7a44a';g.lineWidth=1;rr(g,cx-24,by-22-ph-2+(opt.two?-64:0),48,11,1);g.stroke();g.save();g.font='700 9px '+FONT_SERIF;g.fillStyle='#e9d29a';g.textAlign='center';g.fillText(name,cx,by-22-ph+7+(opt.two?-64:0));g.restore()}})}
function corridor2(w){return cache(w,70,g=>{g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,62,w,8);g.fillStyle='#d6cdb6';g.fillRect(0,26,w,38);for(let x=6;x<w;x+=34){g.fillStyle=DC.red;g.fillRect(x,26,5,36)}g.fillStyle=DC.green;g.fillRect(0,22,w,5);g.fillStyle=DC.roof;g.beginPath();g.moveTo(-4,24);g.lineTo(w+4,24);g.lineTo(w,6);g.lineTo(0,6);g.fill();g.fillStyle=DC.roofL;g.fillRect(0,4,w,4);g.strokeStyle='rgba(255,255,255,.07)';for(let x=0;x<w;x+=5){g.beginPath();g.moveTo(x,8);g.lineTo(x,24);g.stroke()}})}
function wallV(h){return cache(34,h,g=>{g.fillStyle='#d6cdb6';g.fillRect(6,0,22,h);for(let y=10;y<h;y+=36){g.fillStyle=DC.red;g.fillRect(8,y,18,4)}g.fillStyle=DC.roof;g.fillRect(0,0,34,8);g.fillStyle=DC.roof;g.fillRect(2,0,30,h*0+6)})}
(()=>{const W=1400,H=2700;const S=scene('palace',{name:'경복궁',ic:'🏯',kind:'palace',W,H,wallH:240,title:'🏯 경복궁',meet:true,cap:12,moods:['📸','😍','🏯','✨','👘']});
 const CX=700;const Y={hung:2340,stream:2110,geunjeongmun:1900,court0:1180,hall:1450,sajeong:1070,gangnyeong:820,pond:[60,560,600,1120],hyang:[820,240,1230,600]};
 groundOf(S,1,g=>{const gr=g.createLinearGradient(0,0,0,240);gr.addColorStop(0,'#8ec5f0');gr.addColorStop(1,'#dcefff');g.fillStyle=gr;g.fillRect(0,0,W,260);
  g.fillStyle='#9bb8a2';g.beginPath();g.moveTo(0,190);g.bezierCurveTo(300,100,520,30,760,30);g.bezierCurveTo(960,30,1150,110,1400,150);g.lineTo(1400,260);g.lineTo(0,260);g.fill();g.fillStyle='#86a68f';for(let i=0;i<40;i++){g.beginPath();g.arc(i*36,170+Math.sin(i)*14+Math.abs(i-20)*2.4,15,0,7);g.fill()}
  // 마당 흙·박석
  g.fillStyle='#d8cdb4';g.fillRect(0,240,W,H-240);
  const bak=(x0,y0,x1,y1)=>{for(let y=y0;y<y1;y+=22)for(let x=x0+((y/22)%2)*16;x<x1;x+=32){const s=((x*7+y*13)%9);g.fillStyle=s<3?'#c6bead':s<6?'#d3cbba':'#bcb4a2';rr(g,x+1,y+1,30-(s%3)*2,20-(s%2)*2,4);g.fill()}};
  bak(330,Y.court0,1070,Y.geunjeongmun-40);
  // 어도
  [[Y.hung+10,H],[Y.stream+60,Y.hung-40],[Y.geunjeongmun+10,Y.stream],[Y.hall+160,Y.geunjeongmun-40],[Y.sajeong+10,Y.court0-40],[Y.gangnyeong+10,Y.sajeong-130]].forEach(([a,b])=>{g.fillStyle='#e3dccd';g.fillRect(CX-50,a,100,b-a);g.fillStyle='#ece6d9';g.fillRect(CX-22,a,44,b-a)});
  // 금천과 영제교
  g.fillStyle='#b8ae98';g.fillRect(0,Y.stream-10,W,80);g.fillStyle='#5f8e96';g.fillRect(0,Y.stream,W,60);g.fillStyle='rgba(255,255,255,.18)';for(let x=0;x<W;x+=60)g.fillRect(x,Y.stream+20+(x%120?8:0),30,3);
  g.fillStyle=gradV(g,Y.stream-14,Y.stream+74,'#ece6d9','#cfc7b5');g.fillRect(CX-70,Y.stream-14,140,88);g.strokeStyle='rgba(0,0,0,.12)';g.strokeRect(CX-70,Y.stream-14,140,88);
  txt(g,'영제교',CX,Y.stream+38,11,'rgba(90,80,60,.7)',800);
  // 근정전 월대와 품계석
  g.fillStyle='rgba(0,0,0,.15)';g.fillRect(CX-288,Y.hall+6,584,96);g.fillStyle=gradV(g,Y.hall,Y.hall+96,'#e2dbcb','#c4bca9');g.fillRect(CX-300,Y.hall,600,96);g.fillStyle=gradV(g,Y.hall-66,Y.hall+4,'#e8e2d4','#cfc7b5');g.fillRect(CX-250,Y.hall-66,500,70);
  [[CX-300,Y.hall-4,600],[CX-250,Y.hall-70,500]].forEach(([x,y,w])=>{g.fillStyle='#efe9dd';g.fillRect(x,y,w,6);for(let i=x+6;i<x+w;i+=18){g.fillStyle='#ddd5c4';g.fillRect(i,y-8,4,8)}g.fillStyle='#e6dfcf';g.fillRect(x,y-10,w,3)});
  [[Y.hall+96,92],[Y.hall+4,70]].forEach(([y,h])=>{for(let i=0;i<6;i++){g.fillStyle=i%2?'#d6cfbf':'#e2dccd';g.fillRect(CX-50,y-h+i*h/6,100,h/6)}g.fillStyle='#cfc6b2';g.fillRect(CX-16,y-h,32,h)});
  for(let i=0;i<10;i++){const y=Y.hall+140+i*30;[CX-110,CX+110].forEach(x=>{g.fillStyle='rgba(0,0,0,.15)';g.fillRect(x-6,y+10,14,4);g.fillStyle='#bdb5a4';rr(g,x-6,y-8,12,20,2);g.fill()});txt(g,['정1품','종1품','정2품','종2품','정3품','종3품','정4품','종4품','정5품','종5품'][i],CX-132,y+4,7,'rgba(70,60,45,.7)',700)}
  // 경회루 연못
  const [px0,py0,px1,py1]=Y.pond;g.fillStyle='#b8ae98';g.fillRect(px0-10,py0-10,px1-px0+20,py1-py0+20);const wg=g.createLinearGradient(0,py0,0,py1);wg.addColorStop(0,'#5d8f9b');wg.addColorStop(1,'#3f7684');g.fillStyle=wg;g.fillRect(px0,py0,px1-px0,py1-py0);
  g.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<12;i++)g.fillRect(px0+20+(i*53)%460,py0+30+(i*71)%480,40,3);
  g.fillStyle='#c9c1ae';g.fillRect(px0+130,py0+150,240,260);g.fillStyle='#6e9f5a';[[px0+50,py0+60],[px0+420,py0+80],[px0+60,py1-80]].forEach(([x,y])=>{g.beginPath();g.ellipse(x,y,34,20,0,0,7);g.fill()});
  g.fillStyle='#d6cfbf';g.fillRect(px0+370,py0+250,px1-px0-370+12,44);txt(g,'경회루',px0+250,py1+26,12,'rgba(90,80,60,.75)',800);
  // 향원정 연못
  const [hx0,hy0,hx1,hy1]=Y.hyang,hc=[(hx0+hx1)/2,(hy0+hy1)/2];g.fillStyle='#b8ae98';g.beginPath();g.ellipse(hc[0],hc[1],(hx1-hx0)/2+10,(hy1-hy0)/2+10,0,0,7);g.fill();g.fillStyle='#4f8592';g.beginPath();g.ellipse(hc[0],hc[1],(hx1-hx0)/2,(hy1-hy0)/2,0,0,7);g.fill();
  g.fillStyle='#6e9f5a';g.beginPath();g.ellipse(hc[0],hc[1],62,40,0,0,7);g.fill();g.fillStyle='#8a6a4a';g.fillRect(hc[0]-10,hc[1]+36,20,hy1-hc[1]-26);for(let y=hc[1]+40;y<hy1+8;y+=8){g.fillStyle='#6e5238';g.fillRect(hc[0]-10,y,20,2)}
  txt(g,'향원정',hc[0],hy1+30,12,'rgba(90,80,60,.75)',800);
  // 출구
  g.fillStyle='#bfb6a3';g.fillRect(CX-80,H-34,160,34);txt(g,'광화문 (광장으로)',CX,H-14,11,'#5a4e3c',800)});
 // 바깥 담
 solid(S,0,0,W,250);solid(S,0,0,40,H);solid(S,W-40,0,40,H);solid(S,0,H-8,CX-80,8);solid(S,CX+80,H-8,W,8);
 S.props.push({cv:wallV(H-250),x:6,y:250,w:34,h:H-250,base:255},{cv:wallV(H-250),x:W-40,y:250,w:34,h:H-250,base:255});
 // 흥례문 + 좌우 행각
 const gate=(y,name,opt)=>{const gw=opt&&opt.w||300;S.props.push({cv:gateHall(gw,170,name,Object.assign({open:60},opt)),x:CX-gw/2,y:y-170,w:gw,h:170,base:y});solid(S,CX-gw/2,y-50,gw/2-34,46);solid(S,CX+34,y-50,gw/2-34,46);
  const cw=CX-gw/2-40;if(!opt||!opt.noWing){S.props.push({cv:corridor2(cw),x:40,y:y-70,w:cw,h:70,base:y-2},{cv:corridor2(cw),x:CX+gw/2,y:y-70,w:cw,h:70,base:y-2});solid(S,40,y-44,cw,40);solid(S,CX+gw/2,y-44,cw,40)}};
 gate(Y.hung,'興禮門',{w:320});gate(Y.geunjeongmun,'勤政門',{w:300,noWing:1});
 // 금천 (영제교만 건널 수 있음)
 solid(S,40,Y.stream-10,CX-70-40,80);solid(S,CX+70,Y.stream-10,W-40-CX-70,80);
 S.props.push({cv:cache(150,40,g=>{g.fillStyle='#e6dfcf';g.fillRect(0,14,150,6);for(let x=4;x<150;x+=16){g.fillStyle='#d8d0bf';g.fillRect(x,0,6,16)}[[6,'l'],[144,'r']].forEach(([x])=>{g.fillStyle='#c9c1ae';g.beginPath();g.ellipse(x,8,7,9,0,0,7);g.fill()})}),x:CX-75,y:Y.stream-34,w:150,h:40,base:Y.stream-8},{cv:cache(150,40,g=>{g.fillStyle='#e6dfcf';g.fillRect(0,14,150,6);for(let x=4;x<150;x+=16){g.fillStyle='#d8d0bf';g.fillRect(x,0,6,16)}}),x:CX-75,y:Y.stream+44,w:150,h:40,base:Y.stream+80});
 // 근정전 회랑(행각) 사각
 const cL=330,cR=1070;S.props.push({cv:corridor2(cR-cL),x:cL,y:Y.court0-70,w:cR-cL,h:70,base:Y.court0-2});solid(S,cL,Y.court0-44,CX-40-cL,40);solid(S,CX+40,Y.court0-44,cR-CX-40,40);
 S.props.push({cv:corridor2(CX-150-cL),x:cL,y:Y.geunjeongmun-70,w:CX-150-cL,h:70,base:Y.geunjeongmun-2},{cv:corridor2(cR-CX-150),x:CX+150,y:Y.geunjeongmun-70,w:cR-CX-150,h:70,base:Y.geunjeongmun-2});solid(S,cL,Y.geunjeongmun-44,CX-150-cL,40);solid(S,CX+150,Y.geunjeongmun-44,cR-CX-150,40);
 [[cL-34],[cR]].forEach(([x])=>{S.props.push({cv:wallV(Y.geunjeongmun-Y.court0),x,y:Y.court0,w:34,h:Y.geunjeongmun-Y.court0,base:Y.court0+4});solid(S,x,Y.court0,34,Y.geunjeongmun-Y.court0-120);solid(S,x,Y.geunjeongmun-60,34,60)});
 // 근정전
 S.props.push({cv:cache(560,260,g=>{const cx=280;g.fillStyle='rgba(0,0,0,.12)';g.fillRect(40,250,480,10);pavilion(g,cx,170,440,80,11,1);dancheong(g,cx-232,160,464,12);hanokRoof(g,cx,108,440,56,44,10);pavilion(g,cx,72,300,40,9,1);dancheong(g,cx-160,64,320,10);hanokRoof(g,cx,14,300,52,36,8);
  g.fillStyle='#15120f';rr(g,cx-30,78,60,20,2);g.fill();g.strokeStyle='#c7a44a';g.lineWidth=1.2;rr(g,cx-28,80,56,16,1);g.stroke();g.save();g.font='700 12px '+FONT_SERIF;g.fillStyle='#e9d29a';g.textAlign='center';g.fillText('勤政殿',cx,92.5);g.restore()}),x:CX-280,y:Y.hall-66-250,w:560,h:260,base:Y.hall-60});
 solid(S,CX-300,Y.hall-70,600,166);
 [[CX-270,Y.hall-10],[CX+270,Y.hall-10]].forEach(([x,y])=>S.props.push({cv:cache(40,36,g=>{g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(20,33,16,3,0,0,7);g.fill();g.fillStyle=gradH(g,4,36,[[0,'#3a3024'],[.5,'#6b5a42'],[1,'#3a3024']]);g.beginPath();g.moveTo(4,10);g.lineTo(36,10);g.quadraticCurveTo(34,32,20,32);g.quadraticCurveTo(6,32,4,10);g.fill();g.fillStyle='#2a2218';g.beginPath();g.ellipse(20,10,16,4,0,0,7);g.fill()}),x:x-20,y:y-34,w:40,h:36,base:y+2}));
 // 사정전 · 강녕전(지붕 용마루 없음)
 S.props.push({cv:gateHall(320,170,'思政殿',{ph:52,pil:7}),x:CX-160,y:Y.sajeong-170,w:320,h:170,base:Y.sajeong});solid(S,CX-150,Y.sajeong-50,300,46);
 S.props.push({cv:gateHall(380,170,'康寧殿',{ph:50,pil:9,noRidge:1}),x:CX-190,y:Y.gangnyeong-170,w:380,h:170,base:Y.gangnyeong});solid(S,CX-180,Y.gangnyeong-50,360,46);
 // 경회루 (돌기둥 위 2층 누각)
 const [px0,py0,px1,py1]=Y.pond;solid(S,px0-10,py0-10,px1-px0+20,py1-py0+20);
 S.props.push({cv:cache(300,300,g=>{const cx=150;g.fillStyle='rgba(0,0,0,.15)';g.fillRect(20,288,260,12);g.fillStyle='#c9c1ae';g.fillRect(14,272,272,18);
  for(let r=0;r<2;r++)for(let i=0;i<8;i++){g.fillStyle=r?'#d9d2c2':'#cfc7b5';g.fillRect(24+i*34,150+r*8,10,122-r*8)}
  g.fillStyle='#8a5a3a';g.fillRect(14,146,272,10);pavilion(g,cx,98,240,48,9,1);dancheong(g,cx-128,88,256,10);hanokRoof(g,cx,30,250,58,40,10);
  g.fillStyle='#15120f';rr(g,cx-26,100,52,14,2);g.fill();g.save();g.font='700 9px '+FONT_SERIF;g.fillStyle='#e9d29a';g.textAlign='center';g.fillText('慶會樓',cx,110.5);g.restore()}),x:px0+100,y:py0+140,w:300,h:300,base:py0+440});
 // 향원정 (육각 2층 정자)
 const [hx0,hy0,hx1,hy1]=Y.hyang,hc=[(hx0+hx1)/2,(hy0+hy1)/2];S.se=[[hc[0],hc[1],(hx1-hx0)/2+10,(hy1-hy0)/2+10,2]];
 S.props.push({cv:cache(110,130,g=>{const cx=55;g.fillStyle='rgba(0,0,0,.18)';g.beginPath();g.ellipse(cx,126,40,6,0,0,7);g.fill();g.fillStyle='#cfc7b5';g.fillRect(18,112,74,12);
  for(let i=0;i<4;i++){g.fillStyle=DC.red;g.fillRect(24+i*20,78,5,36)}g.fillStyle='#8a5a3a';g.fillRect(16,74,78,6);for(let i=0;i<3;i++){g.fillStyle=DC.red;g.fillRect(32+i*20,48,4,26)}dancheong(g,20,44,70,6);
  g.fillStyle=DC.roof;g.beginPath();g.moveTo(8,48);g.quadraticCurveTo(cx,30,102,48);g.lineTo(cx,10);g.closePath();g.fill();g.beginPath();g.moveTo(14,78);g.quadraticCurveTo(cx,62,96,78);g.lineTo(84,60);g.lineTo(26,60);g.closePath();g.fill();g.fillStyle='#c7a44a';g.beginPath();g.arc(cx,8,3,0,7);g.fill()}),x:hc[0]-55,y:hc[1]-100,w:110,h:130,base:hc[1]+28});
 // 나무들
 [[120,300],[230,340],[1300,320],[1290,700],[1300,1400],[160,1300],[150,1700],[1250,1700],[1260,2000],[150,2300],[1250,2300]].forEach(([x,y])=>{S.props.push({cv:TREE,x:x-35,y:y-92,w:70,h:96,base:y});solid(S,x-9,y-6,18,10)});
 // 체험
 act(S,{x:CX,y:Y.hall+150,r:70,label:'📸 근정전 앞에서 사진',fn:()=>photo('경복궁 근정전','🏯','linear-gradient(#9fd0f3,#efe4cf)')});
 act(S,{x:CX,y:Y.hall+220,r:50,label:'🏯 근정전 이야기',fn:()=>toast('🏯 근정전(국보) · 조선의 왕이 즉위식과 큰 나라 행사를 치르던 경복궁의 가장 큰 전각이에요')});
 act(S,{x:px1+40,y:(py0+py1)/2+20,r:70,label:'📸 경회루 앞에서 사진',fn:()=>photo('경복궁 경회루','🏞️','linear-gradient(#a9dcef,#dfeee6)')});
 act(S,{x:hc[0],y:hy1+50,r:60,label:'📸 향원정에서 사진',fn:()=>photo('경복궁 향원정','🌸','linear-gradient(#cfe9f7,#f7e6ef)')});
 act(S,{x:CX,y:Y.stream+100,r:50,label:'🌉 영제교 이야기',fn:()=>toast('🌉 영제교 · 금천 위 돌다리예요. 다리 옆 돌짐승(천록)이 나쁜 기운을 막는대요')});
 act(S,{x:CX,y:Y.gangnyeong+40,r:50,label:'🏠 강녕전 이야기',fn:()=>toast('🏠 강녕전 · 왕이 잠자던 곳이라 지붕 한가운데 용마루가 없어요')});
 // 회랑 마루에 앉기
 for(let y=Y.court0+60;y<Y.geunjeongmun-160;y+=70){seat(S,cL+20,y,18);seat(S,cR-20,y,18)}
 portal(S,{x:CX,y:H-30,to:'plaza',tx:500,ty:390,label:'🚪 광화문 광장으로',kind:'exit',r:32});S.spawn=[CX,H-80];S.Y=Y})();
function rentHanbok(){const st=HANBOK_ST;
 if(W8.rent){sheet(`<h2>👘 한복 대여<button class="x" data-close>✕</button></h2><div class="sub">지금 한복을 빌려 입고 있어요. 광장·경복궁 밖으로 나가면 자동으로 돌려드려요.</div><button class="btn gh" style="width:100%" id="rtn">지금 돌려주기</button>`);$('rtn').onclick=()=>{closeSheet();W8.rent=false;if(TRY&&TRY.id==='f_hanbok')TRY=null;staffSay(st,'잘 입으셨어요! 감사합니다 😊');showTry()};return}
 const fol=PPL.filter(p=>p.follow&&p.sc===ME.sc);
 sheet(`<h2>👘 한복 대여<button class="x" data-close>✕</button></h2><div class="sub">한복을 입고 광화문을 지나 경복궁에 들어가 보세요. 외국 친구들이 가장 좋아하는 체험이에요! <b>남은 돈 ${won(W8.money)}</b></div>
  <div class="menu"><button id="r1"><i>👘</i><span style="flex:1"><b>한복 빌려 입기</b><small>광장과 경복궁에서 입고 다녀요</small></span><b style="color:var(--lav)">${won(15000)}</b></button>
  ${fol.length?`<button id="r2"><i>👨‍👩‍👧</i><span style="flex:1"><b>친구 ${fol.length}명과 같이 입기</b><small>단체 사진에 딱!</small></span><b style="color:var(--lav)">${won(15000*(1+fol.length))}</b></button>`:''}
  <button id="r3"><i>🎎</i><span style="flex:1"><b>한복 사기 (소장품)</b><small>어디서든 입을 수 있어요</small></span><b style="color:var(--pink)">💎 150</b></button></div>`);
 const go=n=>{if(!pay(15000*n))return;closeSheet();W8.rent=true;TRY={id:'f_hanbok',slot:'fit'};loadWear(ME.c.id);showTry();staffSay(st,'정말 잘 어울려요! 👘',2.6);say(ME,'👘 어때?',2.6);fol.slice(0,n-1).forEach((p,i)=>setTimeout(()=>say(p,'👘 나도 입었어요!',2.4),600+i*400));toast(n>1?`👘 친구 ${n-1}명과 같이 한복을 빌렸어요 · 경복궁에 들어가 보세요!`:'👘 한복을 빌렸어요 · 광화문으로 경복궁에 들어가 보세요!')};
 $('r1').onclick=()=>go(1);const r2=$('r2');if(r2)r2.onclick=()=>go(1+fol.length);$('r3').onclick=()=>{closeSheet();buy('f_hanbok')}}
