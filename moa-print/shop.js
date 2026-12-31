const $=id=>document.getElementById(id);
const paths={truck:'M2 4h12v13H8M4 17H2V4m12 4h4l4 5v4h-2m-4 0h-2M8 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0M20 18a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 search:'M17 17l5 5 M19 10.5a8.5 8.5 0 1 1-17 0 8.5 8.5 0 1 1 17 0',
 heart:'M12 21 3.5 12C-2 5 6 0 12 6.5 18 0 26 5 20.5 12Z',
 paper:'M5 3h14v19l-3-2-4 2-4-2-3 2Z M9 8h6M9 13h5',
 cart:'M2 3h3l3 12h11l3-9H6 M10 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0 M20 20a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
 menu:'M3 5h18M3 12h18M3 19h18',close:'M5 5l14 14M19 5 5 19',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7'
};
const icon=k=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[k]}"/></svg>`;
document.querySelectorAll('[data-icon]').forEach(b=>b.insertAdjacentHTML('afterbegin',icon(b.dataset.icon)));
const money=n=>n.toLocaleString('ko-KR')+'원';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'","&#39;");
const go=uri=>{if(location.hash==='#'+uri) render();else location.hash=uri};
const groups=['전체 상품','명함·쿠폰','스티커','전단지','엽서·청첩장','봉투','매장 홍보물'];
const items=[
['인디고 명함','명함',1,'90×50|86×52','스노우지 250g|아트지 250g|고급 무광지 300g',100,9900,'100매부터 단면과 양면을 선택하는 디지털 명함','기본 명함 쿠폰 카페 회사 오픈','단면|양면'],
['자유형 스티커','스티커',1,'50×50|70×70|90×90','아트지|유포지|투명 PET',100,24900,'제품과 포장에 붙이는 라벨','포장 굿즈 다꾸 로고 카페','무코팅|유광 코팅|무광 코팅'],
['컬러 전단지','전단지',3,'148×210|210×297|297×420','아트지 100g|스노우지 150g',100,19000,'행사와 신메뉴를 알리는 한 장','전단 메뉴판 A5 A4 A3 매장 카페','단면|양면'],
['실내용 X배너','배너',2,'500×1500|600×1800','PET|무광 합성지',1,14500,'매장 입구에 세우는 안내판','엑스배너 입간판 카페','출력물만|거치대 포함'],
['가로 현수막','현수막',2,'3000×900|4000×900|5000×1000','현수막 원단|두꺼운 원단',1,16500,'멀리서도 보이는 행사 안내','오픈 플래카드 개업','열재단|사방 아일렛|아일렛과 끈'],
['A3 포스터','포스터',6,'297×420|420×594|594×841','스노우지 200g|광택 포토지',1,6500,'같은 디자인 10매 · 단면 컬러','카페 메뉴판 인테리어 전시 행사 매장 홍보물 A3','단면 컬러 · 무코팅|무광 코팅'],
['3단 리플렛','리플렛',4,'297×210|420×297','스노우지 150g|아트지 180g',100,57900,'접어서 전하는 상품과 서비스 안내','브로셔 리플릿 안내장 팜플렛','안으로 접기|Z자 접기'],
['무선제본 책자','책자',4,'148×210|210×297','내지 모조지 100g|내지 스노우지 120g',10,84900,'브랜드 이야기와 제품 카탈로그','카탈로그 제본 소책자 도서','내지 32쪽|내지 64쪽|내지 96쪽'],
['코튼 에코백','에코백',6,'300×350|360×400','내추럴 면|화이트 면',10,59000,'일상에서 쓰는 브랜드 가방','굿즈 판촉물 의류 가방','앞면 인쇄|앞뒷면 인쇄'],
['종이 쇼핑백','쇼핑백',5,'180×240|250×320|320×400','화이트지|크라프트지',50,289000,'선물과 상품을 담는 종이 가방','패키지 포장 선물 카페','기본 끈|면 끈'],
['세라믹 머그컵','머그컵',6,'190×80|210×90','화이트 도자기|컬러 도자기',1,8500,'따뜻한 한 잔에 담은 로고','머그 굿즈 카페 컵 선물','기본 포장|선물 상자'],
['아크릴 키링','키링',6,'40×40|50×50|60×60','투명 아크릴|오로라 아크릴',5,21900,'가볍게 나눠 주는 작은 선물','굿즈 키홀더 캐릭터','실버 고리|골드 고리'],
['탁상 달력','달력',6,'180×150|230×165','스노우지 200g|고급지 220g',10,62900,'매일 책상에서 만나는 브랜드','캘린더 캘린다 연말 신년 판촉','흰색 스프링|검정 스프링']
].map(([name,short,g,s,m,min,base,desc,tags,finish],id)=>({id,name,short,g,s:s.split('|'),m:m.split('|'),min,base,desc,tags,f:finish.split('|'),unit:[0,1,2,3,4,5,6].includes(id)?'매':id===7||id===12?'부':'개'}));
const picks=[];
const presets=[
 ['Bloom Studio','꽃으로 전하는 마음','#ffe171','#1a3593','플라워'],
 ['SUMMER','여름의 시작을 함께','#fe603e','#fff8e7','선라이즈'],
 ['Studio Forma','그래픽 디자인 스튜디오','#2825a3','#fbccf1','모던'],
 ['바람 서점','책과 함께 쉬어 가는 곳','#19483c','#f2eabc','포레스트']
];
const reading=key=>{try{return JSON.parse(localStorage.getItem('moa2'+key))||[]}catch{return []}};
let cart=reading('cart'),saved=reading('saved'),orders=reading('orders'),slide=0,sort='default',timer,cur,editing=-1;
function save(key,value){
 try{
  if(key==='cart'&&!value.every(allowed))return false;
  if(key==='orders'){
   localStorage.setItem('moa2proofs',JSON.stringify(value.filter(o=>o.server).map(o=>({ref:o.ref,lines:o.lines.map(({remote,designKey,filekey,mode,theme,lines})=>({remote,designKey,filekey,mode,theme,lines}))}))));
   value=value.filter(o=>!o.server)
  }
  localStorage.setItem('moa2'+key,JSON.stringify(value));return true}
 catch{return false}
}
function toast(msg){clearTimeout(timer);$('toast').textContent=msg;timer=setTimeout(()=>$('toast').textContent='',2800)}
function count(){$('counter').hidden=!cart.length;$('counter').textContent=cart.length}
const dial=$('modal');
function show(title,body,wide=false){
 dial.className=wide?'wide':'';
 dial.innerHTML=`<div class="mhead"><h2 id="title">${title}</h2><button aria-label="닫기" onclick="dial.close()">${icon('close')}</button></div><div class="mbody">${body}</div>`;
 if(!dial.open)dial.showModal();dial.scrollTop=0;
}
function move(uri){dial.close();go(uri)}
function heart(id){
 const on=saved.includes(id);
 return `<button data-fav="${id}" class="heart ${on?'liked':''}" aria-label="${items[id].name} 찜" aria-pressed="${on}" onclick="favorite(${id})">${icon('heart')}</button>`
}
function favorite(id){
 saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];save('saved',saved);
 document.querySelectorAll(`[data-fav="${id}"]`).forEach(b=>b.outerHTML=heart(id));
 if(location.hash==='#saved') render()
}
function openSaved(){go('saved')}
function cards(list){
 return `<div class="grid">${list.filter(available).map(id=>{
 const p=items[id];
 return `<article class="prod"><a href="#p/${id}"><div class="image">${[0,4,5,10,12].includes(id)?'<span class="flag">추천</span>':id>=30?'<span class="flag new">NEW</span>':''}<img src="${pic(id)}" alt="${p.short} 제작 예시" loading="lazy"></div><h3>${p.name}</h3><p>${p.desc}</p><strong>${quoteOnly(id)?'별도 견적':money(price(startingSpec(id)))+(approved[id].length===1?'':'~')}<small>${units(startingSpec(id))} 기준</small></strong>${typeof gpTotalNote==='function'?gpTotalNote(id):''}</a>${heart(id)}</article>`
 }).join('')}</div>`
}
function list(kind,idx,query){
 let title,ids;
 if(kind==='saved'){title='찜한 상품';ids=saved.slice()}
 if(kind==='pick'){title=picks[idx][0];ids=picks[idx][3].slice()}
 if(kind==='list'){title=groups[idx];ids=saleItems().filter(p=>!idx||p.g===idx).map(p=>p.id)}
 if(kind==='find'){
  title='“'+esc(query)+'” 검색 결과';$('query').value=query;
  ids=saleItems().filter(p=>matches(p,query)).map(p=>p.id)
 }
 if(sort!=='default')ids.sort((a,b)=>(price(startingSpec(a))-price(startingSpec(b)))*(sort==='low'?1:-1));
 $('main').innerHTML=`<section class="page">${categoryHeader(kind,idx)}<div class="head"><h1>${title} <small>${ids.length}종</small></h1><select aria-label="정렬" onchange="sort=this.value;render()"><option value="default">추천순</option><option value="low">낮은 가격순</option><option value="high">높은 가격순</option></select></div><div class="filters">${groups.map((v,i)=>`<button class="${kind==='list'&&idx===i?'on':''}" onclick="go('list/${i}')">${v}</button>`).join('')}</div>${ids.length?cards(ids):`<div class="empty">${icon(kind==='saved'?'heart':'search')}<strong>${kind==='saved'?'하트를 눌러 관심 상품을 모아 보세요.':'일치하는 상품이 없습니다.'}</strong><button class="mainbtn" onclick="go('list/0')">전체 상품 보기</button></div>`}</section>`;
 document.querySelector('.head select').value=sort
}
$('search').onsubmit=e=>{e.preventDefault();const q=$('query').value.trim();go(q?'find/'+encodeURIComponent(q):'list/0')};
function render(){
 assetEpoch++;if(dial.open)dial.close();
 let [kind,val]=location.hash.slice(1).split('/'),idx=Number(val);editing=-1;$('query').value='';
 Studio.leave();
 if(kind==='consult'||(kind==='p'&&!available(idx))){
  history.replaceState(null,'','#list/0');kind='list';idx=0;toast(inactiveText)
 }
 headerUI(kind,idx);
 if(typeof gpHeaderUI==='function')gpHeaderUI(kind,val);
 document.title=(pageLabel[kind]||'인쇄물 디자인과 견적')+' | 굿포트';
 if(['login','signup','guest'].includes(kind))memberPage(kind);
 else if(kind==='policy'&&Object.hasOwn(policies,val))policyPage(val);
 else if(kind==='ai')recommendPage(val);
 else if(kind==='easy')expressHome();
 else if(kind==='edit')formatList();
 else if(kind==='studio') Studio.enter(val);
 else if(kind==='collection'&&collections[idx])collection(idx,val);
 else if(kind==='templates')templatesPage();
 else if(kind==='gp'&&typeof gpPage==='function')gpPage(val);
 else if(kind==='mine')mine();
 else if(kind==='p'&&items[idx]){
  detail(history.state?.options?.id===idx&&allowed(history.state.options)?structuredClone(history.state.options):fresh(idx));
  if(location.hash==='#p/'+idx+'/file'){
   history.replaceState(history.state,'','#p/'+idx);
   editor('file')
  }
 }
 else if(kind==='cart'||kind==='checkout')showCart(kind==='checkout');
 else if(kind==='orders')showOrders();
 else if(kind==='order')showOrder(val);
 else if(kind==='install')mountPage(idx,location.hash.split('/')[2]);
 else if(kind==='guide')showGuide(idx);
 else if(kind==='list'&&groups[idx]||kind==='saved'||kind==='pick'&&picks[idx]||kind==='find'&&val){
 let q='';try{q=decodeURIComponent(val||'')}catch{}list(kind,idx,q)
 }else home();
 window.scrollTo(0,0);count()
}
window.addEventListener('hashchange',()=>{sort='default';render()});
function fresh(id,k=0){
 return {id,...startingSpec(id),mode:'self',theme:k,lines:presets[k].slice(0,4),scale:100,y:54}
}
const mult=[1,2,5,10];
const units=d=>sizesOf(items[d.id],d.size)[d.q].toLocaleString("ko-KR")+items[d.id].unit;
function price(d){
 if(d.fixed!=null)return d.fixed;
 const row=matchedRow(d);
 if(!row)return 0;
 const p=items[d.id];
 return p.rates?p.sizeRates[d.size][d.q][1]+finishFee(d):row[4]
}
function quoteOnly(id){return id===8||id===10}
function isCard(id){return [0,13,14,15,34].includes(id)}
function extraFinish(d){
 return isCard(d.id)?[d.corner?'둥근 모서리':'',d.coating?['','무광 코팅','유광 코팅'][d.coating]:''].filter(Boolean).map(v=>' / '+v).join(''):''
}
function options(d,skipSize=false,showSets=false){
 const p=items[d.id],card=isCard(d.id);
 const fields=[['material',card?'용지':'소재',p.m],['size',card?'사이즈':sizeName(d.id),p.s.map(v=>v+' mm')],['finish',p.sign?'제작 구성':p.rates?['표면 마감','표면 마감','포장','봉투 덮개'][d.id-36]:p.f[0]==='단면'?'양/단면':'제작 옵션',p.f]];

 fields.push(['q','수량',sizesOf(p,d.size).map(n=>n.toLocaleString("ko-KR")+p.unit)]);

 return fields.filter(([key])=>!(key==='finish'&&showSets&&allowedChoices(d,key).length>1)&&(!skipSize||key!=="size")).map(([key,label,values])=>allowedChoices(d,key).length===1?`<div class="lockLine"><span>${label}</span><b>${values[d[key]]}</b></div>`:`<label>${label}<select data-field="${key}" onchange="updateOpt('${key}',+this.value)">${allowedChoices(d,key).map(i=>`<option value="${i}" ${i===(d[key]||0)?'selected':''}>${values[i]}</option>`).join('')}</select></label>`).join('')
}
function draw(c,d,logo){
 const [w,h]=items[d.id].s[d.size].split('×').map(Number);
 c.width=Math.round(1500*w/Math.max(w,h));c.height=Math.round(1500*h/Math.max(w,h));
 const ctx=c.getContext('2d'),W=c.width,H=c.height,S=Math.min(W,H),[title,sub,bg,fg]=d.lines;
 ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);ctx.fillStyle=fg;
 function oval(x,y,a,b,angle=0){ctx.beginPath();ctx.ellipse(x,y,a,b,angle,0,2*Math.PI);ctx.fill()}
 if(d.theme===0){
  for(const [x,y] of [[W*.045,H*.08],[W*.95,H*.93]]){for(let i=0;i<8;i++){let t=i*Math.PI/4;oval(x+Math.cos(t)*S*.165,y+Math.sin(t)*S*.165,S*.13,S*.069,t)}oval(x,y,S*.08,S*.08)}
 }else if(d.theme===1){
  for(let j=0;j<17;j++){ctx.save();ctx.translate(W/2,H*1.16);ctx.rotate((j-8)*.18);ctx.fillRect(-S*.016,-H*.39,S*.032,H*.39);ctx.restore()}
  ctx.fillRect(W*.09,H*.1,W*.82,S*.008);
 }else if(d.theme===2){
  for(let i=0;i<8;i++){ctx.fillRect(i*W/8,(i%2)*S*.085,W/8,S*.085);ctx.fillRect(i*W/8,H-((i%2)+1)*S*.085,W/8,S*.085)}
 }else{
  ctx.lineWidth=S*.004;ctx.strokeStyle=fg;ctx.strokeRect(S*.04,S*.04,W-S*.08,H-S*.08);
  for(let i=-2;i<3;i++){oval(W*.5+i*S*.069,H*.21+Math.abs(i)*S*.015,S*.021,S*.049,i*.55)}
 }
 if(logo){let ratio=Math.min(W*.38/logo.width,H*.22/logo.height);ctx.drawImage(logo,(W-logo.width*ratio)/2,H*.25-logo.height*ratio/2,logo.width*ratio,logo.height*ratio)}
 ctx.textAlign='center';ctx.textBaseline='middle';
 function line(s,y,sz,bold){
   const face=`${bold?'900':'500'} ${sz}px ${d.theme===3?'serif':'sans-serif'}`;ctx.font=face;
   const adjust=Math.min(1,W*.82/Math.max(1,ctx.measureText(s).width));ctx.font=face.replace(sz+'px',sz*adjust+'px');ctx.fillText(s,W/2,y)
 }
 const y=d.y*H/100,sz=Math.min(S*.158,W*.121)*d.scale/100;
 line(title,y-(sub?sz*.37:0),sz,true);line(sub,y+sz*.62,S*.052,false)
}
function startTemplate(t){history.pushState(null,'','#p/0');detail(fresh(0,t));window.scrollTo(0,0);editor('self')}
let work,imageAsset=null,fileAsset=null,busy=false,assetEpoch=0;
async function blobStore(key,value){
 const db=await new Promise((resolve,reject)=>{
 const r=indexedDB.open('moa-print-source',1);
 r.onupgradeneeded=()=>r.result.createObjectStore('files');
 r.onerror=()=>reject(r.error);r.onsuccess=()=>resolve(r.result)
 });
 try{return await new Promise((resolve,reject)=>{
 const tx=db.transaction('files',value?'readwrite':'readonly'),store=tx.objectStore('files');
 const req=value?store.put(value,key):store.get(key);
 tx.oncomplete=()=>resolve(req.result);tx.onabort=()=>reject(tx.error)
 })}finally{db.close()}
}
function downloadData(url,name){const a=document.createElement('a');a.href=url;a.download=name;a.click()}
function downloadFile(file){let url=URL.createObjectURL(file);downloadData(url,file.name);setTimeout(()=>URL.revokeObjectURL(url),30000)}
async function decode(file){
 const img=new Image(),url=URL.createObjectURL(file);img.src=url;
 try{await img.decode();return img}finally{URL.revokeObjectURL(url)}
}
async function editor(mode){
 if(mode==='self')return Studio.open(cur,editing);
 work=structuredClone(cur);work.mode=mode;imageAsset=null;fileAsset=null;busy=false;fileProof=null;
 const epoch=++assetEpoch;
 if(cur.mode!==mode){delete work.file;delete work.filekey;delete work.designKey}
 if(work.filekey){
  try{
   const file=await blobStore(work.filekey);if(epoch!==assetEpoch)return;
   if(!file)throw Error();
   const im=/\.pdf$/i.test(file.name)?null:await decode(file);
   const proof=work.designKey?await Studio.check(work):null;
   if(epoch!==assetEpoch)return;
   fileAsset=file;imageAsset=im;fileProof=proof
  }catch{if(epoch!==assetEpoch)return;delete work.file;delete work.filekey;delete work.designKey;fileAsset=null;toast('파일을 다시 선택해 주세요.')}
 }
 if(epoch===assetEpoch)editorUI()
}
async function backToOptions(){
 if(busy)return;
 if(fileAsset&&!work.filekey){
  const key=crypto.randomUUID(),epoch=assetEpoch;
  busy=true;preview();
  try{
   await blobStore(key,fileAsset);
   if(epoch!==assetEpoch||!dial.open||!$('stage'))return;
   work.filekey=key
  }catch{if(epoch===assetEpoch&&$('issue')){busy=false;preview();$('issue').textContent='파일을 저장할 공간이 부족합니다.'}return}
  finally{if(epoch===assetEpoch)busy=false}
 }
 rememberFile();
 dial.close()
}
let fileProof=null;
function rememberFile(){
 cur=structuredClone(work);
 if(editing<0)history.replaceState({options:cur},'');
 if(items[cur.id].rates){easyDetail(cur);return}syncDetail();const btn=document.querySelector(".choice .actions .outline");if(btn)btn.textContent=cur.filekey?"파일 확인·편집":"파일로 제작"
}
function editorUI(){
 const p=items[work.id];
 show(p.name+' 파일 선택',`<div class="edit fileEdit">
 <div class="stack">
  <div class="stage" id="stage"></div>
  <div class="muted">${p.s[work.size]} mm · ${units(work)} · ${p.f[work.finish]}${extraFinish(work)}</div>
 </div>
 <div class="stack">
  <input type="file" id="upload" hidden accept=".jpg,.jpeg,.png,.pdf" onchange="uploadFile(this)">
  <div id="fileinfo" class="fileinfo"></div>
  <div id="fileSizes"></div><div id="quickBox"></div>
  <p class="helper">JPG · PNG · PDF 한 파일, 최대 20MB<br>${p.rates||p.sign?esc(fileGuide(work))+'<br>':esc(guides[work.id].file)+'<br>'}편집 중에는 이 브라우저에 저장됩니다. 통합 v2 데모에서는 실제 주문·전송이 진행되지 않으니 실제 고객 정보가 없는 예시 파일만 사용하세요. <a class="legalLink" href="#policy/privacy" target="_blank" rel="noopener">개인정보 처리방침 ↗</a></p>
  <p id="issue" role="alert"></p>
 </div>
 </div><div class="row fileFoot"><strong>${money(price(work))}</strong><div class="end"><button class="outline" id="fileOptions" onclick="backToOptions()">옵션으로</button><button id="add" class="mainbtn" onclick="addItem()">${editing<0?'장바구니 담기':'변경 내용 저장'}</button></div></div>`,true);
 preview()
}
function preview(){
 const stage=$('stage');if(!stage||!$('quickBox'))return;
 $('issue').textContent='';
 const upload=`<button class="pickFile" onclick="document.getElementById('upload').click()">${icon('folder')}${fileAsset?'다른 파일 선택':'내 파일 선택'}</button>`;
 $('fileinfo').innerHTML=fileAsset?`<div class="fileLine">${icon(imageAsset?'pic':'paper')}<b>${esc(fileAsset.name)}</b><button class="textbtn" onclick="clearAsset()">삭제</button></div>`:'';
 const box=$('quickBox');
 $('fileSizes').innerHTML=fileAsset&&!imageAsset?'':editSizes(work,true);
 stage.replaceChildren();
 if(!fileAsset){
  stage.innerHTML=`<div class="dropInner">${icon('pic')}<b>인쇄할 파일을 여기에 놓으세요</b>${upload}</div>`;
  box.innerHTML=`<div class="editIntro">${icon('pen')}<strong>사진을 골라 바로 편집하세요</strong><p>글자와 도형을 넣고, 사진을 인쇄 크기에 맞출 수 있어요.</p><button class="outline" onclick="tryPhoto()">샘플 사진으로 체험</button></div>`
 }else if(imageAsset){
  const [w,h]=items[work.id].s[work.size].split('×').map(Number);
  if(fileProof){
   const c=document.createElement('canvas');stage.append(c);Studio.proof(c,fileProof,work);
   if(fileProof.d.size!==work.size)$('issue').textContent='규격이 바뀌었습니다. 간편 편집에서 새 크기를 확인하고 편집 적용을 눌러 주세요.'
  }else{
   stage.append(imageAsset);
   if(Math.abs(imageAsset.naturalWidth/imageAsset.naturalHeight/(w/h)-1)>.04)$('issue').textContent='선택한 규격과 사진 비율이 달라요. 간편 편집에서 맞춤 또는 채우기를 선택하세요.'
  }
  box.innerHTML=`<div class="editIntro"><strong>${fileProof?'편집한 시안이 적용됐어요':'사진을 원하는 대로 꾸며보세요'}</strong><p>크기 맞춤 · 자르기 · 회전 · 글자와 도형 추가</p>
   <button class="mainbtn" id="quickStart" onclick="quickStart()">${icon('pen')}${fileProof?'다시 편집':'간편 편집'}</button>
   ${fileProof?'<button class="textbtn" onclick="resetProof()">원본으로 되돌리기</button>':''}</div>${upload}`
 }else{
  stage.innerHTML=`<div class="dropInner">${icon('paper')}<b>PDF 원본</b><button class="outline" onclick="downloadFile(fileAsset)">원본 저장</button></div>`;
  box.innerHTML=`<p class="helper">PDF는 원본으로 첨부됩니다. 간편 편집은 JPG와 PNG에서 사용할 수 있어요.</p>${upload}`
 }
 stage.ondragover=e=>{e.preventDefault();stage.classList.add('over')};
 stage.ondragleave=()=>stage.classList.remove('over');
 stage.ondrop=e=>{e.preventDefault();stage.classList.remove('over');if(!busy)uploadFile(e.dataTransfer)};
 $('add').disabled=busy||!fileAsset||!!(fileProof&&fileProof.d.size!==work.size);
 $('fileOptions').disabled=busy;
 for(const b of dial.querySelectorAll('.fileEdit button'))b.disabled=busy
}
function resetProof(){fileProof=null;delete work.designKey;preview()}
function clearAsset(){
 assetEpoch++;busy=false;delete work.file;delete work.filekey;imageAsset=null;fileAsset=null;$('upload').value='';resetProof()
}
async function quickStart(size=work.size){
 if(busy||!imageAsset)return;
 const epoch=assetEpoch,src=work.filekey||crypto.randomUUID(),model=work;
 busy=true;preview();
 try{
  if(!model.filekey)await blobStore(src,fileAsset);
  if(epoch!==assetEpoch||!dial.open||!$('stage'))return;
  model.filekey=src;busy=false;rememberFile();
  Studio.quick(withSize(model,size),imageAsset,fileProof)
 }catch{if(epoch===assetEpoch){busy=false;preview();$('issue').textContent='파일을 열 수 없습니다. 브라우저 저장 공간을 확인하세요.'}}
}
async function tryPhoto(){
 if(busy)return;
 const epoch=assetEpoch;busy=true;preview();
 try{
  const im=await decode(await (await fetch('photo0.webp')).blob());
  const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);
  const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.95));
  if(!blob)throw Error();
  if(epoch!==assetEpoch||!dial.open||!$('stage'))return;
  busy=false;await uploadFile({files:[new File([blob],'굿포트_샘플.jpg',{type:'image/jpeg'})]});
  if(epoch+1===assetEpoch&&imageAsset&&dial.open&&$('stage'))quickStart()
 }catch{if(epoch===assetEpoch){busy=false;preview();$('issue').textContent='샘플을 열 수 없습니다.'}}
}
async function uploadFile(input){
 const file=input.files[0];if(!file||busy)return;
 $('upload').value='';const epoch=++assetEpoch;busy=true;preview();
 try{
  if(!file.size||file.size>20*1024*1024)throw Error();
  const pdf=/\.pdf$/i.test(file.name);
  if(pdf){if((await file.slice(0,5).text())!=='%PDF-')throw Error()}
  else if(!/\.(jpe?g|png)$/i.test(file.name)||!['image/jpeg','image/png'].includes(file.type))throw Error();
  const img=pdf?null:await decode(file);if(epoch!==assetEpoch)return;
  imageAsset=img;fileAsset=file;work.file=file.name;delete work.filekey;busy=false;resetProof()
 }catch{if(epoch===assetEpoch){busy=false;preview();if($('issue'))$('issue').textContent='파일 형식과 크기를 확인하고 다시 선택해 주세요.'}}
}
async function addItem(){
 if(!allowed(work))return toast(inactiveText);
 if(busy||work.mode==='file'&&!fileAsset)return;
 if(work.mode==='self'&&!work.lines[0].trim()&&!work.lines[1].trim()&&!fileAsset){$('issue').textContent='문구나 이미지를 추가해 주세요.';return}
 busy=true;preview();const d=structuredClone(work);let epoch=assetEpoch;
 try{
 if(fileAsset&&!d.filekey){d.filekey=crypto.randomUUID();await blobStore(d.filekey,fileAsset)}
 if(epoch!==assetEpoch||!$('add')||!dial.open)return;
 const next=cart.slice();if(editing<0)next.push(d);else next[editing]=d;
 if(!save('cart',next))throw Error();
 cart=next;count();editing=-1;cur=d;basket()
 }catch{if($('issue'))$('issue').textContent='저장 공간을 확인하고 다시 시도해 주세요.'}
 finally{if(epoch===assetEpoch){busy=false;if($('add'))for(const b of dial.querySelectorAll('button'))b.disabled=false}}
}
function totals(list){
 const sum=amountOf(list),deliveryFee=delivery(list),bulky=list.some(d=>items[d.id]?.sign);
 const freeShip=!bulky&&deliveryFee===0&&sum>=50000;
 return `<div class="summary"><div class="row">제작비 <span>${money(sum)}</span></div><div class="row">예상 배송비 <span>${bulky?(deliveryFee?money(deliveryFee)+' + 별도 운임':'별도 확인'):freeShip?'무료배송 (5만 원 이상)':money(deliveryFee)}</span></div>${bulky?'<small>대형 출력물과 거치대 운임은 포장 크기와 수량 확인 후 안내합니다.</small>':''}${freeShip?'<small>5만 원 이상 무료배송 조건에 해당해요.</small>':''}<div class="row"><b>${bulky?'별도 운임 제외':'합계'}</b><strong>${money(sum+deliveryFee)}</strong></div></div>`
}
function lines(list,canEdit=false,showDesign=true){
 return list.map((d,i)=>{
 const p=items[d.id];
 return `<div class="cartitem"><img src="${linePic(d)}" alt=""><div><div class="row"><b>${p.name} · ${units(d)}</b><b>${money(price(d))}</b></div>
 <div class="muted">${p.s[d.size]} mm / ${p.m[d.material]} / ${p.f[d.finish]}${extraFinish(d)}</div>
 ${showDesign?`<div class="fileinfo">${d.mode==='self'?'직접 디자인 · '+esc(d.lines.slice(0,2).filter(Boolean).join(' / ')):'인쇄 파일'} ${esc(d.file||'')}</div>`:''}
 ${canEdit?`<div class="end"><button onclick="reviewDesign(${i})">시안 확인</button><button onclick="revise(${i})">옵션·디자인 수정</button><button onclick="removeLine(${i})">삭제</button></div>`:''}</div></div>`
 }).join('')
}
function revise(i){
 dial.close();history.pushState(null,'','#p/'+cart[i].id);detail(structuredClone(cart[i]),i);window.scrollTo(0,0)
}
async function reviewDesign(i,orderIndex=-1){
 const d=orderIndex>=0?orders[orderIndex].lines[i]:cart[i];let file;
 if(d.remote&&!d.designKey&&!d.filekey)return getRemoteFile(d);if(d.designKey)return Studio.review(d);
 try{if(d.filekey)file=await blobStore(d.filekey)}catch{}
 show('시안 확인',`<div id="proof" class="stage"></div>${d.filekey&&!file?'<p>원본 파일을 다시 선택해 주세요.</p>':''}<button class="outline" onclick="dial.close()">돌아가기</button>`);
 const stage=$('proof');
 if(d.mode==='self'){
 const c=document.createElement('canvas');stage.append(c);draw(c,d,file?await decode(file):null)
 }else if(file&&/\.pdf$/i.test(file.name)){
 const button=document.createElement('button');button.textContent='PDF 원본 저장';button.onclick=()=>downloadFile(file);stage.append(button)
 }else if(file){const img=await decode(file);img.style.maxHeight='100%';stage.append(img)}
}
function removeLine(i){const next=cart.filter((d,j)=>j!==i);if(!save('cart',next))return;cart=next;editing=-1;count();showCart(false)}
function quote(list,back=false){
 const body=`<p>굿포트 · ${new Date().toLocaleDateString('ko-KR')}</p>${lines(list,false,back)}${totals(list)}<p class="muted">통합 v2 데모용 예시 견적입니다. 실제 결제·제작 전 단가와 배송비를 확인해 주세요.</p>`;
 $('print').innerHTML='<h1>인쇄 견적서</h1>'+body;
 show('인쇄 견적서',body+`<div class="actions"><button class="outline" onclick="dial.close()">돌아가기</button><button class="mainbtn" onclick="printQuote(${back})">인쇄 · PDF 저장</button></div>`)
}
function printQuote(back){
 dial.close();window.print();quote(back?cart:[cur],back)
}
function guideText(){
 return `<details open><summary>어떤 상품이 적합할까요?</summary><p>첫 방문 고객에게는 명함을, 재방문 고객에게는 도장 쿠폰을 건네 보세요. 포장에는 사각 스티커를, 신메뉴 홍보에는 전단지를 추천합니다.</p></details>
 <details><summary>디자인 파일은 어떻게 준비하나요?</summary><p>선택한 규격과 가로세로 비율을 확인하고 작은 글자는 가장자리에서 안쪽에 배치하세요. 인쇄소의 재단 여백과 색상 기준을 확인해 작업하고, 여러 페이지는 순서대로 PDF 한 파일로 준비하세요.</p></details>
 <details><summary>직접 만든 시안은 어디에 저장되나요?</summary><p>디자인실에서 PNG와 PDF 시안을 내려받을 수 있습니다. 편집 내용은 이 브라우저의 내 디자인에 자동 저장됩니다. 통합 v2 데모에서는 주문이 저장되지 않으며, 브라우저 데이터를 지우면 기기의 편집 초안이 삭제됩니다.</p></details>
 <details><summary>견적서는 어떻게 받나요?</summary><p>상품 상세에서 단일 견적을, 장바구니에서 합산 견적을 확인하세요. 인쇄 창에서 PDF 저장을 선택할 수 있습니다. 간편 주문 배송비는 품목과 수량별로 계산됩니다.</p></details>
 <details><summary>이전 디자인을 다시 쓸 수 있나요?</summary><p>주문 내역에서 다시 장바구니에 담은 뒤 옵션·디자인 수정을 누르면 기존 내용을 편집할 수 있습니다. 통합 v2 데모에서는 실제 인쇄나 결제로 이어지지 않습니다.</p></details>
 <button class="mainbtn" onclick="go('list/0')">상품 둘러보기</button>`
}
