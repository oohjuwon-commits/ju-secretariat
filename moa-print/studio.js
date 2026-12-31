Object.assign(paths,{
 pen:'M4 16 17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8',
 tpl:'M3 3h7v18H3zM14 3h7v7h-7zM14 14h7v7h-7z',
 type:'M4 8V4h16v4M12 4v16M8 20h8',pic:'M3 4h18v16H3zM3 16l5-5 4 4 3-3 6 6M15 8h.1',
 geom:'M12 3l5 8H7zM3 14h7v7H3zM21 17.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0',
 stack:'M2 8l10-5 10 5-10 5zM2 12l10 5 10-5M2 16l10 5 10-5',
 undo:'M9 4 3 10l6 6M4 10h10q7 0 7 8v2',redo:'M15 4l6 6-6 6M20 10H10q-7 0-7 8v2',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 folder:'M2 6V4h8l2 3h10v13H2z',copy:'M8 8h13v13H8zM4 16H3V3h13v1',bin:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7'
});
const Studio=(()=>{
const templates=[...presets.map(p=>p[4]),'아이스 라테','튤립 마켓','베이커리','제주 여행'];
const order=[4,5,6,7,0,1,2,3], names={text:'글자',rect:'사각형',oval:'원',star:'별',triangle:'삼각형',photo:'사진',flower:'꽃',arch:'아치'};
const tabs=[['tpl','템플릿'],['type','글자'],['pic','사진'],['geom','도형'],['stack','레이어']];
const faces=['sans-serif','Georgia, serif','monospace','"AppleMyungjo","Batang","Noto Serif CJK KR",serif'];
let fileSession=null;
let doc,sel=-1,tab=0,zoom=1,undo=[],redo=[],drag,observer,slot=-1,original,snap=[],dirty=false;
const images=new Map(), waiting=new Map(),uid=()=>crypto.randomUUID(),clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const page=()=>doc.pages[doc.at],layers=()=>page().layers,selected=()=>layers()[sel],size=d=>items[d.id].s[d.size].split('×').map(Number);
const obj=(kind,x,y,w,h,color,ext={})=>({kind,x,y,w,h,color,angle:0,alpha:100,...ext});
const txt=(text,x,y,w,h,color,font=0,bold=true,align='center')=>obj('text',x,y,w,h,color,{text,font,bold,align});
function template(k,d){
 if(k<0)return {bg:'#ffffff',layers:[]};
 const [W,H]=size(d),r=W/H,wide=r>1.1,short=Math.min(1,r),a=[],add=(...q)=>a.push(obj(...q)),t=(...q)=>a.push(txt(...q));
 let bg;
 if(k<4){
  const [title,sub,b,f]=presets[k];bg=b;
  const emblem=(shape,x,y,s,c,angle=0)=>add(shape,x,y,s*short/r,s*short,c,{angle});
  if(k===0){
   for(const [x,y,s] of [[.09,.13,.42],[.85,.88,.52],[.85,.13,.13],[.17,.84,.1]])emblem('flower',x,y,s,f);
  }else if(k===1){
   emblem('oval',.5,.25,.25,'#ffdb61');
   for(let i=0;i<3;i++)add('rect',.5,.8+i*.04,.6-i*.13,.009,f);
  }else if(k===2){
   for(let i=0;i<8;i++)add('rect',(i+.5)/8,i%2?.91:.09,.126,.18,f);
  }else{
   for(let i=0;i<3;i++)emblem('triangle',.5+(i-1)*.115*short/r,i===1?.19:.22,.17,f);
   add('rect',.5,.78,.26,.006,f)
  }
  t(title,.5,.49,.83,.143,f,k===3?3:0);t(sub,.5,.65,.80,.064,f,0,false);
 }else{
  const [title,sub,kicker,b,f,font]=[
   ['Iced Latte','여름을 담은 한 잔','M O A    C O F F E E','#362217','#ffe6aa',1],
   ['Tulip Market','꽃이 있는 주말','B L O O M    S T U D I O','#f9d5de','#922444',1],
   ['Daily Bread','매일 아침 구워요','M O R N I N G    B A K E','#fff1cd','#a63b19',1],
   ['JEJU','바다를 따라 걷는 여행','I S L A N D    T R I P','#e0f4fc','#114f9e',0]
  ][k-4];bg=b;
  add('photo',wide?.735:.5,wide?.5:.685,wide?.53:1,wide?1:.63,'#ffffff',{src:'photo'+(k-4)+'.webp',locked:true});
  const x=wide?.235:.5,w=wide?.4:.88;
  t(kicker,x,wide?.23:.067,w,wide?.043:.026,f,0,true);
  t(title,x,wide?.46:.185,w,wide?.21:.128,f,font);
  t(sub,x,wide?.69:.303,w,wide?.082:.043,f,0,false);
  if(wide)add('rect',x,.82,.07,.008,f);
 }
 return {bg,layers:a};
}
function fetchPic(src){
 if(images.has(src))return Promise.resolve(images.get(src));
 if(!waiting.has(src))waiting.set(src,(async()=>{
  let img;
  if(/^photo[0-3]\.webp$/.test(src)){img=new Image();img.src=src;await img.decode()}
  else img=await decode(await blobStore(src));
  images.set(src,img);return img
 })().finally(()=>waiting.delete(src)));
 return waiting.get(src)
}
function loadPics(pages){return Promise.all(pages.flatMap(p=>p.layers.filter(a=>a.src).map(a=>fetchPic(a.src))))}
function paint(c,p,d,long=700){
 const [w,h]=size(d),W=c.width=Math.round(long*w/Math.max(w,h)),H=c.height=Math.round(long*h/Math.max(w,h)),g=c.getContext('2d');
 g.fillStyle=p.bg;g.fillRect(0,0,W,H);g.imageSmoothingQuality='high';
 for(const o of p.layers){
  if(o.hidden)continue;
  const a=W*o.w,b=H*o.h;
  g.save();g.translate(W*o.x,H*o.y);g.rotate(o.angle*Math.PI/180);g.globalAlpha=o.alpha/100;g.fillStyle=o.color;
  if(o.kind==='text'){
   const lines=o.text.split('\n'),font=s=>`${o.bold?800:400} ${s}px ${faces[o.font]}`;
   g.font=font(100);
   const fs=Math.min(b/lines.length/1.16,a*100/Math.max(1,...lines.map(line=>g.measureText(line).width)));
   g.font=font(fs);g.textAlign=o.align;g.textBaseline='middle';
   lines.forEach((line,i)=>g.fillText(line,o.align==='left'?-a/2:o.align==='right'?a/2:0,(i-(lines.length-1)/2)*fs*1.16,a));
  }else if(o.kind==='photo'){
   const im=images.get(o.src);
   if(im){
    const scale=Math.max(a/im.width,b/im.height)*(o.crop||1),sw=a/scale,sh=b/scale;
    if(o.flip)g.scale(-1,1);
    g.drawImage(im,(im.width-sw)*(o.fx??.5),(im.height-sh)*(o.fy??.5),sw,sh,-a/2,-b/2,a,b)
   }else{g.fillStyle='#eaeaf0';g.fillRect(-a/2,-b/2,a,b)}
  }else{
   g.scale(a/2,b/2);g.beginPath();
   if(o.kind==='oval')g.arc(0,0,1,0,Math.PI*2);
   if(o.kind==='rect')g.rect(-1,-1,2,2);
   if(o.kind==='arch'){g.arc(0,0,1,Math.PI,2*Math.PI);g.lineTo(1,1);g.lineTo(-1,1)}
   if(o.kind==='star'||o.kind==='triangle'){
    const n=o.kind==='star'?10:3;
    for(let i=0;i<n;i++){let r=n===10&&i%2?.45:1;g.lineTo(r*Math.sin(i*2*Math.PI/n),-r*Math.cos(i*2*Math.PI/n))}
   }
   if(o.kind==='flower')for(let i=0;i<8;i++){g.rotate(Math.PI/4);g.moveTo(.3,.48);g.ellipse(0,.48,.3,.52,0,0,Math.PI*2)}
   g.fill();if(o.kind==='flower'){g.beginPath();g.fillStyle=p.bg;g.arc(0,0,.24,0,Math.PI*2);g.fill()}
  }
  g.restore()
 }
}
function mini(c,p,d){
 const render=()=>paint(c,p,d,460);render();
 if(p.layers.some(o=>o.src&&!images.has(o.src)))loadPics([p]).then(render).catch(()=>toast('사진을 불러오지 못했습니다.'))
}
function thumb(c,k,d=fresh(0)){mini(c,template(k,d),d)}
const list=()=>reading('drafts');
function persist(){
 if(!doc)return;
 const ok=save('drafts',[doc,...list().filter(v=>v.key!==doc.key)]);
 dirty=!ok;if($('autos'))$('autos').textContent=ok?'✓ 자동 저장됨':'저장 실패';
 if(!ok)toast('기기 저장 공간이 부족합니다. 시안을 내려받아 주세요.')
}
function fitPhoto(o,fill){
 const im=images.get(o.src);if(!im)return;
 const [w,h]=size(doc.d),sideways=Math.abs(o.angle)===90;
 const W=sideways?h:w,H=sideways?w:h;
 const k=Math.min(W/im.naturalWidth,H/im.naturalHeight);
 Object.assign(o,{x:.5,y:.5,w:(fill?W:im.naturalWidth*k)/w,h:(fill?H:im.naturalHeight*k)/h,crop:1,fx:.5,fy:.5})
}
function photoTool(action){
 const o=selected();
 if(!o?.src||o.hidden||o.locked)return;
 change(()=>{
  if(action==='flip')o.flip=!o.flip;
  else{
   if(action==='rotate')o.angle=(((Math.round(o.angle/90)+3)%4)-2)*90;
   else if(o.angle%90)o.angle=0;
   fitPhoto(o,action==='fill')
  }
 })
}
function resizePages(v,next){
 const before=size(v.d),after=size(next);
 if(before.join('×')===after.join('×'))return;
 const scale=Math.min(after[0]/before[0],after[1]/before[1]);
 const rx=before[0]*scale/after[0],ry=before[1]*scale/after[1];
 for(const p of v.pages)for(const o of p.layers){
  if(o.kind==='photo'&&o.w===1&&o.h===1&&o.x===.5&&o.y===.5&&o.locked)continue;
  o.w*=rx;o.h*=ry;o.x=.5+(o.x-.5)*rx;o.y=.5+(o.y-.5)*ry
 }
}
function twoSides(d){return [36,38].includes(d.id)||items[d.id].f[d.finish]==='양면'}
function addBack(v){
 if(twoSides(v.d)&&v.pages.length===1)v.pages.push(template(-1,v.d))
}
function sized(id,index,orderData=fresh(id),cartIndex=-1){
 if(!hasSize(id,index)||id!==orderData.id)return;
 const d=structuredClone(withSize(orderData,index));d.mode='self';
 delete d.file;delete d.filekey;delete d.designKey;delete d.remote;
 const v=create(d,-1);v.sized=true;addBack(v);
 dial.close();launch(v,cartIndex);persist()
}
function quick(d,im,proof){
 if(!allowed(d))return toast(inactiveText);
 const opts=structuredClone(d);delete opts.filekey;delete opts.file;delete opts.designKey;opts.mode='self';
 const v=proof?structuredClone(proof):create(opts,-1);
 resizePages(v,opts);v.key=uid();v.d=opts;v.sized=true;v.at=0;addBack(v);
 images.set(d.filekey,im);
 if(!proof){
  v.name=d.file.replace(/\.[^.]+$/,'').slice(0,34)+' 시안';
  v.pages[0].layers.push(obj('photo',.5,.5,1,1,'#ffffff',{src:d.filekey}))
 }
 dial.close();
 fileSession={main:Array.from($('main').childNodes),top:window.scrollY,title:document.title};
 mount(v,editing);
 if(!proof)fitPhoto(layers()[0],false);
 sel=layers().findIndex(o=>o.src&&!o.hidden&&!o.locked);
 refresh();persist();
 $('returnFile').focus({preventScroll:true})
}
async function finishFile(apply){
 if(!fileSession)return;
 const owner=doc;
 if(apply){
  if(doc.pages.some(p=>!p.layers.some(o=>!o.hidden&&o.alpha>0&&(o.kind!=='text'||o.text.trim())))){
   if(doc.pages.length===2){toast('앞면과 뒷면을 모두 채워 주세요.');return}
   toast('인쇄할 사진이나 문구를 추가해 주세요.');return
  }
  const desk=$('desk');desk.inert=true;
  try{
   const v=structuredClone(doc),key=uid();
   await loadPics(v.pages);await blobStore(key,v);
   if(owner!==doc)return;
   work.size=v.d.size;work.q=v.d.q;work.designKey=key;fileProof=v
  }catch{desk.inert=false;toast('시안과 기기 저장 공간을 확인해 주세요.');return}
 }
 leave();if(apply)rememberFile();editorUI()
}
function proof(c,v,d){paint(c,v.pages[0],d,1050)}
function leave(){
 if(!doc)return;
 if(dirty)persist();
 observer?.disconnect();document.body.classList.remove('studio');doc=null;drag=null;window.removeEventListener('keydown',keys);
 if(fileSession){
  $('main').replaceChildren(...fileSession.main);
  document.title=fileSession.title;window.scrollTo(0,fileSession.top);fileSession=null
 }
}
function create(d,k){
 return {key:uid(),name:items[d.id].short+' 디자인',d,at:0,pages:[template(k,d)]}
}
function launch(v,index=-1){
 leave();history.pushState(null,'','#studio/'+v.key);mount(v,index);
}
async function open(d,index,fromSizes=false){
 if(!allowed(d))return toast(inactiveText);
 const old=location.hash;
 try{
  const opts=structuredClone(d);delete opts.designKey;delete opts.filekey;delete opts.file;opts.mode='self';
  let v=create(opts,opts.theme);
  if(d.designKey){v=await check(d);resizePages(v,opts);v.key=uid();v.d=opts}
  else if(d.mode==='file'&&d.filekey&&!/\.pdf$/i.test(d.file)){
   const im=await fetchPic(d.filekey),[w,h]=size(opts),k=Math.min(w/im.width,h/im.height);
   v.pages=[{bg:'#ffffff',layers:[obj('photo',.5,.5,im.width*k/w,im.height*k/h,'#ffffff',{src:d.filekey})]}]
  }
  else if(d.mode==='self'){
   const p=v.pages[0],ts=p.layers.filter(o=>o.kind==='text');
   ts.forEach((o,i)=>{o.text=d.lines[i];o.color=d.lines[3]});p.bg=d.lines[2];
   if(d.filekey){await fetchPic(d.filekey);p.layers.push(obj('photo',.5,.24,.2,.2,'#ffffff',{src:d.filekey}))}
  }
  if(!d.designKey&&d.mode==='self'&&[36,38].includes(d.id)){
   const back=structuredClone(v.pages[0]);const ts=back.layers.filter(o=>o.kind==='text');if(ts.length>1){ts[0].text=d.lines[1];ts[1].text=d.lines[0]}v.pages.push(back)
  }
  if(fromSizes||location.hash.startsWith("#p/"))v.sized=true;
  if(d.mode==="file")addBack(v);if(location.hash===old)launch(v,index)
 }catch{toast('원본을 불러오지 못했습니다. 이 브라우저의 저장 기록을 확인해 주세요.')}
}
function enter(id){
 const v=(id?list().find(v=>v.key===id&&allowed(v.d)):list().find(v=>allowed(v.d)))||create(fresh(0),4);
 history.replaceState(null,'','#studio/'+v.key);mount(v,-1)
}
function mount(v,index){
 doc=v;slot=index;original=cart[index];sel=-1;zoom=1;tab=fileSession?1:0;undo=[];redo=[];snap=[];dirty=false;
 document.body.classList.add('studio');document.title='디자인실 | 모아인쇄';
 $('main').innerHTML=`<div id="desk">
 <div class="topS">${fileSession?`<button id="returnFile" onclick="Studio.finishFile(false)">${icon('prev')}파일 선택</button><strong class="quickTitle">간편 편집</strong>`:`<a href="${v.sized?'#edit':'#home'}">${icon('prev')}${v.sized?'간편 편집':'모아인쇄'}</a>
 <button onclick="Studio.files()">${icon('folder')}내 디자인</button>`}
 <input id="docname" aria-label="디자인 이름" maxlength="40" value="${esc(doc.name)}" oninput="Studio.rename(this.value)">
 <span id="autos">이 브라우저에 저장</span>
 <button id="undo" aria-label="실행 취소" title="실행 취소" onclick="Studio.step(0)">${icon('undo')}</button>
 <button id="redo" aria-label="다시 실행" title="다시 실행" onclick="Studio.step(1)">${icon('redo')}</button>
 <button class="outS" onclick="Studio.exportMenu()" aria-label="다운로드">${icon('down')}<span>다운로드</span></button>
 ${fileSession?'<button class="buyS" onclick="Studio.finishFile(true)">편집 적용</button>':`<button class="buyS" onclick="Studio.offer()">${index<0?'장바구니 담기':'수정 완료'}</button>`}</div>
 <div class="railS">${tabs.map(([i,label],k)=>`<button onclick="Studio.panel(${k},true)">${icon(i)}${label}</button>`).join('')}</div>
 <div id="panelS"></div>
 <div class="workS"><div id="spec"></div><div id="room"><div id="frameS"><canvas id="sheet" aria-label="편집 화면"></canvas><div id="emptyCanvas" class="emptyCanvas" onpointerdown="event.stopPropagation()" hidden></div><input type="file" id="sizeUpload" accept="image/jpeg,image/png,image/webp" hidden onchange="Studio.upload(this)"><div id="selectS"></div><i id="gx"></i><i id="gy"></i></div></div>
 <div id="pagesS"></div></div>
 <div id="props"></div></div>`;
 if(fileSession)$('desk').classList.add('fileDesk');
 const frame=$('frameS');frame.onpointerdown=down;frame.onpointermove=moveDrag;frame.onpointerup=frame.onpointercancel=up;
 frame.ondblclick=()=>{if(selected()?.kind==='text'){inspect(true);$('word').select()}};
 window.addEventListener('keydown',keys);
 observer=new ResizeObserver(fit);observer.observe($('room'));
 refresh();loadPics(doc.pages).then(()=>{if(doc===v)drawNow()}).catch(()=>toast('일부 사진을 불러올 수 없습니다. 사진을 교체해 주세요.'));
 if(list().some(x=>x.key===v.key))$('autos').textContent='✓ 자동 저장됨';
 else $('autos').textContent='편집 시 자동 저장'
}
function rename(s){doc.name=s;persist()}
function baseline(){return JSON.stringify([doc.d,doc.pages,doc.at])}
function record(old){
 if(old===baseline())return;
 undo.push(old);if(undo.length>70)undo.shift();redo=[];persist();buttons()
}
function change(fn){const old=baseline();fn();record(old);refresh()}
function step(forward){
 const src=forward?redo:undo;if(!src.length)return;
 (forward?undo:redo).push(baseline());[doc.d,doc.pages,doc.at]=JSON.parse(src.pop());sel=-1;persist();refresh()
}
function buttons(){$('undo').disabled=!undo.length;$('redo').disabled=!redo.length}
function refresh(){
 const d=doc.d,p=items[d.id];
 $('spec').innerHTML=`<select aria-label="인쇄 상품" onchange="Studio.product(+this.value)">${saleItems().map(o=>`<option value="${o.id}" ${o.id===d.id?'selected':''}>${o.name}</option>`).join('')}</select>
 <select aria-label="작업 크기" onchange="Studio.opt('size',+this.value)">${allowedChoices(d,'size').map(i=>`<option value="${i}" ${i===d.size?'selected':''}>${formatSize(p.s[i])}</option>`).join('')}</select>
 <span></span><button onclick="Studio.scale(-.25)" aria-label="축소">−</button><button id="zoomS" onclick="Studio.scale(0)">${Math.round(zoom*100)}%</button><button onclick="Studio.scale(.25)" aria-label="확대">＋</button>`;
 $('pagesS').innerHTML=`<button aria-label="이전 쪽" ${doc.at?'':'disabled'} onclick="Studio.turn(-1)">${icon('prev')}</button>${doc.at+1} / ${doc.pages.length} 쪽<button aria-label="다음 쪽" ${doc.at+1===doc.pages.length?'disabled':''} onclick="Studio.turn(1)">${icon('next')}</button>
 <button onclick="Studio.pg(0)">＋ 쪽 추가</button><button onclick="Studio.pg(1)" aria-label="쪽 복제">${icon('copy')}<span>쪽 복제</span></button><button onclick="Studio.pg(2)" aria-label="쪽 삭제" ${doc.pages.length===1?'disabled':''}>${icon('bin')}</button>`;
 if(p.sign&&doc.pages.length===1)$('pagesS').textContent='단면 1쪽 · '+p.f[d.finish];
 if(d.id===5&&doc.pages.length===1)$('pagesS').textContent='단면 1쪽 · 같은 디자인 10매';
 if(doc.sized||fileSession||slot>=0){
  const spec=$('spec');
  spec.querySelectorAll('select').forEach(el=>el.remove());
  spec.insertAdjacentHTML('afterbegin',orderedToolbar(d))
 }
 if(fileSession){
  $('pagesS').innerHTML=`<button onclick="Studio.add('text',0)">${icon('type')}글자 추가</button><button onclick="Studio.pick(-1,true)">배경색</button><button onclick="Studio.originalPhoto()">원본 사진</button>`
 }
 if(twoSides(d)&&doc.pages.length===2&&(fileSession||p.rates||doc.sized)){
  $('pagesS').innerHTML=['앞면','뒷면'].map((side,i)=>`<button class="sideS ${doc.at===i?'on':''}" aria-pressed="${doc.at===i}" onclick="Studio.turn(${i-doc.at})">${side}${!doc.pages[i].layers.length?' · 비어 있음':''}</button>`).join('')+`<button onclick="Studio.copySide()">${icon('copy')}반대면 복사</button>`
 }
 const helper=$('emptyCanvas');
 helper.hidden=!!layers().length;
 helper.innerHTML=helper.hidden?'':`<strong>${formatSize(p.s[d.size])}</strong><div><button onclick="document.getElementById('sizeUpload').click()">${icon('pic')}사진 넣기</button><button onclick="Studio.add('text',0)">${icon('type')}글자 넣기</button></div>`;
 panel(tab);inspect();buttons();fit()
}
function fit(){
 if(!doc)return;
 const room=$('room'),f=$('frameS'),[w,h]=size(doc.d),m=innerWidth<720?36:72;
 const s=Math.max(1/100,Math.min((room.clientWidth-m)/w,(room.clientHeight-m)/h))*zoom;
 f.style.width=w*s+'px';f.style.height=h*s+'px';drawNow()
}
function drawNow(){
 const c=$('sheet');paint(c,page(),doc.d,clamp(Math.max(c.clientWidth,c.clientHeight)*2,1050,3600));
 const o=selected(),box=$('selectS');box.hidden=!o||o.hidden||o.locked;
 if(!box.hidden){
  box.style.cssText=`width:${o.w*100}%;height:${o.h*100}%;left:${o.x*100}%;top:${o.y*100}%;transform:translate(-50%,-50%) rotate(${o.angle}deg)`;
  box.innerHTML='<b data-h="-1,-1"></b><b data-h="1,-1"></b><b data-h="-1,1"></b><b data-h="1,1"></b>'
 }
 $('gx').hidden=!snap.includes('x');$('gy').hidden=!snap.includes('y')
}
function scale(delta){zoom=delta?clamp(zoom+delta,.5,3):1;$('zoomS').textContent=Math.round(zoom*100)+'%';fit()}
function copySide(){
 const other=doc.pages[1-doc.at];
 if(!other.layers.length)return toast('반대면을 먼저 편집해 주세요.');
 if(layers().length&&!confirm('현재 면을 반대면의 디자인으로 바꿀까요?'))return;
 change(()=>{doc.pages[doc.at]=structuredClone(other);sel=-1})
}
function turn(n){doc.at+=n;sel=-1;persist();refresh()}
function pg(n){change(()=>{if(n===2){doc.pages.splice(doc.at,1);doc.at=Math.max(0,doc.at-1)}
 else{const p=n?structuredClone(page()):template(-1,doc.d);doc.pages.splice(++doc.at,0,p)}sel=-1})}
function chooseSize(){
 if(!doc||allowedChoices(doc.d,'size').length<2)return;
 show(items[doc.d.id].name+' 규격 변경',presetPicker(doc.d,true)+'<p>등록된 규격만 선택할 수 있어요. 변경 후 사진과 문구 위치를 확인해 주세요.</p>')
}
function selectSize(i){
 if(!doc||!hasSize(doc.d.id,i))return;
 dial.close();
 if(i!==doc.d.size){
  const oldQty=units(doc.d);
  opt('size',i);
  if(units(doc.d)!==oldQty)toast('선택한 규격에 맞춰 수량이 '+units(doc.d)+'로 변경됐어요.')
 }
}
function product(id){
 if(!available(id)||doc.sized||fileSession)return;
 if(slot>=0){toast('장바구니 수정 중에는 상품을 바꿀 수 없습니다.');refresh();return}
 const old=doc.d;
 if(doc.name===items[old.id].short+' 디자인')$('docname').value=doc.name=items[id].short+' 디자인';
 change(()=>{
  doc.d=fresh(id);sel=-1;
  doc.pages=doc.pages.map(p=>{
   const k=order.find(t=>JSON.stringify(template(t,old))===JSON.stringify(p));
   return k===undefined?p:template(k,doc.d)
  })
 });toast('새 규격에 맞춰 글자와 사진의 배치를 확인해 주세요.')
}
function originalPhoto(){
 const i=layers().findIndex(o=>o.src===work.filekey);
 if(i!==-1){
  if(layers()[i].hidden||layers()[i].locked)change(()=>Object.assign(layers()[i],{locked:false,hidden:false}));
  pick(i,true);return
 }
 const o=obj('photo',.5,.5,1,1,'#ffffff',{src:work.filekey});
 images.set(work.filekey,imageAsset);fitPhoto(o,false);insert(o)
}
function closePane(){$('desk').removeAttribute('data-open')}
function pop(which){$('desk').dataset.open=which}
function panel(n,showIt=false){
 tab=n;[...document.querySelectorAll('.railS button')].forEach((b,i)=>b.classList.toggle('on',i===tab));
 let content='';
 if(n===0)content=`<button class="plainS" onclick="Studio.apply(-1)">＋ 빈 화면으로 시작</button><div class="cardsS">${order.map(i=>`<button onclick="Studio.apply(${i})"><span><canvas id="tmp${i}"></canvas></span>${templates[i]}</button>`).join('')}</div>`;
 if(n===1)content=`<div class="textS">${['제목 추가','부제목 추가','본문 추가'].map((a,i)=>`<button onclick="Studio.add('text',${i})">${a}</button>`).join('')}</div><p>문구를 선택해 내용을 바꾸세요. 모서리를 끌면 글자 크기가 달라집니다.</p>`;
 if(n===2)content=`<button class="fillS" onclick="document.getElementById('uploadS').click()">＋ 내 사진 올리기</button>
 <input type="file" hidden id="uploadS" accept="image/png,image/jpeg,image/webp" onchange="Studio.upload(this)"><p>JPG · PNG · WebP / 최대 15 MB</p>
 <div class="cardsS">${[0,1,2,3].map(i=>`<button aria-label="${templates[4+i]} 사진 추가" onclick="Studio.add('photo',${i})"><img src="photo${i}.webp" alt=""></button>`).join('')}</div>`;
 if(n===3)content=`<div class="shapesS">${['rect','oval','star','triangle','flower','arch'].map(kind=>`<button aria-label="${names[kind]} 추가" onclick="Studio.add('${kind}')"><canvas id="sh${kind}"></canvas></button>`).join('')}</div>`;
 if(n===4)content=layers().map((o,i)=>`<button class="layerS ${sel===i?'on':''}" onclick="Studio.pick(${i},true)">${icon(o.kind==='text'?'type':o.src?'pic':'geom')}<span>${esc(o.text||names[o.kind])}</span>${o.hidden?'숨김':o.locked?'잠금':''}</button>`).reverse().join('')||'<p>글자나 사진을 먼저 추가해 주세요.</p>';
 $('panelS').innerHTML=`<h3>${tabs[n][1]}${closeButton()}</h3>${content}`;
 if(!n)order.forEach(i=>thumb($('tmp'+i),i,doc.d));
 if(n===3)for(const c of document.querySelectorAll('.shapesS canvas'))paint(c,{bg:'#f5f6f9',layers:[obj(c.id.slice(2),.5,.5,.68,.68,'#5851d9')]},withSize(fresh(37),1),170);
 if(showIt)pop('left')
}
function closeButton(){return `<button class="closeS" onclick="Studio.closePane()" aria-label="패널 닫기">${icon('close')}</button>`}
function apply(k){
 change(()=>{doc.pages[doc.at]=template(k,doc.d);sel=-1});closePane();
 loadPics([page()]).then(()=>{if(doc)drawNow()}).catch(()=>toast('사진을 불러오지 못했습니다.'))
}
function pick(i,reveal){
 sel=i;drawNow();inspect(reveal);if(tab===4)panel(4)
}
function insert(o){
 change(()=>{sel=layers().push(o)-1});pop('right');
 if(o.kind==='text')$('word').select()
}
function add(kind,i){
 const [w,h]=size(doc.d),s=Math.min(w,h)*.39;
 if(kind==='text'){
  const dark=parseInt(page().bg.slice(1,3),16)<100;
  insert(txt(['제목을 입력하세요','부제목을 입력하세요','본문을 입력하세요'][i],.5,.5,.8,[.16,.087,.052][i],dark?'#ffffff':'#16182b',0,i!==2))
 }else if(kind==='photo'){
  const src='photo'+i+'.webp';insert(obj(kind,.5,.5,s/w,s/h,'#ffffff',{src}));fetchPic(src).then(()=>{if(doc)drawNow()}).catch(()=>toast('사진을 다시 선택해 주세요.'))
 }else insert(obj(kind,.5,.5,s/w,s/h,'#7564ff'))
}
async function upload(el,replace=false){
 const target=selected();
 const file=el.files[0],owner=doc;if(!file)return;
 el.value='';
 if(!/^image\/(png|jpeg|webp)$/.test(file.type)||file.size>15*1024**2)return toast('15 MB 이하의 JPG, PNG, WebP 사진을 선택해 주세요.');
 try{
  const im=await decode(file),src=uid();await blobStore(src,file);images.set(src,im);if(doc!==owner)return;
  if(replace){
   if(selected()===target)change(()=>Object.assign(target,{src,crop:1,fx:.5,fy:.5}));
   return
  }
  const [w,h]=size(doc.d),s=(layers().length ? .75 : 1)*Math.min(w/im.width,h/im.height);
  insert(obj('photo',.5,.5,im.width*s/w,im.height*s/h,'#ffffff',{src}))
 }catch{toast('사진을 읽거나 저장할 수 없습니다. 사진 형식과 저장 공간을 확인해 주세요.')}
}
function inspect(reveal=false){
 const o=selected(),kind=o?.kind;
 const slider=(label,key,v,min,max,step=1)=>`<label>${label}<input type="range" aria-label="${label}" min="${min}" max="${max}" step="${step}" value="${v}" oninput="Studio.edit('${key}',+this.value)"></label>`;
 const colors=(label,v,key)=>`<label>${label}<input type="color" aria-label="${label}" value="${v}" oninput="Studio.edit('${key}',this.value)"></label>
 <div class="swatches">${['#ffffff','#151626','#5345df','#f85c60','#ffce58','#218564','#a6d9ff'].map(c=>`<button style="background:${c}" aria-label="색상 ${c}" onclick="Studio.edit('${key}','${c}',true)"></button>`).join('')}</div>`;
 let body='',text=kind==='text';
 if(!o){
  body=colors('배경색',page().bg,'bg')+`<div class="noteS"><strong>편집하는 방법</strong><p>글자나 도형을 눌러 옮기고 모서리를 끌어 크기를 바꿔 보세요.</p><p>배경 사진을 누르면 내 사진으로 교체하거나 잠금을 풀 수 있어요.</p></div>`
 }else{
  if(o.src)body+='<button class="fillS" onclick="document.getElementById(&quot;swapS&quot;).click()">내 사진으로 교체</button><input type="file" hidden id="swapS" accept="image/png,image/jpeg,image/webp" onchange="Studio.upload(this,true)">';
  if(!o.locked&&!o.hidden){
   if(o.src)body+=`<div class="photoTools"><button onclick="Studio.photoTool('fit')">전체 맞춤</button><button onclick="Studio.photoTool('fill')">꽉 채우기</button><button onclick="Studio.photoTool('rotate')">90° 회전</button><button onclick="Studio.photoTool('flip')">좌우 반전</button></div>`;
   if(text)body+=`<textarea id="word" aria-label="글자 내용" rows="3" maxlength="1200" oninput="Studio.edit('text',this.value)">${esc(o.text)}</textarea>
   <select aria-label="글꼴" onchange="Studio.edit('font',this.selectedIndex)">${['고딕','세리프','고정폭','명조'].map((v,i)=>`<option ${o.font===i?'selected':''}>${v}</option>`).join('')}</select>
   <div class="smallS"><button class="${o.bold?'on':''}" onclick="Studio.act('bold')">굵게</button>${['left','center','right'].map((v,i)=>`<button class="${v===o.align?'on':''}" onclick="Studio.edit('align','${v}',true)">${['왼쪽','중앙','오른쪽'][i]}</button>`).join('')}</div>`;
   if(!o.src)body+=colors(text?'글자색':'채우기',o.color,'color');
   else body+=slider('사진 확대','crop',o.crop||1,1,4,.01)+slider('가로 초점','fx',o.fx??.5,0,1,.01)+slider('세로 초점','fy',o.fy??.5,0,1,.01);
   body+=slider(text?'글자 크기':'너비',text?'fontWidth':'w',o.w,.025,1.5,.005)+slider(text?'글 상자 높이':'높이','h',o.h,.015,1.5,.005)+slider('회전','angle',o.angle,-180,180)+slider('불투명도','alpha',o.alpha,0,100);
   body+=`<div class="smallS"><button onclick="Studio.act('back')">뒤로</button><button onclick="Studio.act('front')">앞으로</button><button onclick="Studio.act('center')">가운데로</button></div>
   <div class="smallS"><button onclick="Studio.act('copy')">${icon('copy')}복제</button><button onclick="Studio.act('del')">${icon('bin')}삭제</button></div>`
  }
  body+=`<div class="smallS"><button onclick="Studio.act('locked')">${o.locked?'잠금 해제':'잠금'}</button><button onclick="Studio.act('hidden')">${o.hidden?'다시 표시':'숨기기'}</button></div>`
 }
 $('props').innerHTML=`<h3>${o?names[kind]+' 편집':'페이지 설정'}${closeButton()}</h3>${body}`;
 if(reveal)pop('right')
}
function edit(key,value,redraw){
 const prev=baseline();
 if(key==='fontWidth'){
  const o=selected();o.h=clamp(o.h*value/o.w,.015,1.5);o.w=value;
  $('props').querySelector('[aria-label="글 상자 높이"]').value=o.h
 }else (key==='bg'?page():selected())[key]=value;
 record(prev);drawNow();if(tab===4)panel(4);if(redraw)inspect()
}
function act(k){
 const o=selected();if(!o||o.locked&&!['locked','hidden'].includes(k))return;
 change(()=>{
  const a=layers();
  if(k==='del'){a.splice(sel,1);sel=-1}
  else if(k==='copy'){const v=structuredClone(o);v.x=clamp(v.x+.04,.05,.95);v.y=clamp(v.y+.04,.05,.95);sel=a.push(v)-1}
  else if(k==='center')o.x=o.y=.5;
  else if(k==='front'||k==='back'){a.splice(sel,1);sel=clamp(sel+(k==='front'?1:-1),0,a.length);a.splice(sel,0,o)}
  else o[k]=!o[k]
 })
}
function coords(e){
 const b=$('sheet').getBoundingClientRect();return {x:e.clientX-b.left,y:e.clientY-b.top,w:b.width,h:b.height}
}
function local(x,y,theta){return [x*Math.cos(theta)+y*Math.sin(theta),-x*Math.sin(theta)+y*Math.cos(theta)]}
function down(e){
 if(e.button!==0||drag)return;
 const p=coords(e),handle=e.target.dataset.h;
 if(!handle){
  const i=layers().findLastIndex(o=>{
   const [x,y]=local(p.x-o.x*p.w,p.y-o.y*p.h,o.angle*Math.PI/180);
   return !o.hidden&&!o.locked&&Math.abs(x)<=o.w*p.w/2+2&&Math.abs(y)<=o.h*p.h/2+2
  });
  if(i===-1){
   const bg=layers().findLastIndex(o=>o.src&&o.locked&&!o.hidden&&Math.abs(p.x/p.w-o.x)<o.w/2&&Math.abs(p.y/p.h-o.y)<o.h/2);
   pick(bg,true);return
  }
  pick(i,false)
 }
 e.preventDefault();$('frameS').setPointerCapture(e.pointerId);
 drag={...p,id:e.pointerId,o:structuredClone(selected()),handle,prev:baseline(),moved:false}
}
function moveDrag(e){
 if(!drag||drag.id!==e.pointerId)return;
 const p=coords(e),{o,w,h,handle}=drag,a=selected(),dx=p.x-drag.x,dy=p.y-drag.y;
 if(!drag.moved&&Math.hypot(dx,dy)<3)return;
 drag.moved=true;snap=[];
 if(handle){
  const [sx,sy]=handle.split(',').map(Number),theta=o.angle*Math.PI/180,[u,v]=local(dx,dy,theta);
  a.w=clamp(o.w+u*sx/w,.025,3);a.h=clamp(o.h+v*sy/h,.015,3);
  const [mx,my]=local((a.w-o.w)*w*sx/2,(a.h-o.h)*h*sy/2,-theta);
  a.x=o.x+mx/w;a.y=o.y+my/h
 }else{
  a.x=clamp(o.x+dx/w,0,1);a.y=clamp(o.y+dy/h,0,1);
  if(Math.abs(a.x-.5)*w<5){a.x=.5;snap.push('x')}
  if(Math.abs(a.y-.5)*h<5){a.y=.5;snap.push('y')}
 }
 drawNow()
}
function up(e){
 if(!drag||drag.id!==e.pointerId)return;
 const prev=drag;drag=null;snap=[];record(prev.prev);drawNow();inspect(!prev.moved)
}
function keys(e){
 if(dial.open||drag||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;
 const key=e.key.toLowerCase(),ctrl=e.ctrlKey||e.metaKey,o=selected();
 if(ctrl&&['z','y','s','d'].includes(key)){
  e.preventDefault();if(key==='s'){persist();if(!dirty)toast('내 디자인에 저장했습니다.')}
  else if(key==='d')act('copy');else step(key==='y'||e.shiftKey);return
 }
 if(key==='escape'){closePane();pick(-1);return}
 if(!o||o.locked)return;
 if(['backspace','delete'].includes(key)){e.preventDefault();act('del')}
 if(key.startsWith('arrow')){
  e.preventDefault();const prev=baseline(),s=e.shiftKey?10:1,c=$('sheet');
  o.x=clamp(o.x+s*((key==='arrowright')-(key==='arrowleft'))/c.clientWidth,0,1);
  o.y=clamp(o.y+s*((key==='arrowdown')-(key==='arrowup'))/c.clientHeight,0,1);record(prev);drawNow()
 }
}
function files(){
 const a=list().filter(v=>allowed(v.d));
 show('내 디자인',`<div class="draftTop"><p>이 브라우저에만 저장됩니다. 브라우저 데이터를 지우면 작업도 삭제됩니다.</p><button class="mainbtn" onclick="Studio.blank()">＋ 새 디자인</button></div><div class="draftsS">${a.map((v,i)=>`<div><button onclick="move('studio/${v.key}')"><canvas id="saved${i}"></canvas><strong>${esc(v.name||'이름 없음')}</strong></button><small>${items[v.d.id].short} · ${items[v.d.id].s[v.d.size]} mm · ${v.pages.length}쪽</small><button onclick="Studio.remove('${v.key}')" aria-label="${esc(v.name)} 삭제">${icon('bin')}</button></div>`).join('')}</div>`,true);
 a.forEach((v,i)=>mini($('saved'+i),v.pages[0],v.d))
}
function blank(){sized(doc.d.id,doc.d.size,doc.d)}
function remove(key){
 if(!confirm('내 디자인에서 이 작업을 삭제할까요?'))return;
 if(!save('drafts',list().filter(v=>v.key!==key)))return;
 if(doc.key===key){dirty=false;blank()}else files()
}
function offer(){
 if(!allowed(doc.d))return toast(inactiveText);
 persist();
 if(doc.pages.some(p=>!p.layers.some(o=>!o.hidden&&o.alpha&&(!('text'in o)||o.text.trim()))))return toast('빈 쪽에 내용을 추가하거나 쪽을 삭제해 주세요.');
 const d=doc.d;
 if((items[d.id].rates||items[d.id].sign||d.id===5)&&doc.pages.length!==([36,38].includes(d.id)?2:1))return toast([36,38].includes(d.id)?'양면 상품은 앞뒤 2쪽을 준비하세요.':'단면 상품은 1쪽만 준비하세요.');
 show('인쇄 옵션 확인',`<div class="offerS"><canvas id="proofS"></canvas><b>${items[d.id].name} · ${doc.pages.length}쪽 시안</b><div class="orderStamp">${sizeName(d.id)}<strong>${formatSize(items[d.id].s[d.size])}</strong></div>${options(d,true).replaceAll('updateOpt(','Studio.opt(')}
 <div id="offerFinish">${finishSummary(d)}</div>
 <div class="row">예상 상품 금액<strong id="amountS">${money(price(d))}</strong></div>
 <p>상품 옵션 기준의 예시 견적입니다. 단면은 1쪽, 양면은 2쪽으로 준비하세요. 인쇄 전 재단 여백과 색상 확인이 필요합니다.</p>
 <button class="mainbtn" id="commitS" onclick="Studio.commit()">${slot<0?'장바구니에 담기':'변경 사항 저장'}</button></div>`);
 mini($('proofS'),page(),d)
}
function opt(key,i){
 if(!allowedChoices(doc.d,key).includes(i))return;
 change(()=>{
  if(key==='size'&&i!==doc.d.size){const next=withSize(doc.d,i);resizePages(doc,next);doc.d=next;zoom=1}
  doc.d[key]=i;
 });
 if(dial.open&&$('amountS')){$('offerFinish').innerHTML=finishSummary(doc.d);$('amountS').textContent=money(price(doc.d));mini($('proofS'),page(),doc.d)}
}
async function check(d){
 const v=await blobStore(d.designKey);if(!v)throw Error();await loadPics(v.pages);return v
}
async function commit(){
 if(!allowed(doc.d))return toast(inactiveText);
 if(doc.pages.length!==(twoSides(doc.d)?2:1))return toast(twoSides(doc.d)?'양면은 앞뒤 2쪽을 준비해 주세요.':'단면은 1쪽만 준비해 주세요.');
 const btn=$('commitS');btn.disabled=true;
 const v=structuredClone(doc),d={...v.d,designKey:uid(),lines:[v.name||'이름 없음',v.pages.length+'쪽',v.pages[0].bg,'#000000']};
 try{
  await loadPics(v.pages);await blobStore(d.designKey,v);
  if(btn!==$('commitS')||!dial.open)return;
  const next=cart.slice();
  if(slot<0)next.push(d);else if(next[slot]===original)next[slot]=d;else throw Error();
  if(!save('cart',next))throw Error();
  cart=next;count();basket()
 }catch{btn.disabled=false;btn.textContent='시안과 저장 공간 확인 후 다시 시도'}
}
async function review(d){
 try{
  const v=await check(d);
  show('시안 확인',`<div class="proofList">${v.pages.map((p,i)=>`<canvas id="view${i}"></canvas><p>${i+1} / ${v.pages.length}쪽</p>`).join('')}</div><button class="outline" onclick="dial.close()">돌아가기</button>`);
  v.pages.forEach((p,i)=>paint($('view'+i),p,d,950))
 }catch{toast('시안이나 사진이 이 브라우저에 없습니다.')}
}
function exportMenu(){
 show('시안 다운로드',`<div class="offerS"><b>${items[doc.d.id].s[doc.d.size]} mm · ${doc.pages.length}쪽</b><p>RGB 이미지 시안입니다. 재단 여백과 인쇄용 색상 변환은 포함되지 않습니다.</p><button class="outline" onclick="Studio.output(false)">PNG · 현재 쪽</button><button class="mainbtn" onclick="Studio.output(true)">PDF · 전체 쪽</button></div>`)
}
function makePDF(v){
 const chunks=[],offsets=[0],enc=new TextEncoder();let len=0;
 const push=s=>{let u=typeof s==='string'?enc.encode(s):s;chunks.push(u);len+=u.length};
 const start=i=>{offsets[i]=len;push(i+' 0 obj\n')};
 const [w,h]=size(v.d).map(mm=>(mm*72/25.4).toFixed(3));
 push('%PDF-1.4\n');start(1);push('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
 start(2);push(`<< /Type /Pages /Count ${v.pages.length} /Kids [${v.pages.map((_,i)=>(3*i+3)+' 0 R').join(' ')}] >>\nendobj\n`);
 const c=document.createElement('canvas');
 v.pages.forEach((p,i)=>{
  paint(c,p,v.d,2400);
  const id=3*i+3,bytes=Uint8Array.from(atob(c.toDataURL('image/jpeg',.95).split(',')[1]),x=>x.charCodeAt(0));
  start(id);push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /Im ${id+1} 0 R >> >> /Contents ${id+2} 0 R >>\nendobj\n`);
  start(id+1);push(`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`);push(bytes);push('\nendstream\nendobj\n');
  const cmd=`q ${w} 0 0 ${h} 0 0 cm /Im Do Q\n`;start(id+2);push(`<< /Length ${cmd.length} >>\nstream\n${cmd}endstream\nendobj\n`)
 });
 const marker=len;push(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
 for(const off of offsets.slice(1))push((''+off).padStart(10,'0')+' 00000 n \n');
 push(`trailer\n<< /Root 1 0 R /Size ${offsets.length} >>\nstartxref\n${marker}\n%%EOF\n`);
 return new File(chunks, (v.name||'모아인쇄')+'.pdf',{type:'application/pdf'})
}
async function output(pdf){
 const v=structuredClone(doc);
 try{
  await loadPics(v.pages);
  if(pdf)downloadFile(makePDF(v));else{
   const c=document.createElement('canvas');paint(c,v.pages[v.at],v.d,2600);
   const blob=await new Promise(resolve=>c.toBlob(resolve,'image/png'));
   if(!blob)throw Error();
   downloadFile(new File([blob],(v.name||'모아인쇄')+'_'+(v.at+1)+'.png',{type:'image/png'}))
  }
  dial.close()
 }catch{toast('사진을 확인하고 다시 다운로드해 주세요.')}
}
function previewText(c,d){
 const p=template(d.theme,d);
 p.layers.filter(o=>o.kind==='text').forEach((o,i)=>o.text=d.lines[i]);
 paint(c,p,d,750)
}
return {sized,chooseSize,selectSize,copySide,previewText,makePDF,mini,quick,proof,finishFile,photoTool,originalPhoto,enter,leave,open,thumb,check,review,rename,panel,closePane,apply,pick,act,edit,upload,add,product,scale,pg,turn,step,files,blank,remove,exportMenu,output,offer,opt,commit}
})();
const paused=cart.filter(d=>!allowed(d));
if(paused.length){
 cart=cart.filter(allowed);
 if(save('archivedCart',[...reading('archivedCart'),...paused]))save('cart',cart);
 toast('판매가 중단된 옵션 '+paused.length+'건은 장바구니에서 제외했습니다.')
}
saved=saved.filter(available);
render();

syncOrders();
