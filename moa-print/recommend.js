// Curated examples. Each choice uses a catalog product and a registered size.
const printIdeas=[
 {key:'open',label:'가게 오픈',group:3,title:'새 가게를 소개할 때',picks:[
 [23,1,'시범 영업 기간에 이웃 가게에 건넬 안내장을 20장 준비하세요.'],[0,0,'영업시간과 예약 번호를 적어 계산대에 놓아 보세요.'],[15,0,'첫 방문 때 바로 쓸 수 있는 적립 카드를 건네세요.']]},
 {key:'cafe',label:'카페·배달',group:2,title:'포장에 매장 이름을 남길 때',picks:[
 [37,2,'봉투를 닫을 때 로고 스티커를 붙여 보세요.'],[15,1,'도장을 찍을 자리를 넉넉하게 남겨 두세요.'],[24,0,'보관 방법과 감사 인사를 함께 담으세요.']]},
 {key:'office',label:'기업·사무',group:5,title:'거래처에 서류를 보낼 때',picks:[
 [39,0,'A4 서류를 펼쳐 넣을 수 있는 크기입니다.'],[36,0,'한 면에는 담당자 이름을, 뒷면에는 회사 정보를 담으세요.'],[2,1,'서류와 함께 보낼 한 장짜리 회사 소개서에 적합해요.']]},
 {key:'wedding',label:'결혼 준비',group:4,title:'초대부터 답례까지',picks:[
 [25,0,'예식 날짜와 장소를 한눈에 읽히도록 배치하세요. 봉투는 포함되지 않아요.'],[37,0,'두 분의 이니셜로 답례품 포장을 마무리하세요.'],[24,1,'손글씨로 감사 인사를 적을 공간을 남겨 보세요.']]},
 {key:'gift',label:'감사 선물',group:4,title:'선물에 마음을 담을 때',picks:[
 [24,0,'받는 분의 이름을 적을 자리를 남겨 보세요.'],[14,0,'세로로 긴 카드에 브랜드 이야기를 짧게 써 보세요.'],[37,1,'종이 포장 위에 정사각 로고를 붙여 보세요.']]},
 {key:'promo',label:'행사 홍보',group:6,title:'행사 소식을 알릴 때',picks:[
 [38,1,'나눠 줄 전단지 뒷면에 약도를 넣어 보세요.'],[5,0,'매장 입구와 계산대에 붙일 행사 포스터를 같은 디자인으로 10장 준비하세요.'],[23,2,'참가자에게 나눠 줄 소량의 안내문을 준비하세요.']]}
];
function recommendPage(key){
 document.title='AI 추천 미리보기 | 모아인쇄';
 const selected=printIdeas.findIndex(x=>x.key===key);
 $('main').innerHTML=`<section class="ideas">
  <div class="ideasIntro"><strong><span aria-hidden="true">✦</span> AI 추천 <small>미리보기</small></strong>
  <h1>어떤 일을 준비하고 계세요?</h1>
  <p>지금은 모아인쇄가 미리 고른 상품을 보여드려요. AI 맞춤 추천은 준비 중입니다.</p></div>
  <div class="ideaTopics" role="group" aria-label="인쇄 목적">${printIdeas.map((x,i)=>`<button type="button" onclick="chooseIdea(${i})" aria-controls="ideaResults">${x.label}</button>`).join('')}</div>
  <div id="ideaResults"></div></section>`;
 chooseIdea(Math.max(0,selected),false)
}
function chooseIdea(i,remember=true){
 const item=printIdeas[i];
 if(!item)return;
 if(remember)history.replaceState(null,'','#ai/'+item.key);
 document.querySelectorAll('.ideaTopics button').forEach((b,k)=>b.setAttribute('aria-pressed',String(i===k)));
 const rows=item.picks.map(([id,size])=>withSize(fresh(id),size));
 $('ideaResults').innerHTML=`<div class="ideasHead"><h2 aria-live="polite">${item.title}</h2><a href="#collection/${item.group}">관련 상품 더보기</a></div>
 <div class="ideaProducts">${rows.map((d,j)=>{
  const p=items[d.id],spec=formatSize(p.s[d.size]);
  return `<article>
   <button class="ideaImage" aria-label="${p.name} 상품 보기" onclick="ideaProduct(${d.id},${d.size})"><img src="${pic(d.id)}" alt=""></button>
   <h3>${p.name}</h3><p>${item.picks[j][2]}</p>
   <div class="ideaPrice"><span>${spec} · ${units(d)}</span><strong>${money(price(d))}</strong></div>
   <div class="ideaActions"><button onclick="ideaProduct(${d.id},${d.size})">상품 보기</button>
   <button onclick="Studio.sized(${d.id},${d.size})">간편 편집</button></div>
  </article>`
 }).join('')}</div>
 <div class="ideaSum"><div><b>세 상품을 함께 준비하면</b><p>상품 ${money(amountOf(rows))} · 예상 배송비 ${money(delivery(rows))}</p></div>
 <strong>약 ${money(amountOf(rows)+delivery(rows))}</strong></div>
 <p class="ideaNote">표시된 규격과 수량 기준의 예시 견적입니다. 상품 보기에서 주문 가능한 규격과 수량을 확인하세요.</p>`
}
function ideaProduct(id,size){
 if(!hasSize(id,size))return;
 history.pushState({options:withSize(fresh(id),size)},'','#p/'+id);
 render()
}
