// Every shortcut points at the catalog's actual product and size indices.
const byFormat={'364×515':'B3','105×148':'A6','147.5×210':'A5','148×210':'A5','210×297':'A4','297×420':'A3','420×594':'A2','594×841':'A1'};
function paperName(value){
 return byFormat[value]||byFormat[value.split('×').reverse().join('×')]||''
}
function withSize(d,size){
 const next={...d,size},rates=items[d.id].sizeRates;
 if(rates&&size!==d.size){
  const n=rates[d.size][d.q??0][0];
  const i=rates[size].findIndex(row=>row[0]>=n);
  next.q=i<0?rates[size].length-1:i
 }
 const qs=allowedChoices(next,'q');
 if(!qs.includes(next.q))next.q=qs.find(i=>i>=d.q)??qs.at(-1);
 return next
}
function presetName(p,i){
 return p.id===39?['대봉투','중봉투','소봉투'][i]:paperName(p.s[i])
}
function formatSize(value){
 return [paperName(value),value+' mm'].filter(Boolean).join(' · ')
}
const formatGroups=[
 ['전체',liveIds],['명함·쿠폰',[36,0,14,15]],['스티커',[37]],['전단지',[38,2,23]],['매장 홍보물',[40,41,5,42,43,44]],['엽서·청첩장',[24,25]],['봉투',[39]]
];
function formatList(){
 document.title='사이즈별 간편 편집 | 모아인쇄';
 $('main').innerHTML=`<section class="formatHome">
 <div class="formatHead"><div><h1>간편 편집</h1><p>상품별로 정해진 규격을 선택하면 바로 편집할 수 있어요.</p></div>
 <label>${icon('search')}<input type="search" id="formatQuery" aria-label="상품명 또는 규격 검색" placeholder="예) 명함, A4, 90×50" oninput="displayFormats()"></label></div>
 <div class="formatTabs">${formatGroups.map(([name],i)=>`<button aria-pressed="${i===0}" onclick="selectFormatGroup(${i})">${name}</button>`).join('')}</div>
 <div id="formatResults"></div></section>`;
 displayFormats()
}
function selectFormatGroup(i){
 document.querySelectorAll('.formatTabs button').forEach((b,k)=>b.setAttribute('aria-pressed',i===k));
 $('formatQuery').value='';displayFormats()
}
function displayFormats(){
 const key=s=>s.normalize('NFKC').toLowerCase().replace(/mm|[\s·]/g,'').replace(/[x*]/g,'×');
 const search=$('formatQuery').value.trim().replace(/(\d)\s*[xX×*]\s*(?=\d)/g,'$1×').split(/\s+/).map(key).filter(Boolean);
 const group=[...document.querySelectorAll('.formatTabs button')].findIndex(el=>el.getAttribute('aria-pressed')==='true');
 const cards=[...new Set(formatGroups[group][1])].map(id=>{
  const p=items[id];
  const buttons=p.s.map((s,i)=>{
   if(!hasSize(id,i))return "";
   if(!search.every(q=>/^\d+(?:\.\d+)?×\d+(?:\.\d+)?$/.test(q)?s===q:key(p.name+' '+p.short+' '+(p.sign?p.tags:'')+' '+presetName(p,i)+' '+formatSize(s)).includes(q)))return '';
   return `<button onclick="Studio.sized(${id},${i})" aria-label="${p.name} ${formatSize(s)} 간편 편집">${sizeIcon(s)}<b>${presetName(p,i)||(['정사각','가로','세로'][aspect(s)])}</b><span>${s} mm</span>${icon('next')}</button>`
  }).join('');
  return buttons?`<article class="formatCard"><div><img loading="lazy" src="${pic(id)}" alt=""><div><h2>${p.name}</h2><small>${Math.min(...approved[id].map(([s,,,q])=>sizesOf(p,s)[q])).toLocaleString('ko-KR')}${p.unit}${approved[id].length===1?"":"부터"}${sizeName(id)==="규격"?"":" · "+sizeName(id)}</small></div></div>${buttons}</article>`:''
 }).join('');
 $('formatResults').innerHTML=cards||`<div class="noFormat"><b>일치하는 규격이 없어요. 등록된 사이즈를 선택해 주세요.</b><button class="outline" onclick="selectFormatGroup(0)">전체 규격 보기</button></div>`
}
function aspect(s){const [w,h]=s.split('×').map(Number);return w===h?0:w>h?1:2}
function sizeIcon(s){
 const [w,h]=s.split('×').map(Number),m=21/Math.max(w,h);
 return `<i class="sheetIcon" aria-hidden="true"><i style="width:${w*m}px;height:${h*m}px"></i></i>`
}
function editSizes(d,fromFile=false){
 const p=items[d.id];
 return `<div class="editSizes"><strong>${icon('pen')}간편 편집</strong><div>${allowedChoices(d,'size').map(i=>{const s=p.s[i];return `<button type="button" aria-label="${formatSize(s)} 간편 편집" aria-pressed="${i===d.size}" onclick="${fromFile?'quickSize':'editOrderSize'}(${i})">${sizeIcon(s)}<span>${formatSize(s)}</span></button>`}).join('')}</div></div>`
}
function drawingAllowed(d){return !(d.filekey&&/\.pdf$/i.test(d.file||''))}
function editOrderSize(i){
 if(!hasSize(cur.id,i))return;
 const d=withSize(cur,i);
 if(d.filekey&&/\.pdf$/i.test(d.file||''))return toast('PDF는 원본 파일로만 첨부할 수 있습니다.');
 if(!d.filekey&&!d.designKey)return Studio.sized(d.id,i,d,editing);
 Studio.open(d,editing,true)
}
function quickSize(i){
 if(busy||!hasSize(work.id,i))return;
 if(imageAsset)return quickStart(i);
 if(fileAsset)return;
 const d=structuredClone(work);dial.close();Studio.sized(d.id,i,d,editing)
}


function hasSize(id,index){
 return allowedChoices({id},'size').includes(index)
}
function presetPicker(d,editingSize=false){
 const p=items[d.id],maxSide=Math.max(...p.s.filter((_,i)=>hasSize(d.id,i)).flatMap(s=>s.split('×').map(Number)));
 if(allowedChoices(d,'size').length===1)return `<div class="lockLine"><span>제작 규격</span><b>${formatSize(p.s[d.size])}</b></div>`;
 return `<section class="presetPanel"><div><b>${sizeName(d.id)} 선택</b><small>${p.rates?'수량별 상품 금액 · 배송비 별도':'규격별 수량과 제작비'}</small></div>
 <div class="presetGrid${p.s.length>3?' wrapSizes':''}${p.rates?' pricedSizes':''}" role="group" aria-label="상품 규격">${p.s.map((s,i)=>{
  if(!hasSize(d.id,i))return '';
  const [w,h]=s.split('×').map(Number),active=d.size===i;
  const next=withSize(d,i),cost=price({...next,fixed:undefined});
  return `<button type="button" aria-pressed="${active}" data-opt="preset${i}" onclick="${editingSize?`Studio.selectSize(${i})`:p.rates?`selectFastSize(${i})`:`updateOpt('size',${i})`}">
  <span class="presetShape"><i style="width:${w*34/maxSide}px;height:${h*34/maxSide}px;${d.id===17?'border-radius:50%':''}"></i>${presetName(p,i)}</span>
  <strong>${s} mm</strong><small>${units(next)} · ${money(cost)}</small></button>`
 }).join('')}</div></section>`
}
function fixedStart(d){
 return `<button class="mainbtn fixedStart" onclick="editOrderSize(${d.size})">${icon('pen')} ${formatSize(items[d.id].s[d.size])} 간편 편집</button>`
}
function orderedToolbar(d){
 const p=items[d.id],unit=formatSize(p.s[d.size]);
 const label=`<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>${unit}`;
 return `<div class="lockedProduct"><b>${p.name}</b>${allowedChoices(d,'size').length>1?`<button type="button" aria-label="규격 변경 · ${unit}" onclick="Studio.chooseSize()">${label} ${icon('next')}</button>`:`<strong>${label}</strong>`}</div>`
}

