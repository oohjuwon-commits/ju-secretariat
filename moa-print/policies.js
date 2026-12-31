// 통합 v2 데모용 정책 문안 — 사업자·연락처 정보는 정식 오픈 전 검수용 임시 표기입니다.
const policies={
 returns:{
  label:'취소·교환·환불',title:'주문제작 상품 취소·교환·환불',intro:'인쇄를 시작하기 전에 마지막으로 확인해 주세요.',
  sections:[
   ['시안 확인과 제작 전 취소','최종 시안의 이름, 연락처, 날짜, 앞뒷면 순서와 재단 여백을 살펴보세요. 주문한 용지와 수량도 확인해 주세요. 수정이나 취소가 필요하면 주문번호와 함께 고객센터로 바로 알려 주세요. 제작 진행 여부를 확인해 안내해 드립니다.'],
   ['단순 변심과 청약철회','소비자는 원칙적으로 계약 내용을 적은 서면을 받은 날부터 7일 이내에 청약을 철회할 수 있습니다. 상품을 더 늦게 받았다면 상품을 받은 날부터 7일입니다.',orderNotice.reason,orderNotice.exception],
   ['인쇄 불량 또는 다른 상품이 도착했다면','주문번호와 함께 잘못된 부분을 알려 주세요. 사진이 있으면 확인에 도움이 됩니다. 확인 후 재제작, 교환 또는 환불을 안내합니다.','표시·광고 또는 계약과 다른 상품은 받은 날부터 3개월 이내이면서 그 사실을 안 날 또는 알 수 있었던 날부터 30일 이내에 청약을 철회할 수 있습니다.'],
   ['반품 비용과 환불 시점','단순 변심으로 반품할 때는 소비자가, 표시·광고 또는 계약과 다른 상품의 반품 비용은 판매자가 부담합니다. 반품 주소는 고객센터로 문의해 주세요.','청약철회 시 상품을 돌려받은 날부터 3영업일 이내에 환급합니다. 아직 공급하지 않은 경우에는 청약철회일부터 3영업일 이내에 환급합니다. 카드 결제는 결제 취소를 지체 없이 요청합니다.'],
   ['신청 방법','굿포트 고객센터 [정식 오픈 전 검수용 데모]로 주문번호와 요청 내용을 알려 주세요. 이 안내는 법령에서 보장하는 소비자의 권리를 제한하지 않습니다.']
  ]},
 privacy:{
  label:'개인정보 처리방침',title:'개인정보 처리방침',intro:'통합 v2 데모에서 브라우저에 저장되는 정보와 확인 사항입니다.',
  sections:[
   ['데모 이용 시 유의 사항','실제 고객의 이름, 연락처나 주소가 들어 있는 명함·청첩장 파일을 올리지 마세요. 예시 정보와 사용 권한이 있는 테스트 파일만 사용해 주세요.'],
   ['브라우저에 저장되는 정보','찜한 상품, 장바구니, 편집 중인 디자인 초안은 이 브라우저(기기)에만 저장됩니다. 브라우저의 사이트 데이터를 지우면 함께 삭제됩니다.','통합 v2 데모에서는 회원가입, 주문 저장, 파일의 서버 전송, 결제가 진행되지 않으며 운영자의 서버로 개인정보를 보내지 않습니다.'],
   ['처리 목적과 항목(정식 오픈 후)','정식 오픈 후에는 회원 관리, 주문·배송 안내, 견적 응대, 세금계산서 발행을 위해 이름, 연락처, 이메일, 주소, 주문 사양과 첨부 파일을 수집하고 수집 목적 달성 또는 삭제 요청 처리 시까지 보관합니다. 구체적인 내용은 정식 오픈 전에 다시 안내합니다.'],
   ['처리위탁과 제3자 제공','정식 판매 시 인쇄·후가공 제작과 배송을 맡기는 업체에 주문에 필요한 정보만 전달할 예정입니다. 수탁 업체와 업무 범위는 실제 계약을 확인한 뒤 정식 오픈 전에 안내합니다.'],
   ['정보 보호와 선택권','주문과 첨부 파일은 접근 권한을 제한해 관리합니다. 브라우저의 사이트 데이터 저장을 차단하면 편집·저장 기능이 제한될 수 있지만, 상품 열람은 제한되지 않습니다.'],
   ['열람·정정·삭제 및 처리정지','본인 또는 법정대리인은 개인정보 열람, 정정, 삭제, 동의 철회 또는 처리정지를 요청할 수 있습니다. 연락처는 [정식 오픈 전 검수용 데모]입니다.']
  ]},
 terms:{
  label:'이용약관',title:'굿포트 이용약관',intro:'통합 v2 데모 서비스에 적용됩니다.',
  sections:[
   ['이용 범위','상품과 규격 비교, 예상 가격 계산, 디자인 편집, 견적서 확인 기능을 제공합니다. 통합 v2 데모에서는 결제, 주문 저장, 제작, 배송 또는 세금계산서 발행이 진행되지 않습니다.'],
   ['디자인과 파일','직접 만든 자료 또는 이용 허락을 받은 자료만 사용해 주세요. 타인의 개인정보나 저작권을 침해하는 자료를 올릴 수 없습니다. 파일에 대한 권리는 원래 권리자에게 있습니다.'],
   ['주문과 수정','등록된 규격과 옵션만 선택할 수 있습니다. 편집 시안은 화면 확인용이며, 인쇄 전에는 재단 여백, 인쇄 색상, 면수와 오탈자 검수가 필요합니다. 표시된 가격과 배송비는 예시입니다.'],
   ['서비스 이용과 문의','점검이나 장애로 일시적으로 기능이 제한될 수 있습니다. 중요한 이용 조건은 변경 전에 사이트에서 안내합니다. 문의 연락처: [정식 오픈 전 검수용 데모]']
  ]},
 seller:{
  label:'사업자 정보',title:'사업자 정보',intro:'정식 오픈 전 검수용 데모 화면입니다.',
  sections:[
   ['운영 사업자','상호 [정식 오픈 전 검수용 데모]','대표 [정식 오픈 전 검수용 데모]','사업자등록번호 [정식 오픈 전 검수용 데모]','통신판매업 신고 [정식 오픈 전 검수용 데모]','주소 [정식 오픈 전 검수용 데모]'],
   ['고객센터','상담 시간 10:00~17:00 · 전화 [정식 오픈 전 검수용 데모] · 이메일 [정식 오픈 전 검수용 데모]','상품과 주문에 관한 문의는 정식 오픈 후 안내되는 고객센터로 접수해 주세요.']
  ]}
};
function policyBody(key){
 const p=policies[key];
 return `<div class="legalBody"><div class="legalInfo"><strong>통합 v2 데모</strong><p>[굿포트 통합 v2 데모 · 실제 결제/발주 및 가격 공식 확정 전] 상품·가격·디자인·견적을 미리 확인하는 단계입니다. 실제 결제·인쇄·배송은 진행되지 않습니다.</p></div>
 ${p.sections.map(([title,...ps])=>`<section><h2>${title}</h2>${ps.map(s=>`<p>${s}</p>`).join('')}</section>`).join('')}
 <small>안내 기준일 2026년 12월 31일</small></div>`
}
function policyPage(key){
 const p=policies[key];
 $('main').innerHTML=`<section class="flowPage policyPage">${pageHeading(p.title,p.intro)}
 <nav aria-label="이용 안내">${Object.entries(policies).map(([k,v])=>`<a href="#policy/${k}" ${key===k?'aria-current="page"':''}>${v.label}</a>`).join('')}</nav>
 ${policyBody(key)}<a class="outline" href="#list/0">전체 상품 보기</a></section>`
}
function readPolicy(key){
 show(policies[key].title,policyBody(key)+'<button type="button" class="mainbtn" onclick="dial.close()">확인하고 돌아가기</button>',true)
}
function consentFields(){
 return `<section class="consentPanel" aria-labelledby="noticeHeading">
 <h2 id="noticeHeading">주문 전 확인</h2>
 <p>통합 v2 데모입니다. 입력한 내용은 서버에 저장·전송되지 않으며 실제 제작은 진행되지 않습니다.</p>
 <label class="approve"><input type="checkbox" required name="proof">${orderNotice.proof}</label>
 <div class="noticeCustom"><h3>주문제작 상품의 청약철회 제한</h3>
 <p>${orderNotice.reason}</p><p><b>${orderNotice.exception}</b></p>
 <button class="legalLink" type="button" onclick="readPolicy('returns')">취소·교환·환불 기준 보기</button>
 <label class="approve"><input type="checkbox" required name="custom">${orderNotice.custom}</label></div>
 <div class="noticeLinks"><button type="button" class="legalLink" onclick="readPolicy('privacy')">개인정보 처리방침</button><button type="button" class="legalLink" onclick="readPolicy('terms')">이용약관</button></div>
 <label class="approve"><input type="checkbox" required name="storage">${orderNotice.storage}</label>
 </section>`
}
function consentReceipt(o){
 if(!o.confirmation)return '';
 const c=o.confirmation;
 return `<details class="consentRecord"><summary>주문 확인·동의 내역</summary>
 <p>${esc(new Date(c.at).toLocaleString('ko-KR',{timeZone:'Asia/Seoul'}))} (한국 시간)</p>
 ${['proof','reason','exception','custom','storage'].map(k=>`<p>${esc(c.notice[k])}</p>`).join('')}
 <small>안내문 버전 ${esc(c.notice.version)} · 통합 v2 데모</small></details>`
}
