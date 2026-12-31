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
 const cost=price(d),ship=delivery([d]),total=cost+ship;
 const tier=i=>{
  const t=cardTiers[i],on=t.id===d.id&&t.qty===qty,tag=cardTierTag(i),min=cardTierMin(i);
  const unit=Math.round(min/t.qty*10)/10;
  return `<button type="button" class="cardTier${i===2?' best':''}" aria-pressed="${on}" onclick="cardChooseTier(${i})"><b>${t.label}</b>${tag?`<em>${tag}</em>`:''}<strong>${money(min)}~</strong><span class="unit">장당 약 ${unit.toLocaleString('ko-KR')}원</span><small>배송비 별도</small></button>`
 };
 const indigo=[0,1].map(tier).join(''),general=[2,3,4].map(tier).join('');
 const fields=[['size','규격',p.s.map(v=>formatSize(v))],['material','용지',p.m],['finish',p.id===0?'인쇄 면':'코팅',p.f]];
 const opts=fields.map(([key,label,names])=>{
  const idx=allowedChoices(d,key);
  if(idx.length<=1)return `<div class="cardOpt"><span class="cardOptLabel">${label}</span><div class="cardChips"><button type="button" aria-pressed="true" disabled>${names[idx[0]]}</button></div></div>`;
  return `<div class="cardOpt"><span class="cardOptLabel">${label}</span><div class="cardChips" role="group" aria-label="${label}">${idx.map(i=>`<button type="button" aria-pressed="${d[key]===i}" onclick="cardSet('${key}',${i})">${names[i]}</button>`).join('')}</div></div>`
 }).join('');
 const nudge=d.id===0?`<div class="cardNudge"><span>💡 500매(${money(cardTierMin(2))}~, 배송비 별도)가 소량보다 오히려 저렴해요!</span><button type="button" onclick="cardChooseTier(2)">500매 보기</button></div>`:'';
 box.innerHTML=`<div class="cardBranches">
  <div class="cardBranch indigo"><div class="cardBranchHead"><b>소량 인디고(디지털)</b><span>한 부씩 디지털 인쇄 · 100매·200매</span></div><div class="cardTiers two">${indigo}</div></div>
  <div class="cardBranch general"><div class="cardBranchHead"><b>500매~ 일반지(합판)</b><span>여러 주문을 모아 한 번에 인쇄 · ★500매 기본 선택</span></div><div class="cardTiers three">${general}</div></div>
 </div>
  <p class="cardNote">100매·200매는 <b>소량 인디고</b>(디지털 인쇄), 500매 이상은 <b>일반지 명함</b>(합판 인쇄)이에요. 100장은 우리 가게만 따로 찍어서 비싸고, 500장은 여러 가게와 나눠 찍어서 싸요.</p>
  <div class="cardOpts">${opts}</div>
  ${nudge}
  <div class="cardPrice"><div><span>${qty.toLocaleString('ko-KR')}매 · ${p.s[d.size]} mm · ${p.m[d.material]} · ${p.f[d.finish]}</span><strong>${money(cost)}</strong></div>
   <div class="gpBreak"><span>상품가 ${money(cost)}</span><i>+</i><span>예상 배송비 ${ship?money(ship):'무료'}</span><i>=</i><b>총액 ${money(total)}</b></div>
   <p>배송비 별도(결제 시 합산) · 일부 상품 5만 원 이상 무료배송(명함·스티커·전단지·봉투는 규격·수량별 배송비 적용) · 같은 배송 그룹 합배송 시 배송비가 달라질 수 있어요</p></div>
  <div class="cardActions"><button type="button" class="mainbtn" onclick="cardGo()">이 사양으로 주문하기</button><button type="button" class="outline" onclick="dial.close()">닫기</button></div>`;
}
function cardOrderSection(){
 const tiles=cardTiers.map((t,i)=>{const min=cardTierMin(i),unit=Math.round(min/t.qty*10)/10;return `<button type="button" class="cardTier${i===2?' best':''}" onclick="cardOrder(${i})"><b>${t.label}</b>${cardTierTag(i)?`<em>${cardTierTag(i)}</em>`:''}<strong>${money(min)}~</strong><span class="unit">장당 약 ${unit.toLocaleString('ko-KR')}원</span><small>배송비 별도</small></button>`}).join('');
 return `<section class="cardOrder" aria-labelledby="cardOrderTitle">
  <div class="cardOrderHead"><div><small class="cardEyebrow">통합 명함 주문</small><h2 id="cardOrderTitle">명함은 수량부터 고르세요</h2><p>100매부터 2,000매까지 한 주문창에서 가격을 비교하고 바로 주문할 수 있어요. 500매가 기본 선택이에요.</p></div><button type="button" class="outline cardOpen" onclick="cardOrder(2)">명함 주문창 열기 · ★500매</button></div>
  <div class="cardTiers">${tiles}</div>
  <p class="cardNote">100매·200매는 <b>소량 인디고(디지털)</b>, 500매 이상은 <b>일반지 명함(합판)</b>이에요. 표시가는 상품가이며 <b>상품가 + 예상 배송비 = 총액</b>은 주문창에서 확인할 수 있어요 · 일부 상품 5만 원 이상 무료배송</p>
 </section>`
}
function cardOrderInline(d){
 const tier=d.id===36?Math.min(4,2+d.q):(d.q<=1?d.q:2);
 return `<button type="button" class="cardInline" onclick="cardOrder(${tier})"><span><b>명함 5가지 수량 한눈에 비교</b><small>100매(소량 인디고) · 200매(소량 인디고) · 500매(★ 가성비 추천 · 일반지 ${money(cardTierMin(2))}~) · 1,000매 · 2,000매</small></span><em>통합 명함 주문창 →</em></button>`
}
