const pic=(id,life=false)=>id===40?'banner-0.svg':id===41&&life?'p4.webp':id>=40?(life?'scene':'sign')+id+'.webp':id<13?(life?'life':'p')+id+'.webp':life?(id>=36?'scene'+id+'.webp':'life'+id+'.svg'):'display'+id+'.webp';
const bannerPic=i=>['banner-0.svg','banner-1.svg','banner-2.svg','banner-0.svg','banner-0.svg'][i];
const linePic=d=>d.id===40?bannerPic(d.finish):pic(d.id);
Object.assign(paths,{share:'M9 10l6-4M9 14l6 4M9 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 5a3 3 0 1 1-6 0 3 3 0 0 1 6 0M21 19a3 3 0 1 1-6 0 3 3 0 0 1 6 0'});
let rotateTimer,quickIndex=0;
const linkGroup=i=>`<a href="#collection/${i}">${collections[i][0]}</a>`;
function productSection(id){
 return [6,1,2,3,4,5].find(i=>collections[i][1].includes(id))??0
}
function headerUI(kind,idx){
 clearInterval(rotateTimer);hidePanels();
 const active=kind==='collection'||kind==='list'&&idx?idx:kind==='p'?productSection(idx):-1;
 const order=[0,6,1,2,3,4,5];
 $('nav').innerHTML=`<button id="megaBtn" onclick="toggleMega()" aria-expanded="false" aria-controls="mega">${icon('menu')}상품 제작 전체보기</button>`+order.map(i=>`<a class="${i===active?'current ':''}${i===0?'special':''}" href="#collection/${i}">${collections[i][0]}${i===0?'✨':''}</a>`).join('');
 document.querySelectorAll('#primary a').forEach((a,i)=>a.classList.toggle('current',i===0?['','home'].includes(kind):a.hash==="#ai"?kind==="ai":a.hash===location.hash));
 $('support').hidden=kind==='studio';
 $('store').dataset.view=kind;
 $('nav').querySelectorAll('a').forEach((a,i)=>{
  a.onpointerenter=e=>{
   if(e.pointerType!=='mouse'||innerWidth<900||$('megaBtn').getAttribute('aria-expanded')==='true')return;
   clearTimeout(menuDelay);menuDelay=setTimeout(()=>openFlyout(a,order[i]),230)
  };
  a.onpointerleave=()=>clearTimeout(menuDelay)
 })
}
let menuDelay;
function openFlyout(a,i){
 if(!a.isConnected||!a.matches(':hover'))return;
 hidePanels();
 const menu=document.createElement('div');menu.id='flyout';
 menu.innerHTML=linkGroup(i)+collections[i][1].map(id=>`<a href="#p/${id}">${items[id].name}</a>`).join('');
 $('store').append(menu);
 menu.style.left=Math.min(a.getBoundingClientRect().left-15,innerWidth-232)+'px';
 menu.onpointerleave=()=>menu.remove()
}
$('store').onpointerleave=()=>{clearTimeout(menuDelay);$('flyout')?.remove()};
$('store').querySelector('.bar').onpointerenter=()=>$('flyout')?.remove();
$('nav').onpointerover=e=>{if(!e.target.closest('a'))$('flyout')?.remove()};
function hidePanels(){
 clearTimeout(menuDelay);$('flyout')?.remove();
 $('suggestions').hidden=true;$('mega').hidden=true;$('megaBtn')?.setAttribute('aria-expanded','false')
}
document.addEventListener('click',e=>{if(!e.target.closest('#store')||e.target.closest('a'))hidePanels()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!dial.open)hidePanels()});
function toggleMega(){
 const wasOpen=!$('mega').hidden;hidePanels();if(wasOpen)return;
 const cols=[[0],[6],[1],[2],[3],[4,5]];
 $('mega').innerHTML=`<div class="box"><div class="megaTop"><form onsubmit="event.preventDefault();if(this.elements[0].value.trim()){go('find/'+encodeURIComponent(this.elements[0].value.trim()));hidePanels()}"><input aria-label="전체 메뉴 검색" placeholder="명함, 전단지, 스티커 등" maxlength="60" oninput="filterMega(this.value)"><button aria-label="상품 찾기">${icon('search')}</button></form><button onclick="move('ai')">AI 추천 미리보기</button><button onclick="orderMenu()">${icon('paper')}견적서 확인</button></div><div id="columns">${cols.map(col=>`<div>${col.map(i=>`<div class="mGroup">${linkGroup(i)}${collections[i][1].map(id=>`<a href="#p/${id}" data-item="${id}">${items[id].name}</a>`).join('')}</div>`).join('')}</div>`).join('')}</div>
 <p id="notFound" hidden>일치하는 상품이 없습니다. 다른 검색어를 입력해 주세요.</p><div class="row"><a href="#list/0">전체 상품 보기</a><button onclick="hidePanels()">닫기 ${icon('close')}</button></div></div>`;
 $('mega').hidden=false;$('megaBtn').setAttribute('aria-expanded','true');if(innerWidth>720)$('mega').querySelector('input').focus({preventScroll:true});
}
const matches=(p,q)=>available(p.id)&&q.trim().toLowerCase().split(/\s+/).every(t=>[p.short,p.name,p.desc,p.tags,groups[p.g],...allowedChoices(startingSpec(p.id),'finish').map(i=>p.f[i]),...allowedChoices(startingSpec(p.id),'material').map(i=>p.m[i]),...allowedChoices(p,'size').map(i=>formatSize(p.s[i]))].join(' ').toLowerCase().replace(/\s/g,'').includes(t));
function filterMega(q){
 const seen=new Set();
 document.querySelectorAll('.mGroup').forEach(g=>{
  for(const a of g.querySelectorAll('[data-item]')){
   const id=+a.dataset.item;a.hidden=!!q&&(seen.has(id)||!matches(items[id],q));if(!a.hidden)seen.add(id)
  }
  g.hidden=!g.querySelector('[data-item]:not([hidden])')
 });
 $('notFound').hidden=!!seen.size;
}
function showSearch(){
 hidePanels();const q=$('query').value.trim(),ids=q?saleItems().filter(p=>matches(p,q)).map(p=>p.id).slice(0,6):[36,37,38,39,15];
 $('suggestions').innerHTML=`<b>${q?'추천 상품':'바로 찾기'}</b>${ids.map(id=>`<a href="#p/${id}"><img src="${pic(id)}" alt="">${items[id].name}<small>${quoteOnly(id)?'별도 견적':money(price(startingSpec(id)))+(approved[id].length>1?'~':'')}</small></a>`).join('')||'<p>검색어를 바꿔 보세요.</p>'}<a href="#list/0">전체 상품 보기</a>`;
 $('suggestions').hidden=false
}
$('query').onfocus=$('query').oninput=showSearch;
$('search').onfocusout=e=>{if(!$('search').contains(e.relatedTarget))$('suggestions').hidden=true};
function helpDesk(){
 hidePanels();show('헬프센터',`<div class="helpList"><h2>자주 묻는 질문</h2>${guideText()}<p class="noticeLinks"><a class="legalLink" href="#policy/returns" onclick="dial.close()">취소·교환·환불</a><a class="legalLink" href="#policy/privacy" onclick="dial.close()">개인정보 처리방침</a><a class="legalLink" href="#policy/seller" onclick="dial.close()">사업자 정보</a></p><button class="outline" onclick="move('guide')">상품별 제작 가이드</button></div>`)
}
function orderMenu(){
 hidePanels();show('주문/견적',`<div class="routeList">${window.MOA?.admin?'<a class="outline" href="#admin" onclick="dial.close()">발주 관리</a>':""}<button onclick="move('guest')">비회원 주문 조회</button><button onclick="historyPage()">주문 내역 확인 ${icon('next')}</button><button onclick="basket()">장바구니 보기 (${cart.length}) ${icon('next')}</button><button onclick="${cart.length?'quote(cart,true)':"move('list/0')"}">${cart.length?'장바구니 견적서 발급':'상품 선택 후 견적서 보기'} ${icon('next')}</button></div>`)
}
function nextStep(){
 show('디자인 방법 선택',`<p>${items[cur.id].name} · ${items[cur.id].s[cur.size]} mm · ${units(cur)} · ${money(price(cur))}</p><div class="routeList">${drawingAllowed(cur)?`<button onclick="dial.close();editOrderSize(cur.size)">${icon("pen")}${formatSize(items[cur.id].s[cur.size])} 간편 편집${icon("next")}</button>`:""}<button onclick="dial.close();editor('file')">${icon('folder')}${cur.filekey?'파일 확인·편집':'파일 업로드'}${icon('next')}</button><button onclick="dial.close();editor('self')">${icon('pen')}${cur.designKey?'저장한 디자인 수정':'직접 디자인하기'}${icon('next')}</button><button onclick="dial.close();selectTemplates()">${icon('tpl')}무료 템플릿으로 시작${icon('next')}</button></div><p class="muted">JPG와 PNG는 간편 편집이 가능하며 PDF는 원본으로 첨부합니다.</p>`)
}
function selectTemplates(){
 show('템플릿 선택','<div class="tpl">'+presets.map((a,k)=>`<button onclick="startFor(${k})"><canvas id="choice${k}"></canvas>${a[4]}</button>`).join('')+'</div>',true);
 presets.forEach((a,k)=>Studio.thumb($('choice'+k),k,cur))
}
function startFor(k){
 dial.close();const d=fresh(cur.id,k);for(const key of ['size','material','finish','q','corner','coating'])d[key]=cur[key];Studio.open(d,editing)
}
async function shareItem(id){
 const url=location.href.split('#')[0]+'#p/'+id;
 try{await navigator.clipboard.writeText(url);toast('상품 주소를 복사했어요.')}catch{show('상품 공유',`<input aria-label="상품 주소" readonly value="${esc(url)}" onclick="this.select()">`)}
}
function mine(){
 const drafts=reading('drafts').filter(v=>allowed(v.d));
 $('main').innerHTML=`<section class="flowPage">${pageHeading('마이페이지','내 디자인과 장바구니를 확인하세요. (통합 v2 데모)')}${profileSummary()}<div class="routeList">${window.MOA?.admin?'<a class="outline" href="#admin" onclick="dial.close()">발주 관리</a>':""}<button onclick="historyPage()">주문 내역 ${orders.length}건 ${icon('next')}</button><button onclick="openSaved()">찜한 상품 ${saved.length}개 ${icon('next')}</button><button onclick="basket()">장바구니 ${cart.length}건 ${icon('next')}</button></div><div class="head"><h2>내 디자인</h2><a href="#studio">디자인실</a></div><div class="tpl">${drafts.map((d,i)=>`<button onclick="go('studio/${d.key}')"><canvas id="mine${i}"></canvas>${esc(d.name||'이름 없음')}</button>`).join('')||'<a href="#templates">첫 디자인 만들기</a>'}</div></section>`;
 drafts.forEach((d,i)=>Studio.mini($('mine'+i),d.pages[0],d.d))
}
function swipe(el,fn){
 let start;el.ontouchstart=e=>start=e.touches[0];el.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-start.clientX;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(t.clientY-start.clientY))fn(dx<0?1:-1)}
}
function shelf(title,ids,url){
 return `<section class="shelf"><div class="head"><h2>${title}</h2><a href="#${url}">전체보기</a></div>${cards(ids)}</section>`
}
function home(){
 $('main').innerHTML=`${intro()}${gpHomeCats()}${situationBanner()}${cardOrderSection()}${gpSetSection()}${expressShelf()}
 <div class="centerStrip"><a class="outline" href="#edit">크기별 간편 편집</a><a href="#list/0">전체 상품 ${liveIds.length}종 보기</a></div>
 ${shelf('매장 홍보물',[40,41,42,43,44],'collection/6')}
 ${shelf('명함과 도장 쿠폰',[0,14,15],'collection/1')}
 <a class="reco" href="#ai"><span aria-hidden="true">✦</span> AI 추천 미리보기 · 상황별 인쇄물 찾기</a>
 ${shelf('포스터와 전단지, 초대장',[5,2,23,24,25],'list/0')}
 <section class="features"><h2>주문 전 알아두면 좋은 팁</h2><div>${[['파일 준비 가이드','guide'],['수량별 견적 비교','list/0'],['내 디자인 이어서 편집','mine']].map(([t,l])=>`<a href="#${l}">${t}<small>바로가기</small></a>`).join('')}</div></section>
 <section class="tplHome"><div class="head"><h2>무료 템플릿을 상품에 미리 입혀보세요!</h2><a href="#templates">전체보기</a></div><div id="templatesList"></div></section>
`;
 templateList(0)
}
function templatesPage(){
 $('main').innerHTML=`<section class="flowPage">${pageHeading('무료 디자인 템플릿','상품을 고르고 마음에 드는 디자인을 눌러 문구와 사진을 바꿔 보세요.')}<div id="templatesList"></div></section>`;templateList(0)
}
function templateList(id){
 const d=fresh(id);
 $('templatesList').innerHTML=`<div class="catChips">${liveIds.map(i=>`<button class="${i===id?'chosen':''}" onclick="templateList(${i})">${items[i].name}</button>`).join('')}</div><div class="tpl">${presets.map((a,k)=>`<button onclick="Studio.open(fresh(${id},${k}),-1)"><canvas id="t${k}"></canvas>${a[4]} ${items[id].short}</button>`).join('')}</div>`;
 presets.forEach((p,i)=>Studio.thumb($('t'+i),i,d))
}
const categoryThemes=['#5543ba','#1b5a51','#174589','#f58139','#773849','#236a56','#bb1b30','#2d4da7','#a86168','#147779','#29447d','#7848a1','#7f3326','#007282'];
function collection(i){
 const [label,ids,slogan,heading]=collections[i];
 document.title=label+' | 굿포트';
 const tags=i===6?[['입구·외벽',[40,41]],['유리창·벽면',[42,5]],['안내·메뉴판',[43,44]]]:i===0?ids.map(id=>[items[id].name,[id]]):[];
 const sets=[['전체보기',ids],...tags];
 $('main').innerHTML=`<section class="collection${i===6?' signsCollection':''}" aria-label="${label}"><div class="catArt" style="--color:${categoryThemes[i]}"><div><h1>${slogan}<br>${heading}</h1><a href="#p/${ids[0]}">상품 보기</a></div><div class="artStack"${ids.length===1?' data-single="true"':''}>${[ids[1]??ids[0],ids[0]].map(id=>`<img src="${pic(id)}" alt="">`).join('')}</div></div><div class="catChips">${sets.map(([title,arr],k)=>`<button class="${k?'':'chosen'}">${title}${k?' <span>'+arr.length+'</span>':''}</button>`).join('')}</div>${i===1?cardOrderSection():''}<div id="collectionCards">${cards(ids)}</div></section>`;
 const banner=document.querySelector('.catArt');
 let page=0;
 const count=ids.length;
 const controls=document.createElement('div');controls.className='catDots';banner.append(controls);
 controls.innerHTML=Array.from({length:count},(_,j)=>`<button aria-label="${items[ids[j]].name} 배너" aria-pressed="${j===0}"></button>`).join('');
 function switchPanel(n){
  page=(n+count)%count;
  const id=ids[page];
  banner.querySelector('h1').innerHTML=page?(items[id].sign?items[id].s[0]+' mm':items[id].desc)+'<br>'+items[id].name:slogan+'<br>'+heading;
  banner.querySelector('a').href='#p/'+id;
  banner.style.setProperty('--color',categoryThemes[(i+page)%categoryThemes.length]);
  const pictures=banner.querySelectorAll('img');pictures[0].src=pic(ids[(page+1)%ids.length]);pictures[1].src=pic(id);
  Array.from(controls.children).forEach((b,k)=>b.setAttribute('aria-pressed',k===page))
 }
 Array.from(controls.children).forEach((b,k)=>b.onclick=()=>switchPanel(k));
 swipe(banner,n=>switchPanel(page+n));
 const buttons=document.querySelectorAll('.catChips button');
 buttons.forEach((b,k)=>b.onclick=()=>{buttons.forEach(el=>el.classList.toggle('chosen',el===b));$('collectionCards').innerHTML=cards(sets[k][1])})
}
