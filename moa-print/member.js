// 통합 v2 데모: 회원·로그인·비회원 주문 조회는 서버 연동 전이라 안내 화면만 제공합니다.
function memberNav(){}
function memberPage(kind){
 const title={guest:'비회원 주문 조회',signup:'회원가입',login:'로그인'}[kind]||'로그인';
 document.title=title+' | 굿포트';
 const msg=kind==='guest'
  ?'주문 조회는 정식 오픈 후 제공됩니다. 통합 v2 데모에서는 주문이 서버에 저장되지 않습니다.'
  :'회원가입·로그인은 정식 오픈 후 연결됩니다. 지금은 로그인 없이 상품·가격·디자인·견적을 모두 둘러볼 수 있어요.';
 $('main').innerHTML=`<section class="memberPage"><h1>${title}</h1>
 <div class="demoNoticeBox"><b>[굿포트 통합 v2 데모 · 실제 결제/발주 및 가격 공식 확정 전]</b><p>${msg}</p>
 <div class="routeList"><button class="mainbtn" onclick="go('easy')">간편 주문 보기</button><button class="outline" onclick="go('list/0')">전체 상품 보기</button></div></div></section>`
}
function profileSummary(){
 return `<section class="memberSummary"><div><h2>마이페이지</h2><p>찜한 상품·장바구니·내 디자인은 이 브라우저에만 저장됩니다. 회원가입과 주문 내역은 정식 오픈 후 제공됩니다.</p></div>
 <div class="memberButtons"><a class="outline" href="#saved">찜한 상품</a><button class="mainbtn" onclick="basket()">장바구니</button></div></section>`
}
function buyerOptions(){
 return `<div class="buyerM"><b>비회원 주문 · 통합 v2 데모</b><p>회원가입 없이 진행하며, 이 단계에서는 주문이 저장되지 않습니다.</p><input type="hidden" name="buyer" value="guest"><a href="#login">로그인 안내</a></div>`
}
function orderBadge(o,admin=false){
 if(!o.kind)return '';
 const label={business:'사업자회원',personal:'일반회원',guest:'비회원'}[o.kind]||'비회원';
 return `<div class="orderKind">${label} 주문</div>`
}
