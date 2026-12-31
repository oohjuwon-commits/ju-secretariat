// ===== 굿포트(GOODPORT) 통합 v2 — 통합 카테고리 · 맞춤 박스 제작 · 박스 단위 포장재 · AI·SNS 구독 · 지원금 체크 =====
const GP_SIGN_IDS=[40,41,42,43,44];

/* ---------- 금액·배송비 안내 (TOP2: 상품가 + 예상 배송비 = 총액) ---------- */
function gpShipFor(d){
 const p=items[d.id];
 if(!p||GP_SIGN_IDS.includes(d.id))return {kind:'ask',amount:price(d),ship:null,total:null,label:'배송비 별도 확인'};
 const amount=price(d),ship=delivery([d]);
 if(ship===0&&amount>=50000)return {kind:'free',amount,ship:0,total:amount,label:'5만 원 이상 무료배송'};
 return {kind:'paid',amount,ship,total:amount+ship,label:'예상 배송비 '+money(ship)};
}
function gpTotalNote(id){
 if(quoteOnly(id))return '';
 const d=startingSpec(id);if(!d)return '';
 const info=gpShipFor(d);
 if(info.kind==='ask')return `<p class="gpTotalNote ask">상품가 ${money(info.amount)} + <b>${info.label}</b></p>`;
 if(info.kind==='free')return `<p class="gpTotalNote free">상품가 ${money(info.amount)} + 배송비 무료 = <b>총액 ${money(info.total)}</b><span>${info.label}</span></p>`;
 return `<p class="gpTotalNote">상품가 ${money(info.amount)} + 예상 배송비 ${money(info.ship)} = <b>총액 ${money(info.total)}</b></p>`;
}
function gpDetailTotalHTML(d){
 const info=gpShipFor(d);
 if(info.kind==='ask')return `<span>상품가 ${money(info.amount)}</span><i>+</i><span>배송비 별도 확인</span><i>=</i><b>총액 별도 확인</b>`;
 if(info.kind==='free')return `<span>상품가 ${money(info.amount)}</span><i>+</i><span>배송비 무료</span><i>=</i><b>총액 ${money(info.total)}</b><em>${info.label}</em>`;
 return `<span>상품가 ${money(info.amount)}</span><i>+</i><span>예상 배송비 ${money(info.ship)}</span><i>=</i><b>총액 ${money(info.total)}</b>`;
}

/* ---------- 헤더 통합 카테고리 활성 표시 ---------- */
function gpHeaderUI(kind,val){
 let cur='';
 if(kind==='gp')cur=val;
 else if(kind==='list'||kind==='p'||kind==='collection')cur='print';
 document.querySelectorAll('#gpbar a').forEach(a=>a.classList.toggle('current',a.dataset.gp===cur));
}

/* ---------- 홈: 굿포트 통합 카테고리 ---------- */
function gpHomeCats(){
 const cats=[
  ['print','인쇄 주문','명함·전단지·스티커·배너 17종','#list/0','01','#e8f1ff','#1f4f97'],
  ['goodpulp','배달·포장재','굿펄프 용기·포장재 99종','#gp/goodpulp','02','#e7f6ec','#1c6b3b'],
  ['box','맞춤 박스 제작','단상자·택배박스·맞춤 견적','#gp/box','03','#fff1dc','#8a5a0b'],
  ['boxbulk','박스 단위 포장재','용기·포장재를 박스 단위로','#gp/boxbulk','04','#efebff','#4d40df'],
  ['gport','AI·SNS 구독','매달 콘텐츠·홍보물 관리','#gp/gport','05','#fdeaf3','#a3246a'],
  ['grant','지원금 체크','2027 정부지원금 공개 공고','#gp/grant','06','#e6f4f7','#14606d']
 ];
 return `<section class="gpCats" aria-labelledby="gpCatsTitle">
  <div class="gpCatsHead"><div><small class="gpEyebrow">GOODPORT 통합 카테고리</small><h2 id="gpCatsTitle">인쇄·포장·박스·AI 한 집에서</h2></div><p>지금 필요한 것부터 골라 보세요.</p></div>
  <div class="gpCatsGrid">${cats.map(([k,t,d,href,no,bg,fg])=>`<a class="gpCat" data-gp="${k}" href="${href}" style="--bg:${bg};--fg:${fg}"><i>${no}</i><b>${t}</b><small>${d}</small><span>보기 →</span></a>`).join('')}</div>
 </section>`;
}

/* ---------- TOP5: 디자인 파일 없이도 주문 ---------- */
function gpNoFile(){
 show('디자인 파일이 없어도 주문할 수 있어요',`<div class="gpNoFile">
  <p>가진 파일이 없어도 괜찮아요. <b>무료 템플릿으로 직접 만들거나</b>, <b>상담으로 디자인을 맡기세요.</b></p>
  <div class="routeList">
   <button class="mainbtn" onclick="dial.close();move('templates')">무료 템플릿으로 만들기</button>
   <button class="outline" onclick="dial.close();requestForm('디자인 파일 없이 제작 문의 — 상품·수량·용도를 적어 주세요',true)">상담으로 주문하기</button>
   <button class="outline" onclick="dial.close();move('list/0')">파일 있어요, 바로 주문</button>
  </div>
  <ul class="gpChecks">
   <li>회원가입 없이 견적 확인</li>
   <li>결제 후 파일·시안 전달 가능</li>
   <li>인쇄 전 최종 시안을 먼저 확인</li>
  </ul>
 </div>`);
}

/* ---------- TOP4: 사장님 세트 상품 3종 ---------- */
const GP_SETS=[
 {k:'open',name:'오픈 첫날 세트',price:57900,tag:'가게 문을 여는 날 필요한 4가지',items:[[36,'양면 명함 500매'],[40,'PET 배너 1장'],[44,'폼보드 메뉴판 1장'],[37,'배달 포장 스티커 1,000매']]},
 {k:'delivery',name:'배달·포장 시작 세트',price:36900,tag:'봉인 스티커·재주문 쿠폰·감사 엽서',items:[[37,'배달 포장 스티커 1,000매'],[15,'도장 쿠폰 100매'],[24,'감사 엽서 20매']]},
 {k:'newmenu',name:'신메뉴 알리기 세트',price:49900,tag:'가게 안·밖·손님 손에 신메뉴를 한 번에',items:[[44,'폼보드 메뉴판 1장'],[40,'PET 배너 1장'],[15,'도장 쿠폰 100매']]}
];
function gpSetSection(){
 return `<section class="gpSets" aria-labelledby="gpSetTitle">
  <div class="gpSetsHead"><div><small class="gpEyebrow">사장님 세트</small><h2 id="gpSetTitle">고민 말고, 세트로 한 번에</h2></div><em class="gpWarn">예시 세트 · 가격 확정 전</em></div>
  <div class="gpSetsGrid">${GP_SETS.map((s,i)=>`<article class="gpSet"><small>세트 0${i+1}</small><h3>${s.name}</h3><p>${s.tag}</p><ul>${s.items.map(([id,label])=>`<li>${label}</li>`).join('')}</ul><strong>${money(s.price)}</strong><div class="gpSetBtns"><button type="button" class="outline" onclick="gpSetSheet('${s.k}')">구성 보기</button><button type="button" class="mainbtn" onclick="gpSetAsk('${s.k}')">상담 신청</button></div></article>`).join('')}</div>
  <p class="gpSmall">세트 구성과 가격은 예시이며 정식 오픈 전 확정됩니다. 구성 상품은 각각 주문·배송됩니다.</p>
 </section>`;
}
function gpSetFind(k){return GP_SETS.find(s=>s.k===k);}
function gpSetSheet(k){
 const s=gpSetFind(k);if(!s)return;
 show(s.name+' · 구성',`<div class="gpSetSheet">
  <p>${s.tag}</p>
  <ul class="gpSetItems">${s.items.map(([id,label])=>`<li><a href="#p/${id}" onclick="dial.close()">${label} · ${items[id].name} →</a></li>`).join('')}</ul>
  <p class="gpSetPrice">세트가 <b>${money(s.price)}</b> <em>예시 세트 · 가격 확정 전</em></p>
  <div class="routeList"><button class="mainbtn" onclick="gpSetAsk('${k}')">이 세트 상담 신청</button><button class="outline" onclick="dial.close()">닫기</button></div>
 </div>`);
}
function gpSetAsk(k){
 const s=gpSetFind(k);if(!s)return;
 requestForm(`${s.name}(${money(s.price)}) 상담 신청 — ${s.items.map(([,l])=>l).join(' + ')}`,true);
}

/* ---------- 홈: 상황별 통합 배너 (01 강조) ---------- */
function situationBanner(){
 return `<section class="situations" aria-labelledby="sitTitle">
  <div class="sitHead"><h2 id="sitTitle">사장님, 어떤 준비 중이세요?</h2><p>지금 필요한 것부터 시작하세요</p></div>
  <div class="sitGrid four">
   <a class="sitCard sitOpen sitMain" href="#list/0"><i class="sitNo">01</i><small class="sitBrand">굿포트 인쇄</small><h3>인쇄 주문 · 가게 오픈 준비</h3><p>명함·전단지·배너·스티커로 오픈 소식을 알리세요. 17종 182조합 가격을 바로 확인할 수 있어요.</p><span class="sitGo">오픈 준비 인쇄물 보기 →</span></a>
   <a class="sitCard sitDelivery" href="#gp/goodpulp"><i class="sitNo">02</i><small class="sitBrand">굿펄프</small><h3>배달·포장재</h3><p>굿펄프 스마트스토어의 친환경 용기·포장재를 한눈에.</p><span class="sitGo">굿펄프 포장재 보기 →</span></a>
   <a class="sitCard sitBox" href="#gp/box"><i class="sitNo">03</i><small class="sitBrand">굿포트 박스 제작</small><h3>박스 제작</h3><p>단상자·택배박스·맞춤 박스를 견적 상담하세요.</p><span class="sitGo">박스 제작 보기 →</span></a>
   <a class="sitCard sitMonthly" href="#gp/gport"><i class="sitNo">04</i><small class="sitBrand">굿포트 AI·SNS</small><h3>AI·SNS 구독 <em class="sitSoon">준비 중</em></h3><p>매달 올릴 콘텐츠와 홍보물을 굿포트가 챙겨요.</p><span class="sitGo">굿포트 구독 안내 →</span></a>
  </div>
 </section>`;
}

/* ---------- GP 페이지 라우터 ---------- */
function gpPage(val){
 const pages={goodpulp:gpGoodpulp,box:gpBox,boxbulk:gpBoxbulk,gport:gpGport,grant:gpGrant};
 const fn=pages[val];
 if(!fn){go('home');return}
 fn();
 window.scrollTo(0,0);
}
function gpPageHead(eye,title,caption){
 document.title=title+' | 굿포트';
 return `<div class="bread"><a href="#home">홈</a> / 굿포트 통합 카테고리 / ${title}</div><div class="gpHead"><small class="gpEyebrow">${eye}</small><h1>${title}</h1><p>${caption}</p></div>`;
}
function gpSoon(text='이 기능은 정식 오픈 후 연결됩니다.'){
 show('정식 오픈 준비 중',`<div class="demoNotice"><p>${text}</p><div class="routeList"><button class="mainbtn" onclick="dial.close()">확인</button></div></div>`);
}

/* ---------- 배달·포장재 (굿펄프) ---------- */
function gpGoodpulp(){
 const cats=GOODPULP_CATS.slice(1).map(c=>[c,GOODPULP_PRODUCTS.filter(p=>p.cat===c).length]);
 const top=GOODPULP_PRODUCTS.filter(p=>p.status==='판매중').slice(0,8);
 document.title='배달·포장재 (굿펄프) | 굿포트';
 $('main').innerHTML=`<section class="gpPage">
 ${gpPageHead('배달·포장재 · 굿펄프','배달·포장재 (굿펄프)','굿펄프는 펄프·종이 포장용기를 판매하는 배달 포장재 브랜드예요. 스마트스토어에서 바로 구매할 수 있어요.')}
 <div class="gpNotice"><b>굿펄프 공개 판매가 기준</b> · 가격·재고는 스마트스토어 공개 정보(2026-12-29 수집)이며 변동될 수 있어요.</div>
 <div class="gpCatTiles">${cats.map(([c,n])=>`<button type="button" onclick="gpBulkBrand('goodpulp','${gpA(c)}')"><b>${c}</b><span>${n}개</span></button>`).join('')}</div>
 <div class="gpCtaRow"><a class="mainbtn" href="https://smartstore.naver.com/goodpulp" target="_blank" rel="noopener noreferrer">굿펄프 스마트스토어에서 보기 ↗</a><a class="outline" href="#gp/boxbulk" onclick="gpBulkBrand('goodpulp','전체')">박스 단위 포장재 전체 99종 보기 →</a></div>
 <div class="head"><h2>굿펄프 대표 상품</h2><a href="#gp/boxbulk" onclick="gpBulkBrand('goodpulp','전체')">전체보기</a></div>
 <div class="gpBulkGrid">${top.map(gpGoodpulpCard).join('')}</div>
 </section>`;
}
function gpGoodpulpCard(p){
 return `<article class="gpBulkCard">
  <div class="gpBulkImg">${p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" onerror="this.style.display='none'">`:''}${p.status==='품절'?'<em class="gpSold">품절</em>':''}</div>
  <small class="gpBrandTag gpPulp">굿펄프</small>
  <h3>${esc(p.name)}</h3>
  <p>${esc(p.spec||p.cat)}</p>
  <strong>${money(p.price)}</strong>${p.orig&&p.orig>p.price?`<s>${money(p.orig)}</s>`:''}
  <a class="gpLink" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">스마트스토어에서 보기 ↗</a>
 </article>`;
}

/* ---------- 맞춤 박스 제작 (공개 박스 카탈로그 기반 · 굿포트 박스 제작 브랜드) ---------- */
const GP_BOXES=[
 {cat:'소형',name:'소형 박스 150×100×70',size:'150×100×70',gol:'B골',qty:'380장 묶음',use:'소형 제품·배송'},
 {cat:'소형',name:'소형 박스 160×120×70',size:'160×120×70',gol:'E골',qty:'320장 묶음',use:'소형 제품·배송'},
 {cat:'소형',name:'소형 박스 150×100×100',size:'150×100×100',gol:'E골',qty:'320장 묶음',use:'소형 제품·배송'},
 {cat:'소형',name:'소형 박스 210×120×65',size:'210×120×65',gol:'E골',qty:'280장 묶음',use:'소형 제품·배송'},
 {cat:'소형',name:'소형 박스 220×100×70',size:'220×100×70',gol:'E골',qty:'240장 묶음',use:'소형 제품·배송'},
 {cat:'소형',name:'소형 박스 200×100×80',size:'200×100×80',gol:'E골',qty:'160장 묶음',use:'소형 제품·배송'},
 {cat:'소형',name:'소형 박스 250×130×65',size:'250×130×65',gol:'E골',qty:'200장 묶음',use:'소형 제품·배송'},
 {cat:'중형',name:'중형 박스 340×260×75',size:'340×260×75',gol:'B골',qty:'80장 묶음',use:'중형 제품·배송'},
 {cat:'중형',name:'중형 박스 280×200×60',size:'280×200×60',gol:'B골',qty:'120장 묶음',use:'중형 제품·배송'},
 {cat:'중형',name:'중형 박스 300×230×60',size:'300×230×60',gol:'E골',qty:'120장 묶음',use:'중형 제품·배송'},
 {cat:'중형',name:'중형 박스 260×160×80',size:'260×160×80',gol:'B골',qty:'160장 묶음',use:'중형 제품·배송'},
 {cat:'중형',name:'중형 박스 250×180×60',size:'250×180×60',gol:'B골',qty:'150장 묶음',use:'중형 제품·배송'},
 {cat:'대형',name:'대형 박스 550×350×200',size:'550×350×200',gol:'A골',qty:'30장 묶음',use:'대형 제품·이사'},
 {cat:'대형',name:'대형 박스 600×400×300',size:'600×400×300',gol:'A골',qty:'25장 묶음',use:'대형 제품·이사'},
 {cat:'대형',name:'대형 박스 570×420×400',size:'570×420×400',gol:'A골',qty:'20장 묶음',use:'대형 제품·이사'},
 {cat:'대형',name:'대형 박스 600×500×450',size:'600×500×450',gol:'A골',qty:'20장 묶음',use:'대형 제품·이사'},
 {cat:'대형',name:'대형 박스 500×400×300',size:'500×400×300',gol:'A골',qty:'20장 묶음',use:'대형 제품·이사'},
 {cat:'대형',name:'대형 박스 400×400×400',size:'400×400×400',gol:'A골',qty:'20장 묶음',use:'대형 제품·이사'},
 {cat:'B형',name:'B형 십자조립 박스 100×100×70',size:'100×100×70',gol:'E골',qty:'180장 묶음',use:'십자조립'},
 {cat:'B형',name:'B형 십자조립 박스 150×150×100',size:'150×150×100',gol:'B골',qty:'100장 묶음',use:'십자조립'},
 {cat:'B형',name:'B형 십자조립 박스 190×140×90',size:'190×140×90',gol:'E골',qty:'120장 묶음',use:'십자조립'},
 {cat:'B형',name:'B형 십자조립 박스 230×170×110',size:'230×170×110',gol:'B골',qty:'90장 묶음',use:'십자조립'},
 {cat:'B형',name:'B형 가변 박스 270×180×180',size:'270×180×180',gol:'B골',qty:'100장 묶음',use:'높이 조절'}
];
const GP_BOX_CATS=['전체','소형','중형','대형','B형','맞춤 제작'];
let gpBoxCat='전체';
function gpBox(){
 document.title='맞춤 박스 제작 | 굿포트';
 $('main').innerHTML=`<section class="gpPage">
 ${gpPageHead('맞춤 박스 제작 · 굿포트 박스 제작','맞춤 박스 제작','단상자·택배박스부터 원하는 크기의 제작박스까지. 규격·골 종류·수량을 입력하면 견적 상담으로 이어져요.')}
 <div class="gpNotice"><b>박스 가격은 확정 전이에요.</b> 수량·골 종류·인쇄 여부에 따라 달라지므로 이 화면에서는 <b>상담 견적</b>만 안내해요.</div>
 <div class="gpTabs" id="gpBoxTabs">${GP_BOX_CATS.map(c=>`<button type="button" data-cat="${c}" class="${c===gpBoxCat?'on':''}" onclick="gpBoxSet('${c}')">${c}</button>`).join('')}</div>
 <div id="gpBoxMain"></div>
 <section class="gpBlock">
  <h2>골 종류(골판지)별 강도 참고</h2>
  <div class="gpGolGrid">
   <div><b>E골</b><span>두께 약 1.5mm</span><small>가벼운 제품(3kg 이하)에 적합</small></div>
   <div><b>B골</b><span>두께 약 3.0mm</span><small>5kg 이하 제품에 적합</small></div>
   <div><b>A골</b><span>두께 약 5.0mm</span><small>10kg 이하 제품에 적합</small></div>
   <div><b>BA골</b><span>두께 약 8.0mm</span><small>10~20kg 제품에 적합(참고)</small></div>
  </div>
 </section>
 <p class="gpSmall">무게 기준은 일반적인 참고치이며 원지·구조·압축강도에 따라 달라질 수 있어요.</p>
 <section class="gpBlock gpQuoteBox" aria-labelledby="gpBoxQuoteTitle">
  <h2 id="gpBoxQuoteTitle">맞춤 박스 제작 상담</h2>
  <p>원하는 가로·세로·높이와 골 종류·재질·인쇄 여부를 골라 주세요. 입력한 조건으로 상담을 신청할 수 있어요. (데모: 실제 접수·결제 없음)</p>
  <div class="gpBoxForm">
   <label>가로 (mm)<input id="gpBw" type="number" inputmode="numeric" min="50" max="2000" placeholder="예) 300"></label>
   <label>세로 (mm)<input id="gpBh" type="number" inputmode="numeric" min="50" max="2000" placeholder="예) 200"></label>
   <label>높이 (mm)<input id="gpBd" type="number" inputmode="numeric" min="30" max="2000" placeholder="예) 150"></label>
   <label>골 종류<select id="gpBg"><option>E골 (약 1.5mm · 3kg 이하 기준)</option><option>B골 (약 3.0mm · 5kg 이하 기준)</option><option>A골 (약 5.0mm · 10kg 이하 기준)</option><option>BA골 (약 8.0mm · 10~20kg 기준)</option></select></label>
   <label>재질<select id="gpBm"><option>실속형 (가격 우선)</option><option>강력형 (강도 우선)</option></select></label>
   <label>인쇄<select id="gpBi"><option>인쇄 없음</option><option>1도 인쇄</option></select></label>
   <label>희망 수량 (묶음)<input id="gpBq" type="number" inputmode="numeric" min="1" max="10000" placeholder="예) 10"></label>
  </div>
  <button type="button" class="mainbtn" onclick="gpBoxQuote()">이 조건으로 견적 상담하기</button>
  <p class="gpSmall">정식 오픈 시 자동견적으로 예상 금액을 확인하고, 인쇄·대량 주문은 별도 상담으로 이어집니다.</p>
 </section>
 </section>`;
 gpBoxRender();
}
function gpBoxSet(c){gpBoxCat=c;document.querySelectorAll('#gpBoxTabs button').forEach(b=>b.classList.toggle('on',b.dataset.cat===c));gpBoxRender();}
function gpBoxRender(){
 const box=$('gpBoxMain');if(!box)return;
 if(gpBoxCat==='맞춤 제작'){
  box.innerHTML=`<div class="gpCustomCard"><h3>원하는 규격이 없나요?</h3><p>가로·세로·높이와 골 종류를 입력하면 <b>맞춤 제작 박스</b>로 상담해 드려요. 아래 <b>맞춤 박스 제작 상담</b>에서 조건을 입력해 주세요.</p></div>`;
  return;
 }
 const list=gpBoxCat==='전체'?GP_BOXES:GP_BOXES.filter(b=>b.cat===gpBoxCat);
 box.innerHTML=`<div class="gpBoxGrid">${list.map(b=>`<article class="gpBoxCard">
  <div class="gpBoxIcon" aria-hidden="true">📦</div>
  <small class="gpBrandTag">굿포트 박스 제작 · ${b.cat}</small>
  <h3>${b.name}</h3>
  <dl><div><dt>골 종류</dt><dd>${b.gol}</dd></div><div><dt>묶음</dt><dd>${b.qty}</dd></div><div><dt>용도</dt><dd>${b.use}</dd></div></dl>
  <p class="gpBoxPrice">가격 확정 전 · 견적 문의</p>
  <button type="button" class="outline" onclick="gpBoxAsk('${b.name} · ${b.gol} · ${b.qty}')">이 규격 상담하기</button>
 </article>`).join('')}</div>`;
}
function gpBoxAsk(spec){
 requestForm(`박스 견적 상담 — ${spec} · 수량/인쇄 여부를 적어 주세요`,true);
}
function gpBoxQuote(){
 const w=+$('gpBw').value,h=+$('gpBh').value,d=+$('gpBd').value,q=+($('gpBq').value||1);
 if(!(w>=50&&w<=2000&&h>=50&&h<=2000&&d>=30&&d<=2000)){toast('가로·세로·높이는 50~2,000mm 범위로 입력해 주세요.');return;}
 if(!(q>=1&&q<=10000)){toast('희망 수량은 1~10,000묶음 범위로 입력해 주세요.');return;}
 const g=$('gpBg').value,m=$('gpBm').value,i=$('gpBi').value;
 gpBoxAsk(`${w}×${h}×${d} mm · ${g} · ${m} · ${i} · 희망 수량 ${q}묶음`);
}

/* ---------- 박스 단위 포장재 (굿펄프 99 + 굿포트 포장재(박스 단위) 대표 라인) ---------- */
const GP_BULK_LINE_A={
 cats:[['T시리즈',72],['초밥용기',52],['반찬/도시락',74],['종이/펄프/나무용기',125],['죽/탕/국',29],['잠금용기',46],['소스/델리/음료',68],['기타',39]],
 items:[
  {name:'T시리즈 사각 용기 250ml',mat:'PP',size:'115×115×30mm',pack:'500개 포장(50개×10)',use:'도시락·반찬·델리'},
  {name:'T시리즈 사각 용기 500ml',mat:'PP',size:'175×120×40mm',pack:'500개 포장(50개×10)',use:'도시락·반찬·델리'},
  {name:'T시리즈 사각 용기 1,200ml',mat:'PP',size:'230×180×45mm',pack:'300개 포장(50×6)',use:'도시락·반찬'},
  {name:'초밥 펄프 용기 0호',mat:'펄프',size:'138×80×24mm',pack:'800개입',use:'스시·롤·디저트'}
 ]
};
const GP_BULK_LINE_B={
 cats:['회·초밥','종이트레이','도시락','샐러드·반찬','베이커리','종이컵','알루미늄','펄프(바가스)','수산·정육','생분해 PLA','은박','잡화'],
 items:[
  {name:'펄프 도시락 용기 850ml · 투명뚜껑 (크라프트)',mat:'펄프',size:'850ml',pack:'500개입'},
  {name:'펄프 도시락 용기 1,000ml · 투명뚜껑 (크라프트)',mat:'펄프',size:'1,000ml',pack:'500개입'},
  {name:'사각 펄프 도시락 용기 (화이트)',mat:'펄프',size:'사각형',pack:'500개입'},
  {name:'종이 샌드위치 케이스 (크라프트)',mat:'종이',size:'샌드위치 케이스',pack:'800개입'},
  {name:'종이 샌드위치 케이스 (화이트)',mat:'종이',size:'샌드위치 케이스',pack:'500개입'},
  {name:'케이터링 박스 16호 (화이트)',mat:'종이 + PET 뚜껑',size:'167×112×45mm',pack:'200개입'},
  {name:'케이터링 박스 1호 (화이트)',mat:'종이 + PET 뚜껑',size:'325×135×55mm',pack:'200개입'},
  {name:'직사각 라운드 종이 용기 360ml · 투명뚜껑',mat:'종이',size:'360ml',pack:'300개입'},
  {name:'Y형 펄프 컵 (대) (화이트)',mat:'펄프',size:'대형',pack:'500개입 / 1,000개입'},
  {name:'원형 종이컵 450ml · 크라프트 종이뚜껑',mat:'종이',size:'450ml',pack:'500개입'},
  {name:'펄프 타원볼 770ml (크라프트)',mat:'펄프',size:'770ml',pack:'500개입'},
  {name:'정사각 종이 용기 (크라프트)',mat:'종이',size:'정사각형',pack:'300개입'},
  {name:'일회용 나무젓가락 20cm (무지)',mat:'대나무',size:'20cm',pack:'3,000개입'},
  {name:'종이 초밥도시락 모음 (EP시리즈)',mat:'종이',size:'모음',pack:'박스 단위(100개입부터)'},
  {name:'손잡이 케이크 박스',mat:'종이',size:'모음',pack:'박스 단위'},
  {name:'틴타이 각대봉투 (크라프트·화이트)',mat:'종이',size:'소·중',pack:'1,000장입'}
 ]
};
let gpBulkState={brand:'goodpulp',cat:'전체'};
let gpBulkPending=null;
function gpBulkBrand(brand,cat){
 gpBulkState={brand:brand,cat:cat||'전체'};
 if(location.hash!=='#gp/boxbulk'){gpBulkPending={brand:gpBulkState.brand,cat:gpBulkState.cat};location.hash='gp/boxbulk';return}
 gpBulkPageRender();
 window.scrollTo(0,0);
}
function gpBulkCat(c){gpBulkState.cat=c;gpBulkPageRender();}
function gpBoxbulk(){
 if(gpBulkPending){gpBulkState={brand:gpBulkPending.brand,cat:gpBulkPending.cat};gpBulkPending=null}
 else gpBulkState={brand:'goodpulp',cat:'전체'};
 document.title='박스 단위 포장재 | 굿포트';
 $('main').innerHTML=`<section class="gpPage">
 ${gpPageHead('박스 단위 포장재','박스 단위 포장재','사장님 매장에서 쓰는 용기·포장재를 박스(묶음) 단위로 모았어요. 굿펄프 공개 판매가는 그대로, 추가 라인업은 견적으로 안내해요.')}
 <div class="gpNotice"><b>굿펄프 제품은 스마트스토어에서 바로 구매</b> · <b>굿포트 포장재(박스 단위)</b> 대표 라인업은 가격 확정 전이라 <b>박스 단위 견적 문의</b>로 안내해요.</div>
 <div id="gpBulkMain"></div>
 <p class="gpSmall">굿펄프 판매가는 스마트스토어 공개 정보(2026-12-29 수집)이며 재고·가격은 변동될 수 있어요. 굿포트 포장재(박스 단위) 라인업은 공개 카탈로그 기준 대표 상품만 미리 보여드리며, 정식 오픈 시 전체 박스 단위 DB와 실시간 견적이 연동됩니다.</p>
 </section>`;
 gpBulkPageRender();
}
function gpBulkPageRender(){
 const box=$('gpBulkMain');if(!box)return;
 const tabs=[['goodpulp','굿펄프 ('+GOODPULP_PRODUCTS.length+')'],['lineA','굿포트 포장재 · 일회용 용기'],['lineB','굿포트 포장재 · 종이·펄프'],['all','전체 보기']];
 let html=`<div class="gpTabs gpBulkTabs">${tabs.map(([k,l])=>`<button type="button" class="${gpBulkState.brand===k?'on':''}" onclick="gpBulkBrand('${k}')">${l}</button>`).join('')}</div>`;
 if(gpBulkState.brand==='goodpulp'||gpBulkState.brand==='all')html+=gpBulkGoodpulpHTML();
 if(gpBulkState.brand==='lineA'||gpBulkState.brand==='all')html+=gpBulkLineAHTML();
 if(gpBulkState.brand==='lineB'||gpBulkState.brand==='all')html+=gpBulkLineBHTML();
 box.innerHTML=html;
}
function gpBulkGoodpulpHTML(){
 const counts=GOODPULP_CATS.map(c=>[c,c==='전체'?GOODPULP_PRODUCTS.length:GOODPULP_PRODUCTS.filter(p=>p.cat===c).length]);
 const list=gpBulkState.cat==='전체'?GOODPULP_PRODUCTS:GOODPULP_PRODUCTS.filter(p=>p.cat===gpBulkState.cat);
 return `<section class="gpBlock" id="gpBulkPulp">
  <div class="gpBlockHead"><h2>굿펄프 <small>${GOODPULP_PRODUCTS.length}종</small></h2><span class="gpBrandTag gpPulp">굿펄프 공개 판매가</span></div>
  <div class="gpChips">${counts.map(([c,n])=>`<button type="button" class="${gpBulkState.cat===c?'on':''}" onclick="gpBulkCat('${gpA(c)}')">${c} <span>${n}</span></button>`).join('')}</div>
  <div class="gpBulkGrid">${list.map(gpGoodpulpCard).join('')}</div>
 </section>`;
}
function gpBulkLineAHTML(){
 return `<section class="gpBlock" id="gpBulkLineA">
  <div class="gpBlockHead"><h2>굿포트 포장재(박스 단위) · 일회용 용기 <small>공개 목록 505종</small></h2><span class="gpBrandTag gpGood">굿포트 포장재(박스 단위)</span></div>
  <div class="gpChips readOnly">${GP_BULK_LINE_A.cats.map(([c,n])=>`<span>${c} <b>${n}</b></span>`).join('')}</div>
  <p class="gpSmall">8개 카테고리 505종(공개 목록 기준). 대표 상품의 규격·포장 수량만 먼저 보여드려요.</p>
  <div class="gpBulkGrid">${GP_BULK_LINE_A.items.map(it=>gpBulkItemCard(it,'gpGood')).join('')}</div>
 </section>`;
}
function gpBulkLineBHTML(){
 return `<section class="gpBlock" id="gpBulkLineB">
  <div class="gpBlockHead"><h2>굿포트 포장재(박스 단위) · 종이·펄프 <small>대표 16종</small></h2><span class="gpBrandTag gpGood">굿포트 포장재(박스 단위)</span></div>
  <div class="gpChips readOnly">${GP_BULK_LINE_B.cats.map(c=>`<span>${c}</span>`).join('')}</div>
  <div class="gpBulkGrid">${GP_BULK_LINE_B.items.map(it=>gpBulkItemCard(it,'gpGood')).join('')}</div>
 </section>`;
}
function gpA(s){return String(s).replace(/\\/g,'\\\\').replace(/'/g,"\\'")}
function gpBulkItemCard(it,cls){
 return `<article class="gpBulkCard gpBulkText">
  <small class="gpBrandTag ${cls}">굿포트 포장재(박스 단위)</small>
  <h3>${it.name}</h3>
  <p>${it.mat} · ${it.size}</p>
  <p class="gpPack">박스 단위: ${it.pack}</p>
  ${it.use?`<p class="gpUse">용도: ${it.use}</p>`:''}
  <p class="gpAsk">가격 확정 전 · 박스 단위 견적 문의</p>
  <button type="button" class="outline" onclick="gpBulkAsk('${gpA(it.name)}','${gpA(it.pack)}')">박스 단위 견적 문의</button>
 </article>`;
}
function gpBulkAsk(name,pack){
 requestForm('박스 단위 포장재 견적 문의 — '+name+' · '+pack+' · 수량을 적어 주세요',true);
}

/* ---------- AI·SNS 구독 (굿포트) ---------- */
const GP_TIERS=[
 ['라이트',19000,'사장님 사진 4장 기반 템플릿 피드 4장 + 캡션 + 주 1회 SNS 운영팁','수정 1회 · 게시 대행 제외'],
 ['스탠다드',49000,'이미지 4장 + 실사 기반 간편 숏폼 2개 + 캡션 + 승인 웹앱','수정 1회 · 게시 대행 제외'],
 ['든든케어',99000,'스탠다드 구성 + 네이버 플레이스·리뷰 답글 초안 + 정부지원금 공개 공고 알림','수정 1회 · 계정 접속·대리 제출 없음']
];
function gpGport(){
 document.title='AI·SNS 구독 (굿포트) | 굿포트';
 $('main').innerHTML=`<section class="gpPage">
 ${gpPageHead('AI·SNS 구독 · 굿포트','AI·SNS 구독 (굿포트)','사장님이 가게에 집중할 수 있게, 매달 올릴 SNS 콘텐츠와 홍보물을 굿포트가 챙겨 드려요.')}
 <div class="gpNotice"><b>준비 중 · 데모</b> · 요금과 구성은 정식 오픈 전 예시이며, 지금은 신청·결제가 연결되지 않아요.</div>
 <div class="gpTiers">${GP_TIERS.map(([name,price,desc,cond],i)=>`<article class="gpTier ${i===1?'best':''}"><small>${i===1?'★ 추천':'요금제 0'+(i+1)}</small><h3>${name}</h3><strong>월 ${money(price)}</strong><p>${desc}</p><em>${cond}</em></article>`).join('')}</div>
 <div class="gpCtaRow"><button type="button" class="mainbtn" onclick="gpSoon('굿포트 AI·SNS 구독은 정식 오픈 후 신청할 수 있어요. 지금은 요금·구성 안내만 제공합니다.')">구독 안내 보기</button><a class="outline" href="#ai/promo">행사 홍보 인쇄물 보기 →</a><a class="outline" href="#gp/grant">지원금 체크 보기 →</a></div>
 <section class="gpBlock"><h2>굿포트가 하는 일</h2><ul class="gpBullets">
  <li>직접 6평 매장을 운영해 본 팀이 만들었어요.</li>
  <li>매달 올릴 SNS 콘텐츠(피드·숏폼·캡션)를 사장님 사진으로 만들어 드려요.</li>
  <li>필요한 명함·전단지·배너는 굿포트 인쇄에서 바로 주문해요.</li>
  <li>배달 용기·포장재는 굿펄프, 정부지원금 공개 공고 알림까지 한 곳에서 챙겨요.</li>
 </ul></section>
 </section>`;
}

/* ---------- 지원금 체크 ---------- */
const GP_GRANTS=[
 ['소상공인 스마트 기술보급','2027년 3월','디지털기기 구입비 70% · 경영지원 SW 구독료 80% · 2만 개사'],
 ['소상공인 온라인판로 지원','2027년 3월','디지털 콘텐츠 제작·온라인 판로 촉진 · 1.7만 개사'],
 ['초기창업패키지','2027년 1월','창업기업(업력 3년 이내) 사업화 자금 등'],
 ['모두의 창업 프로젝트','2027년 2~3월','예비창업자·이종 창업 희망 기창업자 · 연 2회 2만 명'],
 ['소상공인 생활문화 혁신지원','2027년 1월','주관기관 패키지(제품개발·서비스·공동 개발) · 500개사'],
 ['소상공인 사회보험료 지원(고용·산재)','2026년 12월 30일~ (순차)','자영업자 고용보험료·사업주 산재보험료 50~80% · 최대 5년'],
 ['소상공인 IP 창출지원','상시(예산 소진 시)','상표 출원 지원 60만 원 이내 · IP 종합패키지 1,760만 원 이내']
];
function gpGrant(){
 document.title='지원금 체크 | 굿포트';
 $('main').innerHTML=`<section class="gpPage">
 ${gpPageHead('지원금 체크','지원금 체크','2027년 비융자 정부지원금 공개 공고를 알기 쉽게 정리해 드려요. 공개 공고 안내·체크리스트까지 무료로 도와드려요.')}
 <div class="gpNotice"><b>무료 안내 원칙</b> · 대리 제출·대필·선정 보장은 하지 않아요. 일정과 조건은 반드시 공고 원문을 확인하세요.</div>
 <div class="gpTableWrap"><table class="gpTable"><thead><tr><th>사업명</th><th>공고 시기(예정)</th><th>핵심 내용</th></tr></thead><tbody>${GP_GRANTS.map(([n,d,c])=>`<tr><td><b>${n}</b></td><td>${d}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>
 <section class="gpBlock"><h2>신청 전 체크리스트</h2><ol class="gpBullets">
  <li>사업자등록증·개업일(업력)·연매출을 확인했어요.</li>
  <li>공고 원문의 <b>신청 대상</b>과 제외 대상을 읽었어요.</li>
  <li>공고일·접수 기간을 캘린더에 적었어요.</li>
  <li>공통 서류(사업자등록증·매출 증빙·신청서)를 1세트 준비했어요.</li>
 </ol></section>
 <div class="gpCtaRow"><button type="button" class="mainbtn" onclick="requestForm('지원금 체크 상담 — 업종·업력·관심 사업을 적어 주세요',true)">내 사업에 맞는 지원금 체크 상담 (데모)</button><a class="outline" href="#gp/gport">굿포트 구독 안내 →</a></div>
 <p class="gpSmall">공고 일정·금액·자격은 변경될 수 있습니다. 본 화면은 2027년 통합공고(2026년 12월 30일 기준) 안내용 예시이며, 실제 신청은 소상공인24·기업마당·K-Startup 등 공식 누리집에서 확인하세요.</p>
 </section>`;
}
