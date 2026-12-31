// 고객용 주문 화면 — 통합 v2 데모에서는 서버 저장·결제·발주를 호출하지 않습니다.
const userSite=window.MOA||{};
function deliveryForm(){
 return `<form id="deliveryForm" class="easyForm">${buyerOptions()}<h2>수령 정보</h2><p>통합 v2 데모입니다. 입력한 내용은 서버로 전송·저장되지 않습니다. 실제 개인정보 대신 예시 값을 사용해 주세요.</p>
 <div class="address"><label>수령인<input name="name" required maxlength="40" placeholder="예시상점"></label><label>연락처<input name="phone" required maxlength="18" type="tel" pattern="[0-9 \\-]{8,18}" placeholder="010-0000-0000"></label></div>
 <label>배송지<input name="addr" required maxlength="170" placeholder="도로명 주소와 상세 주소"></label>
 <label>요청 사항 (선택)<input name="memo" maxlength="150"></label>
 ${consentFields()}</form>`
}
function finishOrder(){
 if(!cart.every(allowed))return toast(inactiveText);
 if(!cart.length)return;
 const f=$('deliveryForm');if(!f||!f.reportValidity())return;
 const data=Object.fromEntries(new FormData(f));
 if(!data.name.trim()||!data.addr.trim()||data.phone.replace(/\D/g,'').length<8){$('checkoutError').textContent='수령인, 연락처와 주소를 확인해 주세요.';return}
 if(!data.proof||!data.custom||!data.storage){$('checkoutError').textContent='주문 전 확인 항목에 모두 동의해 주세요.';return}
 show('굿포트 통합 v2 데모 · 실제 결제/발주 및 가격 공식 확정 전', `<div class="demoNotice">
  <p><b>지금은 통합 v2 데모예요.</b> 상품·가격·디자인·견적까지 확인할 수 있고, <b>실제 결제·주문 저장·인쇄 발주는 아직 연결되지 않았습니다.</b></p>
  <p>입력하신 수령 정보와 동의 내용은 서버로 전송되거나 저장되지 않아요. 정식 오픈 후 주문·결제가 연결됩니다.</p>
  <div class="routeList"><button class="mainbtn" onclick="dial.close();quote(cart,true)">예상 견적서 보기</button><button class="outline" onclick="dial.close()">장바구니로 돌아가기</button></div>
 </div>`)
}
function requestCard(o){
 return `<div class="request"><b>맞춤 견적 · ${esc(o.state||'접수')}</b><p>${esc(o.note||'')}</p><small>${esc(o.date||'')} · ${esc(o.ref||'')}</small></div>`
}
async function reorder(i){
 const rows=structuredClone(orders[i].lines);
 if(!rows.every(allowed))return toast(inactiveText);
 try{
  for(const d of rows){delete d.fixed;delete d.freight;delete d.remote}
  if(!save('cart',cart.concat(rows)))throw Error();
  cart.push(...rows);count();basket();toast('현재 단가로 다시 담았어요.')
 }catch{toast('장바구니에 담지 못했습니다. 브라우저 저장 공간을 확인해 주세요.')}
}
function syncOrders(){}
function getRemoteFile(){toast('통합 v2 데모에서는 서버에 저장된 파일을 불러오지 않습니다.')}
