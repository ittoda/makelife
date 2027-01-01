/* ───────── 지갑 · 옷장 · 보상 · 연애 (시제품: 가짜 토큰) ───────── */
const W8={tok:1000,heart:0,own:{},eq:{},adult:false,gbWriters:new Set(),got:{},hearts:0};
const SHOP=[['f_tux','fit','🤵','턱시도',120],['f_gown','fit','👗','이브닝 드레스',150],['f_hanbok','fit','🎎','한복',150],['f_fur','fit','🧥','모피 코트',200],['f_track','fit','🏃','디자이너 트레이닝복',90],['f_seq','fit','✨','스팽글 무대 의상',180],
 ['a_s_ox','feet','👞','광택 구두 번쩍이',120],['a_s_heel','feet','👠','또각또각 레드 힐',150,'F'],['a_s_rain','feet','👟','무지개 한정판 스니커즈',180],['a_s_loaf','feet','👞','금장 로퍼',160],
 ['a_top','head','🎩','실크 햇',120],['a_beret','head','🎨','베레모',80],['a_sun','eyes','🕶️','선글라스',80],['a_heart','eyes','💗','하트 안경',60],
 ['a_bag','hand','👜','명품 가방',300],['a_watch','wrist','⌚','명품 시계',250],['a_pearl','neck','⚪','진주 목걸이',200],['a_chain','neck','📿','금목걸이',150],['a_r_gold','ring','💍','반짝이네 금반지',200],['a_r_dia','ring','💍','다이아몬드 왕왕 반지',500]];
const ITEM=id=>SHOP.find(s=>s[0]===id);
const OVL=['feet','neck','hand','wrist','ring','eyes','head'];
const WEAR={},WEARP={};
function loadWear(id){if(WEAR[id]||WEARP[id])return WEARP[id];WEARP[id]=fetch('assets/wear/'+id+'.json').then(r=>r.json()).then(j=>{const o={};for(const k in j){o[k]={};for(const v in j[k]){const im=new Image();im.src=j[k][v];o[k][v]=im}}WEAR[id]=o;return o}).catch(()=>{WEAR[id]={};return WEAR[id]});return WEARP[id]}
let TRY=null;
function eqNow(p){if(p!==ME)return null;const e={...W8.eq};if(TRY)e[TRY.slot]=TRY.id;return Object.keys(e).length?e:null}
function wearLayers(p,side){const e=eqNow(p);const W=WEAR[p.c.id];if(!e||!W)return null;const k=side?'sd':'fr';const L=[];const base=e.fit&&W[e.fit]&&W[e.fit][k]?W[e.fit][k]:null;OVL.forEach(s=>{const id=e[s];if(id&&W[id]&&W[id][k])L.push(W[id][k])});return{base,L}}
const MEIMG={};
function meImg(){const e=eqNow(ME);if(!e||!WEAR[ME.c.id])return ME.c.fr;const key=ME.c.id+JSON.stringify(e);if(MEIMG[key])return MEIMG[key];
 const c=document.createElement('canvas');c.width=180;c.height=202;const x=c.getContext('2d');const w=wearLayers(ME,false);try{x.drawImage(w.base||IMG[ME.c.id].fr,0,0,180,202);w.L.forEach(im=>x.drawImage(im,0,0,180,202));MEIMG[key]=c.toDataURL('image/png')}catch(err){return ME.c.fr}return MEIMG[key]}
function updTok(){$('tk').textContent='💎 '+W8.tok.toLocaleString()}
function gain(n,why){W8.tok+=n;updTok();setTimeout(()=>toast(`🎁 ${why} · 💎 +${n}`),400)}
/* 쇼핑 */
const SHOPNAME={fit:'👗 옷',feet:'👟 신발',head:'🎩 모자',eyes:'🕶️ 안경',hand:'👜 가방',wrist:'⌚ 시계',neck:'📿 목걸이',ring:'💍 반지'};
function shop(slots,title){loadWear(ME.c.id);const fem=!!(DATA.gender||{})[ME.c.id];const list=SHOP.filter(s=>slots.includes(s[1])&&(!s[5]||fem));
 const row=s=>{const own=W8.own[s[0]],on=W8.eq[s[1]]===s[0],tr=TRY&&TRY.id===s[0];return `<div class="row"><div class="ic">${s[2]}</div><div class="t"><b>${s[3]}</b><small>${SHOPNAME[s[1]]} · ${own?(on?'✅ 입는 중':'옷장에 있어요'):'💎 '+s[4]}</small></div>${own?`<button class="go l" data-on="${s[0]}">${on?'벗기':'입기'}</button>`:`<button class="go l" data-try="${s[0]}">${tr?'입는 중':'입어보기'}</button><button class="go" data-buy="${s[0]}">💎${s[4]}</button>`}</div>`};
 sheet(`<h2>${title}<button class="x" data-close>✕</button></h2><div class="sub">입어 보고 마음에 들면 토큰으로 사요. 산 것은 옷장에 들어가고, 실제 버전에선 MAKE LIFE 캐릭터 옷장과 같아요. <b>지금 💎 ${W8.tok.toLocaleString()}</b> (시제품용 가짜 토큰)</div>${list.map(row).join('')}`);
 const P=$('panel');
 P.querySelectorAll('[data-try]').forEach(b=>b.onclick=()=>{const s=ITEM(b.dataset.try);TRY={id:s[0],slot:s[1]};closeSheet();showTry();reactWear(s)});
 P.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>buy(b.dataset.buy,()=>shop(slots,title)));
 P.querySelectorAll('[data-on]').forEach(b=>b.onclick=()=>{const s=ITEM(b.dataset.on);if(W8.eq[s[1]]===s[0])delete W8.eq[s[1]];else W8.eq[s[1]]=s[0];shop(slots,title)})}
function buy(id,after){const s=ITEM(id);if(W8.own[id]){after&&after();return}if(W8.tok<s[4]){toast('💎 토큰이 부족해요 (시제품)');return}
 W8.tok-=s[4];W8.own[id]=1;W8.eq[s[1]]=id;if(TRY&&TRY.id===id)TRY=null;updTok();showTry();say(ME,s[2]+' ✨',2.6);toast(`${s[2]} ${s[3]}를 샀어요! 바로 입었어요`);after&&after()}
function reactWear(s){say(ME,s[2]+' 어때?',3);const f=PPL.filter(p=>p.sc===ME.sc&&p!==ME&&(p.follow||Math.hypot(p.x-ME.x,p.y-ME.y)<170)).slice(0,4);f.forEach((p,i)=>setTimeout(()=>say(p,pick(['😍 잘 어울려!','👍 멋져요!','✨ 찰떡이에요','💯 사요 사요!']),2.6),700+i*500));if(f.some(p=>LOVE.id===p.c.id))loveUp(8,'옷을 골라 줬어요')}
function showTry(){const b=$('tryBar');if(!TRY){b.style.display='none';return}const s=ITEM(TRY.id);b.style.display='flex';b.innerHTML=`<span>${s[2]} ${s[3]} 입어 보는 중</span><button id="tbBuy">💎${s[4]} 사기</button><button id="tbOff" class="b2">벗기</button>`;$('tbBuy').onclick=()=>buy(s[0]);$('tbOff').onclick=()=>{TRY=null;showTry()}}
/* 보상 */
function rewardFriends(){const n=FR.size;[[3,10],[5,20],[10,50]].forEach(([k,v])=>{if(n>=k&&!W8.got['f'+k]){W8.got['f'+k]=1;gain(v,`친구 ${k}명 달성!`)}})}
function rewardGB(c){W8.gbWriters.add(c.id);const n=W8.gbWriters.size;[[3,10],[10,30]].forEach(([k,v])=>{if(n>=k&&!W8.got['g'+k]){W8.got['g'+k]=1;gain(v,`내 방명록에 친구 ${k}명이 다녀갔어요`)}})}
/* 연애 · 결혼 (성인끼리만) */
const LOVE={id:null,aff:0,dates:0,st:0,seen:new Set(),ldecl:{}};
const npcAdult=c=>hashN(c.id)%10<8;
const loveP=()=>LOVE.id?PPL.find(p=>p.c.id===LOVE.id):null;
function loveUp(n,why){if(!LOVE.id)return;const p=loveP();if(!p||p.sc!==ME.sc)return;LOVE.aff=Math.min(100,LOVE.aff+n);say(p,'💗',2);if(why)setTimeout(()=>toast(`💗 호감 +${n} · ${why} (${LOVE.aff}/100)`),900)}
function loveEnter(sc){if(!LOVE.id||LOVE.st<1)return;const p=loveP();if(!p||!p.follow)return;if(['cafe','cafe2','flower','hall','karaoke','bakery','rest','chick','book','b1','boutique'].includes(sc)&&!LOVE.seen.has(sc)){LOVE.seen.add(sc);LOVE.dates++;setTimeout(()=>{say(p,'💞 여기 좋다!',2.6);toast(`💞 ${SCN[sc].name} 데이트 · ${LOVE.dates}번째 데이트 장소`)},900)}}
function safetySheet(then){sheet(`<h2>💞 데이트 안내<button class="x" data-close>✕</button></h2><div class="sub" style="line-height:1.7">• 성인 인증을 한 사람끼리만 데이트·결혼할 수 있어요.<br>• 대화는 정해진 문구로만 해요. 연락처·사진은 주고받을 수 없어요.<br>• 불편하면 언제든 「헤어지기」, 「신고·차단」을 할 수 있어요.<br>• 실제 버전에선 데이트하면 각자의 MAKE LIFE 인생에도 연인으로, 결혼하면 가족 탭에 배우자로 이어져요.</div><button class="btn" style="width:100%" id="sOk">알겠어요</button>`);$('sOk').onclick=()=>{LOVE.safe=1;then()}}
function askDate(p){if(!LOVE.safe){safetySheet(()=>askDate(p));return}closeSheet();say(ME,'💞 같이 데이트할래요?',3);
 setTimeout(()=>{const yes=Math.random()<.72;if(yes){LOVE.id=p.c.id;LOVE.aff=15;LOVE.dates=0;LOVE.st=1;LOVE.seen=new Set();if(!p.follow){if(PPL.filter(q=>q.follow).length>=4){const o=PPL.find(q=>q.follow&&q!==p);if(o)o.follow=false}p.follow=true}updFol();say(p,'💞 좋아요!',3);toast(`💞 ${p.c.n} 님과 데이트를 시작해요! 카페·꽃집·공연장·노래방에 같이 가 보세요`)}
  else{LOVE.ldecl[p.c.id]=(LOVE.ldecl[p.c.id]||0)+1;say(p,'🙏 우린 친구가 좋아요',2.8);toast(`${p.c.n} 님은 친구로 지내고 싶대요`)}},1500)}
function propose(p){const ring=W8.own.a_r_dia?'a_r_dia':W8.own.a_r_gold?'a_r_gold':null;if(!ring){toast('💍 반지가 필요해요 · 백화점 1층 「시계·주얼리」에서 살 수 있어요');return}closeSheet();
 $('fadeT').textContent='💍 무릎을 꿇고…';$('fade').classList.add('on');setTimeout(()=>{$('fade').classList.remove('on');say(ME,'💍 나와 결혼해 줄래요?',3.2);
  setTimeout(()=>{const yes=LOVE.aff>=80||Math.random()<.8;if(!yes){say(p,'🥺 조금만 더 시간을 줘요',3);LOVE.aff=Math.max(40,LOVE.aff-10);return}LOVE.st=3;say(p,'💍 네!! 좋아요 💗',3.4);W8.eq.ring=ring;wedding(p)},1700)},700)}
function wedding(p){const v=$('photo');const d=new Date();v.innerHTML=`<div class="pf" style="transform:none"><div class="pic" style="background:linear-gradient(#fff3f7,#ffe0ec)"><div class="lm">💒</div><div style="position:absolute;inset:0;pointer-events:none;font-size:22px">${'🌸💗🌸✨'.repeat(4).split('').map((e,i)=>`<span style="position:absolute;left:${(i*37)%95}%;top:${(i*53)%80}%">${e}</span>`).join('')}</div><div class="ppl"><img src="${meImg()}" alt=""><img src="${p.c.fr}" alt=""></div></div><div class="cap">💍 결혼을 축하해요!<small>${ME.c.f} ${esc(ME.c.n)} ♥ ${p.c.f} ${esc(p.c.n)}<br>${d.getFullYear()}.${d.getMonth()+1}.${d.getDate()} · 광화문 만남의 광장</small></div></div><div style="color:#fff;font-size:13.5px;text-align:center;line-height:1.6;max-width:340px">실제 버전에선 두 사람의 MAKE LIFE 가족 탭에<br>서로 배우자로 들어가요.</div><button class="btn gh" style="width:min(340px,88vw);flex:none" id="phx">닫기</button>`;v.classList.add('on');$('phx').onclick=()=>v.classList.remove('on')}
function breakUp(p){const wasM=LOVE.st===3;LOVE.id=null;LOVE.st=0;LOVE.aff=0;if(p){p.follow=false;p.tx=null;p.wait=2;say(p,'🙏 고마웠어요',2.6)}updFol();toast(wasM?'💔 헤어졌어요. 친구로는 그대로 남아요':'💔 데이트를 끝냈어요. 친구로는 그대로 남아요')}
function block(p){p.blocked=true;p.follow=false;if(p.seat)standUp(p);FR.delete(p.c.id);if(LOVE.id===p.c.id)breakUp(null);updFr();updFol();closeSheet();toast('🚫 신고·차단했어요. 이 사람은 더 이상 보이지 않아요')}
