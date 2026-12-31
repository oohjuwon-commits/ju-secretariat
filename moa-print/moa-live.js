// 1단계 라이브 확장: 3축 상황별 진입 배너 · 통합 명함 주문창
const cardTiers=[
 {label:'100매', id:0, qty:100},
 {label:'200매', id:0, qty:200},
 {label:'500매', id:36, qty:500},
 {label:'1,000매', id:36, qty:1000},
 {label:'2,000매', id:36, qty:2000}
];
function cardTierMin(t){
 const {id,qty}=cardTiers[t],p=items[id];
 const rows=approved[id].filter(r=>sizesOf(p,r[0])[r[3]]===qty);
 return rows.length?Math.min(...rows.map(r=>r[4])):0;
}
function cardTierTag(t){
 const c=cardTiers[t];
 if(c.id===0)return '소량 인디고';
 if(c.qty===500)return '★ 가성비 추천 · 일반지';
 return '';
}
let cardPick=null;
function cardTierState(tier,prev){
 const t=cardTiers[tier],id=t.id;
 let d={...startingSpec(id)};
 if(prev&&prev.id===id){
  d={...prev};
  const sizes=allowedChoices(startingSpec(id),'size');
  if(!sizes.includes(d.size))d=withSize(d,sizes[0]);
 }else if(prev){
  const sizes=allowedChoices(startingSpec(id),'size');
  if(sizes.includes(prev.size))d=withSize({...startingSpec(id),size:prev.size},prev.size);
 }
 const q=allowedChoices(d,'q').find(q=>sizesOf(items[id],d.size)[q]===t.qty);
 if(q!==undefined)d.q=q;
 if(!allowed(d))d={...startingSpec(id)};
 return d;
}
function cardChooseTier(tier){cardPick=cardTierState(tier,cardPick);cardRender()}
function cardSet(key,i){
 if(!cardPick)return;
 const next=key==='size'?withSize(cardPick,i):{...cardPick,[key]:i};
 if(!allowed(next))return;
 cardPick=next;cardRender();
}
function cardGo(){
 if(!cardPick)return;
 const d=structuredClone(cardPick);
 if(!allowed(d))return toast(inactiveText);
 dial.close();
 history.pushState({options:d},'','#p/'+d.id);
 render();
 window.scrollTo(0,0);
}
function cardOrder(tier=2){
 cardPick=cardTierState(tier,null);
 show('명함 주문 · 한 번에 고르기',`<div id="cardWin" class="cardWin"></div>`,true);
 cardRender();
}
function cardRender(){
 const box=$('cardWin');if(!box||!cardPick)return;
 const d=cardPick,p=items[d.id],qty=sizesOf(p,d.size)[d.q];
 const cost=price(d),ship=delivery([d]);
 const tiers=cardTiers.map((t,i)=>{
  const on=t.id===d.id&&t.qty===qty,tag=cardTierTag(i);
  return `<button type="button" class="cardTier${i===2?' best':''}" aria-pressed="${on}" onclick="cardChooseTier(${i})"><b>${t.label}</b>${tag?`<em>${tag}</em>`:''}<strong>${money(cardTierMin(i))}~</strong><small>배송비 별도</small></button>`
 }).join('');
 const fields=[['size','규격',p.s.map(v=>formatSize(v))],['material','용지',p.m],['finish',p.id===0?'인쇄 면':'코팅',p.f]];
 const opts=fields.map(([key,label,names])=>{
  const idx=allowedChoices(d,key);
  if(idx.length<=1)return `<div class="cardOpt"><span class="cardOptLabel">${label}</span><div class="cardChips"><button type="button" aria-pressed="true" disabled>${names[idx[0]]}</button></div></div>`;
  return `<div class="cardOpt"><span class="cardOptLabel">${label}</span><div class="cardChips" role="group" aria-label="${label}">${idx.map(i=>`<button type="button" aria-pressed="${d[key]===i}" onclick="cardSet('${key}',${i})">${names[i]}</button>`).join('')}</div></div>`
 }).join('');
 const nudge=d.id===0?`<div class="cardNudge"><span>💡 500매(${money(cardTierMin(2))}~, 배송비 별도)가 소량보다 오히려 저렴해요!</span><button type="button" onclick="cardChooseTier(2)">500매 보기</button></div>`:'';
 box.innerHTML=`<div class="cardTiers">${tiers}</div>
  <p class="cardNote">100매·200매는 <b>소량 인디고</b>(한 부씩 디지털 인쇄), 500매 이상은 <b>일반지 명함</b>(여러 주문을 모아 한 번에 인쇄)이에요. 인쇄 방식이 달라 수량이 많을수록 낱장 가격이 내려가요.</p>
  <div class="cardOpts">${opts}</div>
  ${nudge}
  <div class="cardPrice"><div><span>${qty.toLocaleString('ko-KR')}매 · ${p.s[d.size]} mm · ${p.m[d.material]} · ${p.f[d.finish]}</span><strong>${money(cost)}</strong></div>
   <p>배송비 별도 · 예상 배송비 ${ship?money(ship):'무료'}</p>
   <small>배송비 기준: 5만 원 이상 무료배송 · 일반지 명함 단독 3,000원 / 그룹 3,500원</small></div>
  <div class="cardActions"><button type="button" class="mainbtn" onclick="cardGo()">이 사양으로 주문하기</button><button type="button" class="outline" onclick="dial.close()">닫기</button></div>`;
}
function cardOrderSection(){
 const tiles=cardTiers.map((t,i)=>`<button type="button" class="cardTier${i===2?' best':''}" onclick="cardOrder(${i})"><b>${t.label}</b>${cardTierTag(i)?`<em>${cardTierTag(i)}</em>`:''}<strong>${money(cardTierMin(i))}~</strong><small>배송비 별도</small></button>`).join('');
 return `<section class="cardOrder" aria-labelledby="cardOrderTitle">
  <div class="cardOrderHead"><div><small class="cardEyebrow">통합 명함 주문</small><h2 id="cardOrderTitle">명함은 수량부터 고르세요</h2><p>100매부터 2,000매까지 한 주문창에서 가격을 비교하고 바로 주문할 수 있어요.</p></div><button type="button" class="outline cardOpen" onclick="cardOrder(2)">명함 주문창 열기</button></div>
  <div class="cardTiers">${tiles}</div>
  <p class="cardNote">100매·200매는 <b>소량 인디고</b>, 500매 이상은 <b>일반지 명함</b>이에요. 배송비 별도(5만 원 이상 무료배송 · 일반지 명함 단독 3,000원 / 그룹 3,500원)</p>
 </section>`
}
function cardOrderInline(d){
 const tier=d.id===36?Math.min(4,2+d.q):(d.q<=1?d.q:2);
 return `<button type="button" class="cardInline" onclick="cardOrder(${tier})"><span><b>명함 5가지 수량 한눈에 비교</b><small>100매(소량 인디고) · 200매(소량 인디고) · 500매(★ 가성비 추천 · 일반지 ${money(cardTierMin(2))}~) · 1,000매 · 2,000매</small></span><em>통합 명함 주문창 →</em></button>`
}
// ---- 3축 상황별 진입 배너 (굿포트 · 굿펄프 · 모아인쇄)
function situationBanner(){
 return `<section class="situations" aria-labelledby="sitTitle">
  <div class="sitHead"><h2 id="sitTitle">사장님, 어떤 준비 중이세요?</h2><p>세 가지 준비를 한 번에 챙겨요</p></div>
  <div class="sitGrid">
   <a class="sitCard sitOpen" href="#ai/open"><i class="sitNo">01</i><small class="sitBrand">모아인쇄</small><h3>가게 오픈 준비</h3><p>명함·전단지·배너·스티커로 오픈 소식을 알리세요.</p><span class="sitGo">오픈 준비 인쇄물 보기 →</span></a>
   <button type="button" class="sitCard sitDelivery" onclick="situationSheet('delivery')"><i class="sitNo">02</i><small class="sitBrand">굿펄프 + 모아인쇄</small><h3>배달 시작하기</h3><p>용기 + 스티커로 포장까지 브랜드처럼 준비하세요.</p><span class="sitGo">용기+스티커 보기 →</span></button>
   <button type="button" class="sitCard sitMonthly" onclick="situationSheet('monthly')"><i class="sitNo">03</i><small class="sitBrand">굿포트</small><h3>매달 홍보 맡기기</h3><p>AI 콘텐츠·SNS 홍보를 매달 맡기는 굿포트 연동 안내.</p><span class="sitGo">굿포트 연동 안내 보기 →</span></button>
  </div>
 </section>`
}
function situationSheet(key){
 if(key==='delivery')return show('배달 시작하기 · 용기 + 스티커',`<div class="sitSheet">
  <p><b>배달 포장은 용기와 스티커가 한 세트예요.</b> 포장 용기·봉투는 굿펄프에서, 매장 로고가 들어가는 스티커·감사 엽서·도장 쿠폰은 모아인쇄에서 준비하세요.</p>
  <div class="sitSheetList">
   <a class="outline" href="#p/37" onclick="dial.close()">배달 포장 스티커 보기 →</a>
   <a class="outline" href="#ai/cafe" onclick="dial.close()">카페·배달 추천 보기 →</a>
   <a class="outline" href="https://smartstore.naver.com/goodpulp" target="_blank" rel="noopener noreferrer">굿펄프 스마트스토어에서 용기 보기 ↗</a>
  </div>
  <small>굿펄프 스마트스토어는 새 창에서 열립니다. 모아인쇄에서는 스티커·엽서·쿠폰을 주문할 수 있어요.</small>
 </div>`);
 if(key==='monthly')return show('매달 홍보 맡기기 · 굿포트 연동 안내',`<div class="sitSheet">
  <p><b>굿포트(GOODPORT)</b>는 소상공인 사장님의 AI 콘텐츠·SNS 운영과 홍보물 제작을 매달 챙겨 드리는 구독형 서비스예요. 모아인쇄의 명함·전단지·스티커와 연결해 <b>매달 필요한 홍보물까지 한 번에</b> 챙길 수 있도록 준비하고 있어요.</p>
  <ul class="sitSheetList">
   <li>AI 콘텐츠·SNS 글·사진 초안을 매달 정해진 횟수만큼</li>
   <li>전단지·명함·스티커 같은 홍보물은 모아인쇄에서 바로</li>
   <li>정부지원사업·배달용기 패키지 상담까지 한 곳에서</li>
  </ul>
  <p class="sitSheetBadge">[1단계 데모 · 굿포트 연동 전] 지금은 안내만 제공하며, 구독 신청과 결제는 정식 오픈 후 연결됩니다.</p>
  <div class="sitSheetList"><a class="outline" href="#ai/promo" onclick="dial.close()">행사 홍보 인쇄물 보기 →</a><button type="button" class="outline" onclick="dial.close()">닫기</button></div>
 </div>`);
}
