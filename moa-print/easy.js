// Fixed-price products use separate IDs so that existing custom designs retain their dimensions.
const basics=[
 ['양면 명함','명함',1,'90×50','스노우지 250g','양면 컬러 · 무코팅','1~2','500매부터 제작하는 일반지 양면 명함','연락처와 로고를 앞뒤로 나눠 넣으세요.','앞뒤를 순서대로 한 PDF에 담아 주세요. 재단선 바깥으로 사방 1mm를 더해 주세요.','명함 500장','회사 명함 쿠폰 일반명함 사업자'],
 ['배달 포장 스티커','스티커',1,'60×40','초강접 아트지 90g','단면 컬러 · 유광 코팅','1~3','포장 봉투에 붙이는 사각 스티커','직사각형 또는 정사각형으로 재단하는 초강접 스티커예요. 떼어낼 때 자국이 남을 수 있어요.','재단선 바깥으로 사방 2mm 여백을 포함해 주세요.','포장 스티커 1천 장','배달 포장 초강접 카페 로고 라벨 사각'],
 ['양면 전단지','전단지',3,'210×297','아트지 90g','양면 컬러 · 포장지 포장','1~3','매장 오픈과 행사 홍보에','메뉴와 가격표, 행사 내용을 앞뒤에 넉넉하게 담으세요. 합판인쇄는 색상과 수량에 약간의 차이가 생길 수 있습니다.','앞면과 뒷면을 순서대로 놓고 사방 1mm 여백을 더해 주세요.','A4 전단지 2천 장','전단지 대량 학원 행사 오픈 매장'],
 ['컬러 봉투','봉투',5,'330×245','백색 모조지 120g','단면 컬러 · 테이프 없음','1~2','보낼 서류에 맞게 고르세요','회사 소개서부터 작은 안내장까지 담을 수 있어요. 덮개에 양면테이프를 추가할 수 있어요.','완성 크기를 기준으로 한 시안입니다. 제작 전 펼친 칼선과 접착면을 별도로 확인하세요.','대봉투 500장','회사 서류 봉투 대봉투 중봉투 소봉투 기업 로고']
];
// Rate keys are persistent. Keys 0–3 retain the original sizes and saved prices.
const variants=[
 [[0,'90×50'],[4,'86×52']],
 [[1,'60×40'],[5,'60×60'],[6,'70×70'],[7,'80×50'],[8,'90×50']],
 [[2,'210×297'],[9,'147.5×210'],[10,'420×297']],
 [[3,'330×245'],[11,'260×190'],[12,'220×105']]
];
const defaults=[
 [[500,6900,3000],[1000,12900,3000],[2000,24900,3000]],
 [[1000,15900,3000]],[[2000,62900,9000],[4000,84900,18000]],[[500,106000,4500],[1000,125000,9000]],
 [[500,6900,3000],[1000,12900,3000],[2000,24900,3000]],
 [[1000,16900,3000]],[[1000,20900,3000]],[[1000,19900,3000]],[[1000,21900,3000]],
 [[4000,62900,9000],[8000,84900,18000]],[[2000,125900,18000],[4000,169900,36000]],
 [[500,106000,4500],[1000,125000,9000]],[[500,37900,3000],[1000,46900,4500]]
];
const primaryIDs=[36,37,38,39];
basics.forEach(([name,short,g,original,m,f,days,desc,lead,file,example,tags],i)=>{
 const id=i+36,keys=variants[i].map(a=>a[0]),s=variants[i].map(a=>a[1]);
 if(s[0]!==original)throw Error('기존 규격을 확인하세요.');
 const sizeRates=keys.map(k=>window.MOA?.rates?.[k]||defaults[k]),rates=sizeRates[0];
 items.push({id,name,short,g,s,m:[m],f:[f,["양면 컬러 · 무광 코팅","단면 컬러 · 무코팅","양면 컬러 · 박스 포장","단면 컬러 · 덮개 양면테이프"][i]],keys,sizeRates,rates,min:rates[0][0],base:rates[0][1],unit:'매',days,desc,tags,example});
 guides.push({title:desc,lead,file,examples:tags.split(' '),sizes:s.map(v=>v+' mm'),materials:[m],finish:[f],question:'언제 받아 볼 수 있나요?',answer:'결제와 최종 시안 확인 후 제작에 약 '+days+'영업일이 걸려요. 배송은 별도입니다.',related:primaryIDs.filter(k=>k!==id)})
});
// Fixed-format signage. New IDs keep earlier orders and editor drafts intact.
const shopSigns=[
 ['PET 배너','배너','600×1800','PET 210㎛',['출력물만','실내용 세트','실외용 세트',"유리 부착 · 큐방 4개","묶음 설치 · 로프 4개"],15900,'출력물만 · 뉴그레이 · 심플배너 14L','엑스배너 X배너 페트 뉴그레이 심플배너 14L 실내용배너 실외용배너 물통 거치대 입간판 매장 홍보물','602×1802'],
 ['가로 현수막','현수막','5000×900','현수막 원단 150D',['기본 출력 · 부속품 없음',"금속링 4곳","금속링 4곳 + 로프 4개","각목 마감 + 로프 4개"],29000,'5m 가로형 · 출력만 29,000원부터','매장 홍보물 개업 오픈 플래카드 행사 아일렛 삼각접착 끈','5000×900'],
 ['무광 시트지','시트지','841×594','무광 PVC 130㎛ · 후면 백색',['사각 재단 · 무광 핫코팅',"부착용 보조시트 포함"],19900,'유리창에 붙이는 가로형 안내','매장 홍보물 PVC 점착 스티커 윈도우 유리창 샵','843×596'],
 ['아크릴 안내판','아크릴','420×594','검정 아크릴 5mm',['전면 백색+컬러 인쇄',"모서리 타공 + 다보 4개"],79000,'검정 아크릴에 또렷한 흰 글씨','매장 홍보물 간판 표지판 사인 현판 A2','422×596'],
 ['폼보드 메뉴판','폼보드','364×515','백색 폼보드 5mm',['유포지 합지 · 단면 컬러',"양면 폼테이프 2개 포함"],24900,'카운터에 두는 B3 메뉴판','매장 홍보물 메뉴 보드 카페 식당 POP B3','366×517']
];
shopSigns.forEach(([name,short,size,stock,f,base,desc,tags,work],index)=>{
 const id=40+index;
 items.push({id,name,short,g:6,s:[size],m:[stock],f,min:1,base,desc,tags,work,unit:'장',sign:true});
 guides.push({});
});
const sizesOf=(p,size=0)=>p.rates?p.sizeRates[size].map(r=>r[0]):mult.map(n=>p.min*n);
const delivery=list=>list.reduce((n,d)=>n+(d.freight??items[d.id].sizeRates?.[d.size][d.q]?.[2]??0),0)+shipping(amountOf(list.filter(d=>!items[d.id].rates&&!items[d.id].sign)));
const eta=p=>'제작 '+p.days+'영업일';
const labelQty=q=>q.toLocaleString('ko-KR')+'매';
function workSize(d){
 if(items[d.id].work)return items[d.id].work;
 if(d.id===39)return ['390×510','401×318','228×262'][d.size];
 return items[d.id].s[d.size].split('×').map(n=>Number(n)+(d.id===37?4:2)).join('×')
}
function fileGuide(d){
 return (d.id===39?'펼친 규격 ':'작업 크기 ')+workSize(d)+' mm. '+guides[d.id].file
}
function expressInput(){
 return `<form class="sentence" onsubmit="event.preventDefault();matchOrder(this.elements.brief.value)"><input name="brief" maxlength="150" aria-label="원하는 인쇄물과 수량" placeholder="예) 스티커 70×70mm 1천 장" required><button>바로 견적</button></form>`
}
function intro(){
 return `<div class="firstPrint">
 <div class="pitch"><small class="gpEyebrow">굿포트 GOODPORT · 인쇄·포장·박스·AI 한 집에서</small><h1>인쇄, 이렇게 쉬워도 돼??</h1><p>원하는 상품과 수량을 입력해 보세요.</p>
 ${expressInput()}
 <div class="gpFileBtns"><a class="mainbtn" href="#list/0">파일 있어요, 바로 주문</a><button type="button" class="outline" onclick="gpNoFile()">파일 없어요, 템플릿·상담</button></div>
 <p class="gpTrust">회원가입 없이 견적 확인 · 디자인 파일 없어도 시작 가능</p>
 <div class="sampleQ"><button onclick="matchOrder('실외용 배너 1세트')">실외용 배너 1세트</button>${basics.slice(0,2).map((b,i)=>`<button onclick="matchOrder(items[${36+i}].example)">${b[10]}</button>`).join('')}</div></div></div>`
}
function expressShelf(){
 return `<section class="fastShelf"><div class="fastTitle"><h2>간편 주문</h2><a href="#orders">지난 주문 다시 담기</a></div>
 <div class="fastTiles">${primaryIDs.map(id=>{const p=items[id],min=Math.min(...p.sizeRates.flat().map(r=>r[1]));return `<a href="#p/${id}"><img src="${pic(id)}" alt=""><div><h3>${p.name} <span class="sizeCount">규격 ${p.s.length}종</span></h3><p>${['90×50 · 86×52 mm','직사각 3종 · 정사각 2종','A4 · A5 · A3','대봉투 · 중봉투 · 소봉투'][id-36]}</p><strong>${money(min)}~</strong><small>${eta(p)}</small></div></a>`}).join('')}</div></section>`
}
function expressHome(){
 $('main').innerHTML=intro()+expressShelf()+`<div class="centerStrip"><a class="outline" href="#edit">상품별 규격 보기</a><a href="#list/0">모든 상품 보기</a></div>`
}
function matchOrder(raw){
 let q=raw.normalize('NFKC').toLowerCase().replace(/,/g,'').replace(/센티미터|센치|센티/g,'cm').replace(/밀리미터|미리|밀리/g,'mm');
 const signQuery=q.replace(/\s/g,'').replace(/(?:제작|주문|인쇄)$/,'');
 if(/^(?:원형)?(?:방수|유포지|투명)(?:스티커|라벨)(?:1000(?:장|매))?$/.test(signQuery))return requestForm(raw);
 const flyer=signQuery.match(/^(?:a4)?(?:스노우지150g)?(단면|양면)?(?:소량|컬러)?전단지?(?:a4)?(?:스노우지150g)?(단면|양면)?100(?:매|장)$/);
 if(flyer&&(!flyer[1]||!flyer[2]||flyer[1]===flyer[2])){
  const options={...fresh(2),size:1,material:/스노우지|소량/.test(signQuery)?1:0,finish:(flyer[1]||flyer[2])==='양면'?1:0,q:0,brief:raw};
  if(!allowed(options))return requestForm(raw);
  dial.close();history.pushState({options},'','#p/2');render();return
 }
 if(/배너|현수막|시트지|아크릴|폼보드/.test(q)){
  const routes=[[/^(?:가로)?현수막(?:출력만|기본출력)$/,41,0],[/^(?:가로)?현수막(?:금속링|아일렛)$/,41,1],[/^(?:가로)?현수막(?:금속링|아일렛)?(?:[+])?(?:로프|끈)$/,41,2],[/^(?:가로)?현수막각목(?:마감)?$/,41,3],[/^(?:pet)?배너큐방$/,40,3],[/^(?:pet)?배너로프$/,40,4],[/^(?:무광)?시트지보조시트$/,42,1],[/^아크릴(?:안내판)?다보$/,43,1],[/^폼보드(?:메뉴판)?(?:폼)?테이프$/,44,1],[/^(?:pet|페트)?배너(?:출력물만|출력만)?$/,40,0],[/^(?:실내용?|뉴그레이)(?:pet|페트)?배너(?:세트)?$/,40,1],[/^(?:실외용?|물통|심플)(?:pet|페트)?배너(?:세트)?$/,40,2],[/^(?:가로)?현수막$/,41,0],[/^(?:무광|pvc)?시트지$/,42,0],[/^(?:검정)?아크릴(?:안내판|간판)$/,43,0],[/^폼보드(?:메뉴판)?$/,44,0]];
  const clean=signQuery.replace(/1(?:장|매|개|세트)$/,'').replace(/(\d)[x*](?=\d)/g,'$1×');
  for(const [re,id,finish] of routes){
   const p=items[id],dim=p.s[0],term=clean.replace(dim+'mm',dim).replace(dim,'');
   if(!re.test(term))continue;
   dial.close();history.pushState({options:{...fresh(id),finish,brief:raw}},'','#p/'+id);render();return
  }
  return requestForm(raw)
 }
 if(/포스터/.test(q)){
  const brief=q.replace(/\s/g,'');
  if(!/^(?:a3|297[×x*]420(?:mm)?)?(?:단면(?:컬러)?)?(?:인테리어)?포스터(?:a3|297[×x*]420(?:mm)?)?(?:10(?:장|매))?(?:제작|주문|인쇄)?$/.test(brief))return requestForm(raw);
  dial.close();history.pushState({options:{...fresh(5),brief:raw}},'','#p/5');render();return
 }
 const dims=[...q.matchAll(/(\d+(?:\.\d+)?)\s*(cm|mm)?\s*(?:[x×*]|세로)\s*(\d+(?:\.\d+)?)\s*(cm|mm)?/g)];
 const sheets=[...q.matchAll(/a[345](?!\d)/g)];
 if(dims.length+sheets.length>1)return requestForm(raw);
 if(dims.length)q=q.replace(dims[0][0],'');
 if(sheets.length)q=q.replace(sheets[0][0],'');
 q=q.replace(/\s/g,'').replace(/(^|[^\d])천(?=장|매|개|$)/g,'$11천');
 const found=[/명함/,/스티커|스티카|라벨|배달용|밀봉/,/전단|전단지|찌라시|플라이어/,/봉투/].map((r,i)=>r.test(q)?i+36:null).filter(Boolean);
 if(found.includes(37)&&/포장봉투|배달봉투/.test(q))found.splice(found.indexOf(39),1);
 const p=items[found[0]],num=[...q.matchAll(/(\d+(?:\.\d+)?)(만|천|백)?(?:매|장|개|부|통|$)/g)];
 if(!p||found.length!==1)return requestForm(raw);
 let index=0;
 if(dims.length){
  const [,a,u,b,v]=dims[0];
  index=p.s.indexOf([a*((u||v)==='cm'?10:1),b*((v||u)==='cm'?10:1)].join('×'))
 }
 if(sheets.length){
  const a=sheets[0][0];
  if(p.id!==38&&!(p.id===39&&a==='a4'))return requestForm(raw);
  index=['a4','a5','a3'].indexOf(a)
 }
 const env=q.match(/[대중소]봉투/);
 if(p.id===39&&env){
  const e='대중소'.indexOf(env[0][0]);
  if((dims.length||sheets.length)&&e!==index)return requestForm(raw);
  index=e
 }
 if(index<0||/\d(?:cm|mm)|\d[×x*]|[×x*]\d/.test(q))return requestForm(raw);
 const chosen={36:/무광(?:코팅)?/,37:/무코팅|코팅없음/,38:/박스포장/,39:/(?:덮개)?양면테이프/}[p.id];
 const finish=chosen.test(q)?1:0;
 if(finish)q=q.replace(chosen,'');
 if(p.id===37&&!finish)q=q.replace(/유광(?:코팅)?/,'');
 if(/테이프|코팅없음|창봉투|타공|접착띠|유광|라미네이팅|오시|미싱|넘버링/.test(q)||finish&&/무코팅|포장지|테이프없음/.test(q))return requestForm(raw);
 const rates=p.sizeRates[index];
 const m=num.at(-1)||q.match(/(\d+)(천|백|만)?(?=부탁|해줘|만들|제작|주문|인쇄|필요|원해|정도)/);
 const qty=m?Number(m[1])*({만:10000,천:1000,백:100}[m[2]]||1):rates[0][0];
 if(p&&p.id===36&&!dims.length&&!sheets.length&&[100,200].includes(qty)&&!/무광|코팅|86|52/.test(q)){const opt={id:0,size:0,material:0,finish:/양면/.test(q)?1:0,q:qty===100?0:1};if(allowed(opt)){dial.close();history.pushState({options:opt},'','#p/0');render();return}}
 const slot=rates.findIndex(r=>r[0]===qty);
 let wrong=!p||found.length!==1||slot<0||/원형|동그|방수|투명|도무송|고급|금박|은박|특수|무광|유포|세로명함|박스|[ab][0-9](?!\d)/.test(q)||(/단면/.test(q)&&[36,38].includes(p.id))||(/양면/.test(q)&&[37,39].includes(p.id))||(/코팅/.test(q.replace('무코팅',''))&&p.id!==37)||(/무코팅/.test(q)&&p.id===37);
 if(p){
  if(num.length>1||/금박|귀도리|둥근|롤스티커|크라프트|반투명|소량|비코팅|다이컷|도련없음|유광명함/.test(q))wrong=true;
  if(/\d+g/.test(q)&&!p.m[0].includes(q.match(/\d+g/)[0]))wrong=true
 }
 if(wrong||/현수막|배너|박스|제본|접지|책자|청첩장|엽서|쿠폰|코튼|모조지명함/.test(q))return requestForm(raw);
 dial.close();history.pushState({options:{...fresh(p.id),finish,size:index,q:slot,brief:raw}},'','#p/'+p.id);render()
}
function requestForm(brief='',verified=false){
 if(!verified&&/방수|투명|유포|원형|도무송/.test(brief))return show('주문 가능한 스티커',`<p>현재 초강접 아트지 사각 스티커만 제작합니다. 다섯 가지 규격 중에서 선택해 주세요.</p><div class="routeList"><button onclick="move('p/37')">배달 포장 스티커 보기</button><button onclick="move('list/0')">전체 상품 보기</button></div>`);
 if(!verified&&/배너|시트지|아크릴|폼보드|현수막/.test(brief))return show('등록된 규격을 확인해 주세요',`<p>입력하신 구성은 주문할 수 없습니다. 상품별 크기와 구성품을 확인해 주세요.</p><div class="routeList"><button onclick="move('collection/6')">매장 홍보물 보기</button></div>`);
 if(!verified)return show('등록된 규격·수량을 확인해 주세요',`<p>입력하신 사양은 간편 주문에 등록된 규격·수량과 달라 바로 견적을 낼 수 없어요. 상품 상세에서 등록 규격을 확인하거나, 상담으로 남겨 주세요. (예: A3 포스터는 단면 컬러 10매)</p><div class="routeList"><button onclick="move('list/0')">전체 상품에서 찾기</button><button onclick="move('edit')">규격별 간편 편집</button></div>`);
 show('맞춤 견적 요청',`<form id="customForm" class="easyForm"><p>${brief?'상담 요청 내용을 아래에 미리 채워 두었어요. 데모 화면이라 입력 내용은 전송·저장되지 않습니다.':'상품과 수량, 용도를 적어 주세요.'}</p>
 <label>요청 내용<textarea rows="4" name="note" maxlength="550" required placeholder="예) 카페 로고 스티커 1,000매 디자인 의뢰">${esc(brief)}</textarea></label>
 <label>상호 또는 이름<input name="name" maxlength="50" required></label>
 <p>통합 v2 데모입니다. 입력한 이름과 요청 내용은 서버에 저장·전송되지 않으며, 실제 발주나 결제는 진행되지 않습니다. 정식 오픈 후 상담 접수가 열립니다. <a class="legalLink" href="#policy/privacy" target="_blank" rel="noopener">개인정보 처리방침 ↗</a></p>
 <button class="mainbtn">견적 요청 미리보기(데모)</button><small role="alert"></small></form>`);
 $('customForm').onsubmit=e=>{
  e.preventDefault();const f=e.target;
  const note=f.elements.note.value.trim(),name=f.elements.name.value.trim();
  if(!name||!note){f.querySelector('small').textContent='내용과 이름을 입력해 주세요.';return}
  show('굿포트 통합 v2 데모 · 실제 결제/발주 및 가격 공식 확정 전', `<div class="demoNotice"><p><b>맞춤 견적 요청은 아직 서버로 전송되지 않아요.</b> 통합 v2 데모에서는 상담 내용이 저장·접수되지 않습니다. 정식 오픈 후 접수 기능이 연결됩니다.</p><div class="routeList"><button class="mainbtn" onclick="dial.close()">확인</button></div></div>`)
 }
}
function easyDetail(d){
 const p=items[d.id],g=guides[d.id];
 $('main').innerHTML=`<section class="easyProduct" id="productTop"><div class="fastTabs"><a href="#easy">간편 주문</a>${primaryIDs.map(i=>`<a href="#p/${i}" class="${p.id===i?'picked':''}">${items[i].short}</a>`).join('')}</div>
 <div class="fastBody">${detailGallery(d)}
 <div class="fastInfo"><div class="row"><h1>${p.name}</h1>${heart(d.id)}</div>
 ${d.id===36?cardOrderInline(d):''}
 ${d.brief?`<p class="queryEcho">“${esc(d.brief)}”에 맞춰 추천한 사양을 확인하세요.</p>`:''}
 <div class="specs"><p>${formatSize(p.s[d.size])} · ${p.m[0]}</p><p>${p.f[d.finish]} · ${eta(p)}</p></div>
 <div id="fastPicker"></div><div id="fastFinish"></div>${mountJump(p.id)}
 <div class="row"><b>수량${d.id===38&&d.size===1?' · A5는 4,000매부터':''}</b><a class="textbtn" href="#edit">전체 규격 보기</a></div>
 <div class="volume" id="fastVolume">${p.sizeRates[d.size].map(([n,v],i)=>`<button aria-pressed="${d.q===i}" onclick="selectFast(${i})">${labelQty(n)}<small>${money(price({...d,q:i}))}</small></button>`).join('')}</div>
 <div id="fastTotal" aria-live="polite"></div>${drawingAllowed(d)?fixedStart(d):""}
 <div class="selectArt"><button class="mainbtn" onclick="editor('file')">${icon('folder')}${d.filekey?'첨부 파일 확인':'파일로 주문'}</button>
 <button class="outline" onclick="autoArt()">${icon('pen')}문구로 시안 만들기</button></div>
 <div class="row"><button class="textbtn" onclick="editor('self')">${d.designKey?'내 시안 수정':'디자인실에서 직접 편집'}</button><button class="textbtn" onclick="requestForm(items[cur.id].name+' '+formatSize(items[cur.id].s[cur.size])+' '+units(cur)+' 디자인 의뢰',true)">디자인 의뢰</button></div>
 <details><summary>파일 준비 방법</summary><p>${fileGuide(d)} JPG, PNG 또는 PDF 한 파일을 올려주세요. 파일당 최대 20MB입니다.</p></details></div></div></section>${detailSections(d)}`;
 selectFast(d.q)
}
function selectFastSize(i){
 if(!hasSize(cur.id,i)||cur.size===i)return;
 if(cur.filekey||cur.designKey){
  if(!confirm('크기를 바꾸면 현재 첨부 파일과 시안을 다시 등록해야 합니다. 변경할까요?'))return;
  for(const key of ['file','filekey','designKey','remote'])delete cur[key]
 }
 const oldQty=units(cur);
 cur=withSize(cur,i);
 if(units(cur)!==oldQty)toast('선택한 규격에 맞춰 수량이 '+units(cur)+'로 변경됐어요.');
 delete cur.brief;
 easyDetail(cur);
 document.querySelector('[data-opt="preset'+i+'"]')?.focus({preventScroll:true})
}
function selectFinish(i){
 if(!allowed({...cur,finish:i})||i===cur.finish)return;
 cur.finish=i;
 easyDetail(cur);
 document.querySelector('[data-opt="set'+i+'"]')?.focus({preventScroll:true})
}
function selectFast(q){
 if(!allowed({...cur,q}))return;
 cur.q=q;const p=items[cur.id],v=price(cur),ship=delivery([cur]);
 if(editing<0)history.replaceState({options:cur},'');
 document.querySelectorAll('.volume button').forEach((b,i)=>b.setAttribute('aria-pressed',q===i));
 $('fastPicker').innerHTML=presetPicker(cur);
 $('fastFinish').innerHTML=finishPicker(cur);
 if(p.sizeRates[cur.size].length===1)$('fastVolume').innerHTML=`<div class="lockLine"><b>${units(cur)}</b><span>한 디자인 기준</span></div>`;
 $('fastTotal').innerHTML=`<div class="row"><b>상품 금액</b><strong>${money(v)}</strong></div><div class="row"><span>예상 배송비 ${money(ship)}</span><button onclick="quote([cur])">견적서 보기</button></div><div class="row"><b>예상 합계</b><strong>${money(v+ship)}</strong></div>`;
 syncGuide(cur)
}
function autoArt(){
 const t=items[cur.id];
 show('문구로 시안 만들기',`<form class="easyForm" id="makeDraft"><p>입력한 문구로 편집 가능한 시안을 만듭니다.</p><label>상호 또는 제목<input required maxlength="38" name="brand" placeholder="예) 예시상점"></label><label>함께 넣을 문구<input name="copy" required maxlength="80" placeholder="${['이름과 연락처','맛있게 드세요','신메뉴 출시','회사 주소와 연락처'][cur.id-36]}"></label><label>디자인 스타일<select name="styleChoice">${presets.map((p,i)=>`<option value="${i}">${p[4]}</option>`).join('')}</select></label><div class="demoArt"><canvas id="artSample"></canvas></div><button class="mainbtn">디자인실에서 완성하기</button></form>`);
 const form=$('makeDraft'),v=form.elements;
 const sample=()=>{let d=fresh(t.id,+v.styleChoice.value);d.q=cur.q;d.size=cur.size;d.brief=cur.brief;d.lines[0]=v.brand.value||'예시상점';d.lines[1]=v.copy.value||'오늘도 좋은 하루 보내세요';Studio.previewText($('artSample'),d);return d};
 form.oninput=sample;sample();form.onsubmit=e=>{e.preventDefault();const d=sample();dial.close();Studio.open(d,editing)}
}
