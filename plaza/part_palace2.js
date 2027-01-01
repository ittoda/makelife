/* 경복궁 근정전 마당 */
(()=>{const S=scene('palace',{name:'경복궁 근정전',ic:'🏯',kind:'palace',W:1000,H:900,wallH:330,title:'🏯 경복궁 · 근정전',meet:true,cap:10,moods:['📸','😍','🏯','✨','👘']});
 groundOf(S,1.25,g=>{const gr=g.createLinearGradient(0,0,0,200);gr.addColorStop(0,'#8ec5f0');gr.addColorStop(1,'#dcefff');g.fillStyle=gr;g.fillRect(0,0,S.W,220);
  g.fillStyle='#9bb8a2';g.beginPath();g.moveTo(0,170);g.bezierCurveTo(250,90,420,40,560,50);g.bezierCurveTo(700,60,850,110,1000,130);g.lineTo(1000,240);g.lineTo(0,240);g.fill();
  g.fillStyle='#86a68f';for(let i=0;i<30;i++){g.beginPath();g.arc(i*36,150+Math.sin(i)*14+Math.abs(i-14)*3,15,0,7);g.fill()}
  // 박석 마당
  g.fillStyle='#cfc7b6';g.fillRect(0,230,S.W,S.H-230);for(let y=236;y<S.H;y+=22)for(let x=((y/22)%2)*16;x<S.W;x+=32){const s=((x*7+y*13)%9);g.fillStyle=s<3?'#c6bead':s<6?'#d3cbba':'#bcb4a2';rr(g,x+1,y+1,30-(s%3)*2,20-(s%2)*2,4);g.fill()}
  // 어도(가운데 세 길)
  g.fillStyle='#ddd6c6';g.fillRect(440,560,120,S.H-560);g.fillStyle='#e7e1d3';g.fillRect(470,560,60,S.H-560);g.strokeStyle='rgba(0,0,0,.12)';g.strokeRect(440,560,120,S.H-560);
  // 월대 2단
  g.fillStyle='rgba(0,0,0,.15)';g.fillRect(212,476,584,96);
  g.fillStyle=gradV(g,470,570,'#e2dbcb','#c4bca9');g.fillRect(200,470,600,94);g.fillStyle=gradV(g,400,476,'#e8e2d4','#cfc7b5');g.fillRect(250,404,500,70);
  [[200,466,600],[250,400,500]].forEach(([x,y,w])=>{g.fillStyle='#efe9dd';g.fillRect(x,y,w,6);for(let i=x+6;i<x+w;i+=18){g.fillStyle='#ddd5c4';g.fillRect(i,y-8,4,8)}g.fillStyle='#e6dfcf';g.fillRect(x,y-10,w,3)});
  // 계단과 답도
  [[470,564,60,92],[470,474,60,70]].forEach(([x,y,w,h])=>{for(let i=0;i<6;i++){g.fillStyle=i%2?'#d6cfbf':'#e2dccd';g.fillRect(x-20,y-h+i*(h/6),w+40,h/6)}g.fillStyle='#cfc6b2';g.fillRect(x+14,y-h,w-28,h);g.strokeStyle='rgba(120,100,70,.4)';g.beginPath();g.ellipse(x+w/2,y-h/2,10,14,0,0,7);g.stroke()});
  // 품계석
  for(let i=0;i<9;i++){const y=600+i*32;[[390,'정'],[610,'정']].forEach(([x])=>{g.fillStyle='rgba(0,0,0,.15)';g.fillRect(x-6,y+10,14,4);g.fillStyle='#bdb5a4';rr(g,x-6,y-8,12,20,2);g.fill()});txt(g,(i+1)+'품',378,y+4,7,'rgba(70,60,45,.7)',700);txt(g,(i+1)+'품',622,y+4,7,'rgba(70,60,45,.7)',700)}
  // 회랑 바닥
  g.fillStyle='#c9bfa8';g.fillRect(0,230,56,S.H);g.fillRect(S.W-56,230,56,S.H);
  // 근정문 자리
  g.fillStyle='#bfb6a3';g.fillRect(420,S.H-34,160,34);txt(g,'근정문',500,S.H-14,12,'#5a4e3c',800)});
 solid(S,0,0,S.W,240);solid(S,0,0,56,S.H);solid(S,S.W-56,0,56,S.H);solid(S,0,S.H-8,420,8);solid(S,580,S.H-8,420,8);
 solid(S,200,404,600,160);
 // 근정전
 S.props.push({cv:cache(560,260,g=>{const cx=280;g.fillStyle='rgba(0,0,0,.12)';g.fillRect(40,250,480,10);
  pavilion(g,cx,170,440,80,11,1);dancheong(g,cx-232,160,464,12);hanokRoof(g,cx,108,440,56,44,10);
  pavilion(g,cx,72,300,40,9,1);dancheong(g,cx-160,64,320,10);hanokRoof(g,cx,14,300,52,36,8);
  g.fillStyle='#15120f';rr(g,cx-30,78,60,20,2);g.fill();g.strokeStyle='#c7a44a';g.lineWidth=1.2;rr(g,cx-28,80,56,16,1);g.stroke();g.save();g.font='700 12px '+FONT_SERIF;g.fillStyle='#e9d29a';g.textAlign='center';g.fillText('勤政殿',cx,92.5);g.restore()}),x:220,y:150,w:560,h:260,base:404});
 // 드므
 [[230,460],[770,460]].forEach(([x,y])=>S.props.push({cv:cache(40,36,g=>{g.fillStyle='rgba(0,0,0,.2)';g.beginPath();g.ellipse(20,33,16,3,0,0,7);g.fill();g.fillStyle=gradH(g,4,36,[[0,'#3a3024'],[.5,'#6b5a42'],[1,'#3a3024']]);g.beginPath();g.moveTo(4,10);g.lineTo(36,10);g.quadraticCurveTo(34,32,20,32);g.quadraticCurveTo(6,32,4,10);g.fill();g.fillStyle='#2a2218';g.beginPath();g.ellipse(20,10,16,4,0,0,7);g.fill()}),x:x-20,y:y-34,w:40,h:36,base:y+2}));
 // 회랑(양옆 기둥과 지붕)
 [[0,56],[S.W-56,S.W]].forEach(([a,b])=>S.props.push({cv:cache(56,680,g=>{for(let y=20;y<680;y+=70){g.fillStyle=DC.red;g.fillRect(a?6:44,y,6,60)}g.fillStyle=DC.roof;g.fillRect(0,0,56,14);g.fillStyle=DC.green;g.fillRect(0,14,56,5)}),x:a,y:230,w:56,h:680,base:240}));
 // 한복 대여소
 S.props.push({cv:boothCv(150,'#8e3b2e','한복 대여','👘'),x:70,y:620,w:150,h:96,base:716});solid(S,70,660,150,52);
 act(S,{x:145,y:740,r:60,label:'👘 한복 빌려 입기',fn:()=>rentHanbok()});
 act(S,{x:500,y:600,r:70,label:'📸 근정전 앞에서 사진',fn:()=>photo('경복궁 근정전','🏯','linear-gradient(#9fd0f3,#efe4cf)')});
 act(S,{x:500,y:660,r:60,label:'🏯 근정전 이야기 듣기',fn:()=>{const st=S.staff&&S.staff[2];staffSay(st||S.staff[0],'근정전은 왕이 큰 행사를 열던 곳이에요 👑',3.2);toast('🏯 근정전(국보) · 조선의 왕이 즉위식과 큰 나라 행사를 치르던 경복궁의 가장 큰 전각이에요')}});
 // 회랑 마루에 앉기
 for(let y=300;y<860;y+=70){seat(S,70,y,18);seat(S,S.W-70,y,18)}
 portal(S,{x:500,y:S.H-30,to:'plaza',tx:500,ty:380,label:'🚪 광화문 광장으로',kind:'exit',r:32});S.spawn=[500,S.H-70]})();
function rentHanbok(){const st=SCN.palace.staff&&SCN.palace.staff.find(s=>s.key==='hanbokst');
 if(W8.rent){sheet(`<h2>👘 한복 대여<button class="x" data-close>✕</button></h2><div class="sub">지금 한복을 빌려 입고 있어요. 경복궁을 나가면 자동으로 돌려드려요.</div><button class="btn gh" style="width:100%" id="rtn">지금 돌려주기</button>`);$('rtn').onclick=()=>{closeSheet();W8.rent=false;if(TRY&&TRY.id==='f_hanbok')TRY=null;staffSay(st,'잘 입으셨어요! 감사합니다 😊');showTry()};return}
 const fol=PPL.filter(p=>p.follow&&p.sc===ME.sc);
 sheet(`<h2>👘 한복 대여<button class="x" data-close>✕</button></h2><div class="sub">경복궁 안에서 한복을 빌려 입어요. 외국 친구들이 가장 좋아하는 체험이에요! <b>남은 돈 ${won(W8.money)}</b></div>
  <div class="menu"><button id="r1"><i>👘</i><span style="flex:1"><b>한복 빌려 입기</b><small>경복궁 안에서 입고 다녀요</small></span><b style="color:var(--lav)">${won(15000)}</b></button>
  ${fol.length?`<button id="r2"><i>👨‍👩‍👧</i><span style="flex:1"><b>친구 ${fol.length}명과 같이 입기</b><small>단체 사진에 딱!</small></span><b style="color:var(--lav)">${won(15000*(1+fol.length))}</b></button>`:''}
  <button id="r3"><i>🎎</i><span style="flex:1"><b>한복 사기 (옷장에 보관)</b><small>어디서든 입을 수 있어요</small></span><b style="color:var(--pink)">💎 150</b></button></div>`);
 const go=n=>{if(!pay(15000*n))return;closeSheet();W8.rent=true;TRY={id:'f_hanbok',slot:'fit'};loadWear(ME.c.id);showTry();staffSay(st,'정말 잘 어울려요! 👘',2.6);say(ME,'👘 어때?',2.6);fol.slice(0,n-1).forEach((p,i)=>setTimeout(()=>say(p,'👘 나도 입었어요!',2.4),600+i*400));toast(n>1?`👘 친구 ${n-1}명과 같이 한복을 빌렸어요 · 근정전 앞에서 사진 찍어 보세요!`:'👘 한복을 빌렸어요 · 근정전 앞에서 사진 찍어 보세요!')};
 $('r1').onclick=()=>go(1);const r2=$('r2');if(r2)r2.onclick=()=>go(1+fol.length);$('r3').onclick=()=>{closeSheet();buy('f_hanbok')}}
/* 나의 소장품 */
function openBag(){loadWear(ME.c.id);const owned=SHOP.filter(s=>W8.own[s[0]]);const cats=[['fit','👗 옷'],['feet','👟 신발'],['head','🎩 모자'],['eyes','🕶️ 안경'],['neck','📿 목걸이'],['hand','👜 가방'],['wrist','⌚ 시계'],['ring','💍 반지']];
 sheet(`<h2>👜 나의 소장품 <span style="font-size:14px;color:var(--soft)">${owned.length}개</span><button class="x" data-close>✕</button></h2>
 <div class="pc" style="margin:4px 0 10px"><div class="av"><img src="${meImg()}" alt=""></div><div><div class="nm" style="font-size:18px">${ME.c.f} ${esc(ME.c.n)}</div><div class="tg"><span>💰 ${won(W8.money)}</span><span>💎 ${W8.tok.toLocaleString()}</span></div><div class="sub" style="margin:6px 0 0;font-size:12px">눌러서 입고 벗어요. 실제 버전에선 MAKE LIFE 옷장과 같아요.</div></div></div>
 ${owned.length?cats.map(([k,n])=>{const it=owned.filter(s=>s[1]===k);if(!it.length)return '';return `<h3 style="font-size:14px;font-weight:800;margin:10px 2px 6px">${n}</h3><div class="wg">${it.map(s=>`<button data-w="${s[0]}" class="${W8.eq[s[1]]===s[0]?'on':''}"><b>${s[2]} ${s[3]}</b>${W8.eq[s[1]]===s[0]?'✅ 입는 중':'눌러서 입기'}</button>`).join('')}</div>`}).join(''):`<div class="empty">아직 소장품이 없어요.<br>백화점 2층 부티크·신발, 1층 시계·주얼리·가방, 광장 안경점에서 써 보고 살 수 있어요.</div>`}
 <div class="btns" style="margin-top:12px"><button class="btn gh" id="bgShop">🛍️ 쇼핑하러 가기</button></div>`);
 const P=$('panel');P.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{const s=ITEM(b.dataset.w);if(W8.eq[s[1]]===s[0])delete W8.eq[s[1]];else W8.eq[s[1]]=s[0];openBag()});
 $('bgShop').onclick=()=>{closeSheet();goScene('d2')}}
