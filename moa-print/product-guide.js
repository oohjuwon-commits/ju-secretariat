// Indexes match the existing order catalog. No prices are stored in the copy.
const itemStories=[
 ['여백으로 기억되는 명함','로고는 작게, 이름은 또렷하게 놓아 보세요. 두꺼운 종이는 넓은 여백과 짧은 문구만으로도 질감이 잘 드러납니다.','부드러운 섬유 질감을 살린 한두 가지 색 로고|두께와 무게감을 더한 면적이 넓은 디자인','로고와 연락처를 한눈에|앞면은 로고, 뒤에는 연락처','두꺼운 용지에 작은 글씨도 괜찮나요?','가는 회색 글씨는 종이 질감에 묻힐 수 있어요. 실제 크기로 뽑아 번호와 이메일부터 읽어 보세요.','일반 명함 지갑|카드 홀더용'],
 ['세로로 읽는 짧은 소개','상단에 사진이나 심벌을 놓고 아래로 이름, 직함, 연락처를 이어 보세요. 인물 사진을 자르지 않고 길게 쓰기 좋습니다.','작은 글자가 많은 소개 카드|색과 사진을 강조한 포트폴리오','이름과 번호만 간단하게|사진과 연락처를 앞뒤로 분리','뒤집었을 때 뒷면이 거꾸로 보이지 않으려면요?','종이 양쪽에 위쪽 방향을 표시하고 실제로 넘겨 보세요. 의도한 넘김 방향을 제작 요청에 적어 주세요.','길게 배치한 인물 사진|가로 여백을 더한 연락처'],
 ['마지막 한 칸까지 찍고 싶은 쿠폰','한 번에 받는 도장 수와 교환 혜택을 가까이 적으세요. 도장 칸에는 배경색을 빼야 몇 번 남았는지 금방 보여요.','도장과 손글씨가 많은 실용형|그림과 종이 질감을 살린 감성형','도장 칸과 혜택을 한쪽에|뒷면에 유효기간과 사용 조건','도장 칸은 얼마나 크게 만들까요?','사용할 도장을 종이에 찍어 지름을 재고 그보다 넉넉하게 칸을 만드세요. 잉크가 마른 후 번짐도 확인하세요.','지갑에 넣는 기본형|도장 줄 간격을 넓힌 형태'],
 ['접으면 명함, 펼치면 쿠폰','겉에는 가게 이름과 연락처를 담고 안에는 도장 칸과 혜택을 배치하세요. 가운데 접히는 자리에 글자가 걸리지 않게 해 주세요.','색면과 일러스트를 강조할 때|연락처와 안내 글을 또렷하게','가운데를 접어 완성|접기 좋은 홈을 내는 가공','여기서 선택하는 크기는 접은 크기인가요?','펼친 크기입니다. 가로 180mm를 중앙에서 반으로 접으면 한쪽 폭은 90mm예요.','접었을 때 90×50 mm|접었을 때 90×55 mm'],
 ['동그랗게 남기는 가게 이름','뚜껑 위에는 로고 한 개를, 봉투 위에는 짧은 감사 인사를 넣어 보세요. 글자를 원 안쪽에 모으면 가장자리가 조금 달라져도 안정적으로 보여요.','건조한 상자나 포장지|습기가 닿기 쉬운 컵과 용기','종이 표면을 그대로|빛을 받는 매끈한 표면','테두리 선을 둥글게 넣어도 되나요?','가장자리의 얇은 원은 재단 오차가 잘 보여요. 선을 안쪽으로 옮기거나 배경을 바깥까지 채워 주세요.','작은 봉인용|컵 뚜껑 로고|선물 상자 중앙'],
 ['용기 색을 살리는 로고','투명한 부분을 넓게 남기면 제품의 색이 디자인에 자연스럽게 들어옵니다. 실제로 담을 내용물의 색 위에서 로고가 읽히는지 확인하세요.','용기와 내용물을 선명하게 노출|배경을 조금 부드럽게 가림','배경이 비치는 컬러 표현|로고 아래 흰색을 받쳐 대비 강조','흰 글씨는 파일에 흰색으로 칠하면 되나요?','흰색을 인쇄할 부분과 투명하게 남길 부분을 별도로 표시하고 백색 인쇄 옵션을 함께 선택하세요.','작은 병의 심벌|컵 정면의 브랜드명'],
 ['한 장에 정리하는 제품 정보','가장 큰 줄에는 제품명, 다음 줄에는 맛이나 향처럼 고를 때 필요한 정보를 놓으세요. 라벨이 상자 모서리와 겹치지 않게 붙일 면을 먼저 재세요.','밝은 바탕에 선명한 색|갈색 바탕에 짙은 글씨','정갈한 직선형|모서리를 부드럽게 마감','크라프트지에서 연한 색도 잘 보일까요?','갈색 바탕 때문에 연한 색은 대비가 약해질 수 있습니다. 작은 글자는 진한 색으로 작업하세요.','이름과 맛 표기|성분과 설명을 함께'],
 ['주문대 옆에 세우는 작은 안내','메뉴 사진 한 장과 가격 한 줄만 남겨 보세요. 결제를 기다리는 동안 가까이서 읽을 수 있게 글자 사이를 넉넉히 띄우세요.','반짝임을 줄인 안내문|가볍게 교체하는 메뉴 홍보','기존 거치대 재사용|처음 설치하는 구성','기존 거치대에 끼울 수 있나요?','출력물의 폭과 높이, 상하단 고정 방식을 거치대와 대조해 주세요. 같은 높이여도 고정 방식에 따라 달라집니다.','계산대 옆 안내|진열대 위 행사 홍보'],
 ['좁은 벽을 따라 읽히는 안내','상단에는 행사 이름을, 시선이 머무는 가운데에는 날짜와 장소를 넣으세요. 보행 방향에서 가려지는 부분은 없는지 살펴보세요.','짧은 기간의 실내 안내|두께감을 원하는 전시용','고리 없이 끝단을 정리|금속 고리로 고정','글자를 모두 세로로 써야 할까요?','짧은 단어를 가로로 쓰고 두세 줄로 나누면 지나가면서 읽기 좋아요.','기둥 옆 안내|높은 벽과 출입구'],
 ['넓은 행사장을 잇는 한 줄','행사 이름이 가장 멀리서도 먼저 읽히게 하세요. 후원 로고는 양끝에 묶고 날짜는 큰 숫자로 표시해 보세요.','사진과 색을 넓게 표현|작은 구멍을 통해 바람이 통하는 소재','끝단만 정리|고리와 끈으로 고정','로고가 여러 개면 어떻게 놓을까요?','주최와 후원을 구분하고 로고 높이를 맞추세요. 구멍과 끈이 들어갈 가장자리를 비워 주세요.','폭 5m 무대|폭 6m 행사장'],
 ['한정 행사에 필요한 만큼만','매주 바뀌는 할인이나 하루뿐인 행사는 소량으로 준비하세요. 배포 날짜와 혜택이 끝나는 날짜를 구분해 적어 주세요.','사진 중심의 얇은 전단|글과 표가 많은 도톰한 안내장','혜택 하나를 크게|약도와 유의사항을 뒤쪽에','크기는 어떻게 정하나요?','제품과 함께 넣으면 포장 안쪽 폭을 먼저 재세요. 벽에 붙일 때는 평소 읽는 거리에서 제목을 확인하세요.','포장에 넣는 A6|거리 배포용 A5|안내문용 A4'],
 ['손글씨 한 줄이 남는 엽서','사진은 한쪽에 시원하게 넣고 뒷면에는 이름과 안부를 직접 적어 보세요. 펜이 닿을 곳은 밝게 비워 두세요.','그림과 질감이 어울리는 카드|펜으로 메시지를 쓰기 편한 종이','빈 뒷면에 긴 편지|공통 인사말을 미리 인쇄','직접 쓰는 공간은 얼마나 둘까요?','평소 글씨로 두세 줄 적어 본 뒤 폭과 높이를 재세요. 서명할 자리도 한 줄 남겨 주세요.','작은 선물에 동봉|사진과 긴 메시지'],
 ['날짜와 장소가 한눈에 보이게','두 분의 이름과 예식 일시를 먼저 보여 주세요. 대중교통과 주차 안내를 따로 묶으면 처음 찾는 분도 편하게 읽을 수 있습니다.','활자와 여백을 살린 초대장|사진과 부드러운 질감이 어울리는 종이','한 면에 간결한 초대 문구|약도를 뒷면에 따로','봉투는 어떻게 고를까요?','초대장 크기와 봉투의 안쪽 폭을 비교하세요. 함께 넣는 안내장과 장식의 두께까지 고려해 주세요.','간결한 초대장|약도와 교통편 추가'],
 ['펼치는 순간 만나는 두 사람의 이야기','표지에는 두 사람의 사진을, 안쪽에는 예식 안내와 약도를 놓아 보세요. 인물 얼굴은 접는 선을 피해 배치하세요.','질감을 살린 차분한 청첩장|작은 글씨와 약도를 또렷하게','반으로 접어 완성|직접 접도록 가운데 홈 가공','겉면은 어느 쪽이 앞표지인가요?','왼쪽으로 펼치는 카드라면 겉면 오른쪽에 앞표지를 둡니다. 종이 모형으로 열리는 방향을 확인하세요.','접으면 120×170 mm|접으면 130×185 mm'],
 ['손님이 고르기 편한 메뉴판','인기 메뉴를 위쪽에 모으고 가격의 끝자리를 세로로 맞춰 보세요. 사진은 대표 메뉴에 집중하고 추가 요금은 바로 옆에 적으세요.','손에 들고 보는 도톰한 메뉴판|사진과 색감을 살린 메뉴','실내 조명 반사를 줄임|사진의 색과 윤기를 강조','매장 조명이 강한데 어떤 코팅이 좋을까요?','천장 조명 아래에서는 무광을 먼저 고려하세요. 실제 테이블에 앉은 시선에서 글자가 읽히는지도 확인하세요.','작은 테이블의 단품 메뉴|여러 세트와 가격표'],
 ['한 장씩 넘기는 행사 순서표','첫 장에는 전체 일정, 다음 장부터는 시간대별 세부 내용을 담으세요. 서로 연결되는 사진과 제목은 책을 펼친 모습으로 확인하세요.','읽고 메모하는 교육 자료|사진이 많은 행사 프로그램','짧은 소개와 일정|세션별 설명과 연사 소개','페이지를 짝지어 파일로 만들어야 하나요?','읽는 순서대로 한 쪽씩 정리하고 표지와 내지의 쪽수를 구분해 주세요. 임의로 인쇄 순서로 섞지 마세요.','휴대용 A5|수업 자료용 A4'],
 ['한 번 펼쳐 보는 서비스 안내','표지에는 가장 중요한 혜택을, 안에는 비교표나 지도를 크게 넣으세요. 뒷면에는 상담 연락처를 남겨 보세요.','설명이 많은 안내서|사진과 색면을 살린 두꺼운 용지','가로로 접는 선을 기준으로 위아래 배치|세로로 접는 선을 기준으로 좌우 배치','사진을 접는 선에 걸쳐도 되나요?','배경은 이어도 되지만 인물 얼굴과 작은 글씨는 접는 선에서 떨어뜨려 주세요.','작은 제품 안내|넓은 지도와 비교표'],
 ['벽에 걸어 멀리서 보는 일정','요일과 날짜에 가장 큰 글씨를 쓰고 주요 일정은 색으로 나누세요. 벽에 걸었을 때 가려지는 상단 여백도 확인해 주세요.','일러스트와 큰 사진에 적합|일정 메모를 남기기 좋은 종이','밝은 벽과 자연스럽게|테두리에 또렷한 대비','시안을 검토할 때 무엇부터 보나요?','해당 연도 첫날의 요일과 월별 마지막 날짜를 확인하고, 각 달의 시작 요일이 이어지는지 대조하세요.','책상 옆 벽면|공용 공간의 큰 날짜'],
 ['매일 펼쳐 쓰는 기록장','표지 한쪽에는 로고를 작게 놓고 나머지는 여백으로 두세요. 페이지를 넘겨도 중요한 문구가 제본 안쪽에 묻히지 않게 해 주세요.','차분하고 반사가 적은 표지|색감을 또렷하게 보여 주는 표지','회의와 일지 기록|스케치와 자유 메모','어떤 크기가 휴대하기 좋을까요?','작은 가방에 넣고 다니면 A6, 책상에서 길게 기록한다면 A5를 먼저 고려하세요.','주머니에 넣는 수첩|회의용 노트'],
 ['함께 입을 때 눈에 띄는 로고','가슴에는 작은 심벌을, 등에는 멀리서도 읽히는 팀 이름을 넣어 보세요. 인쇄할 옷 색에 맞춰 글자 대비를 확인하세요.','밝은 바탕에 컬러 로고|어두운 바탕에 밝은 심벌','앞쪽의 작은 로고|뒷모습이 보이는 행사 문구','표시된 크기는 옷 사이즈인가요?','로고를 인쇄할 영역입니다. 옷의 실제 사이즈와 사이즈별 수량은 제작 전에 별도로 정해야 해요.','작은 가슴 로고|큰 등판 그래픽'],
 ['끈 끝에 매다는 짧은 인사','상단에는 끈을 달 공간을 남기고 중앙에 로고나 이름을 넣어 보세요. 선물을 묶은 뒤 글자가 정면에 오도록 방향을 맞추세요.','자연스러운 갈색 바탕|선명한 로고용 흰색 바탕','직접 붙이거나 동봉|끈과 리본으로 매달기','타공 부분에 글자가 닿지 않으려면요?','실제 구멍 위치와 지름을 확인하고 리본 매듭이 덮는 영역까지 비워 주세요.','작은 병목 장식|포장 리본에 다는 카드'],
 ['사진 한 장을 손안에','중요한 얼굴과 피사체는 한가운데로 옮기세요. 세로 사진을 선택한 뒤 위아래 여백을 조절하면 가장자리가 잘려도 구도가 유지돼요.','채도가 높은 컬러 사진|두께감 있는 소장용 카드','풍경의 색을 강조|조명 반사를 줄인 인물 사진','휴대폰 사진도 인쇄할 수 있나요?','메신저에서 받은 축소본은 원본과 비교해 보세요. 얼굴과 글자 부분을 확대했을 때 깨지지 않는 원본을 권합니다.','작은 카드 홀더용|여백을 더한 소장용'],
 ['컵을 감싸는 매장 로고','컵을 잡았을 때 손에 가리지 않는 위치를 찾으세요. 로고를 정면에 두고 뒤쪽 접착면에는 중요한 정보를 넣지 마세요.','밝은 바탕에 브랜드 컬러|갈색 바탕에 짙은 로고','한 가지 잉크 색으로 간결하게|그림과 여러 색을 함께','컵 용량만 보고 선택해도 될까요?','같은 용량이라도 컵의 경사와 둘레가 달라요. 사용할 컵과 홀더의 곡선 칼선을 함께 대조해 주세요.','작은 펼침 폭|넓은 펼침 폭']
];
itemStories.forEach(([title,lead,materials,finish,question,answer,sizes],i)=>{
 const id=i+13;
 Object.assign(guides[id],{title,lead,question,answer,sizes:sizes.split('|'),materials:materials.split('|'),finish:finish.split('|')})
});

[
 ['이름은 앞면에, 연락처는 뒷면에','처음 만난 사람이 기억할 이름과 로고에 한 면을 내어 주세요. 뒷면에는 자주 쓰는 연락처와 길찾기 QR을 모으면 필요한 정보를 찾기 쉬워요.','사업자 명함|예약 안내|브랜드 소개','전화번호와 주소를 한 줄에 넉넉하게|카드 지갑에 넣기 좋은 짧은 가로폭','광택이 적은 흰 종이로, 작은 글자와 컬러 로고를 함께 담기 좋아요.','앞뒤 모두 컬러로 인쇄합니다. 코팅을 더하지 않아 종이 표면이 그대로 느껴져요.','앞면과 뒷면을 따로 올리나요?','한 파일만 첨부할 수 있어요. 같은 방향과 크기로 맞춘 뒤 앞면을 1쪽, 뒷면을 2쪽에 넣어 PDF로 저장하세요.',[13,14,15,39]],
 ['봉투를 닫는 마지막 한 장','종이봉투가 접히는 선에 스티커 중앙을 맞춰 보세요. 상호는 접는 선 아래, 짧은 인사는 위에 두면 포장한 뒤에도 글자가 또렷해요.','배달 포장|베이커리|테이크아웃','작은 봉투에 상호 한 줄|정사각 로고와 심벌|큼직한 일러스트|가로형 로고와 짧은 인사|긴 상호와 매장 연락처','접착력이 강한 종이 라벨입니다. 떼어낼 때 표면에 자국이 남을 수 있어요.','한쪽 면에 컬러로 인쇄한 뒤 유광으로 코팅합니다. 정사각형 또는 직사각형으로 재단해요.','차가운 음료 컵에도 붙여도 될까요?','물기가 생기는 곳에서는 종이 라벨이 들뜰 수 있어요. 마른 포장에 붙이고 냉장 용기는 실제 표면에 먼저 시험해 보세요.',[17,18,19,35]],
 ['한쪽엔 행사를, 다른 쪽엔 지도를','앞면에는 대표 사진과 혜택을 시원하게 담고, 뒷면에는 찾아오는 길과 사용 조건을 정리하세요. 행사 날짜와 장소는 양면에 모두 넣어 두면 좋아요.','매장 개업|할인 행사|메뉴 소개','메뉴와 약도를 담는 기본형|손에 건네는 작은 안내장|넓은 가로형 행사 안내','얇고 표면이 매끈한 종이라 사진 위주의 전단을 여러 장 나눠 주기 좋아요.','여러 주문을 한 판에서 함께 인쇄합니다. 주문 시점에 따라 색상과 실제 수량에 차이가 날 수 있어요.','A5를 선택하면 수량이 달라지는 이유는요?','규격마다 한 번에 제작하는 수량이 달라요. A5는 4,000매와 8,000매, A4와 A3는 2,000매와 4,000매 중 선택할 수 있습니다.',[23,5,6,4]],
 ['서류를 열기 전 만나는 로고','왼쪽 위에는 보내는 사람의 이름과 로고를 놓고, 가운데는 받는 분의 주소를 위해 남겨 두세요. 봉투에 넣을 서류의 두께도 함께 고려해 주세요.','계약 서류|안내장|기업 우편','A4 서류를 펼쳐서|A5 안내장이나 반 접은 A4|3단으로 접은 A4 편지','백색 바탕에 글자와 로고가 잘 보이는 모조지입니다. 손으로 주소를 적기에도 좋아요.','겉면을 컬러로 인쇄하고 일반 접착으로 조립합니다. 덮개 양면테이프는 선택 사항이에요.','완성 크기로만 디자인하면 될까요?','편집 화면은 완성된 봉투 기준입니다. 인쇄용 원고는 펼친 칼선에 맞춰야 합니다. 덮개 방향과 접착 위치를 확인한 뒤 로고를 배치하세요.',[36,38,24,37]]
].forEach(([title,lead,examples,sizes,m,f,question,answer,related],i)=>Object.assign(guides[i+36],{title,lead,examples:examples.split('|'),sizes:sizes.split('|'),materials:[m],finish:[f],question,answer,related}));
const companions=[[14,36,24,33],[13,0,36,34],[16,0,37,35],[15,6,36,17],[18,19,37,35],[1,17,19,35],[37,17,33,9],[27,3,5,15],[22,4,3,5],[4,21,3,38],[38,5,6,24],[25,33,39,17],[26,39,24,17],[25,39,24,33],[20,15,35,3],[7,29,6,39],[28,7,6,5],[12,31,10,36],[30,12,10,8],[8,11,10,17],[24,9,17,19],[24,11,1,33],[37,18,15,20]];
companions.forEach((related,i)=>guides[13+i].related=related);
function detailGallery(d){
 const p=items[d.id];
 if(p.id===40)return `<div class="photo guideGallery">
  <button class="expand" aria-label="선택한 배너 구조도 확대" onclick="show('PET 배너 구성',document.getElementById('mainPhoto').outerHTML.replace('mainPhoto','largePhoto'))"><img id="mainPhoto" src="${linePic(d)}" alt="배너 구조도"><span>확대</span></button>
  <div id="modelCaption" aria-live="polite"></div>
 </div>`;
 return `<div class="photo guideGallery">
   <button class="expand" aria-label="상품 사진 확대" onclick="show('${p.name}',document.getElementById('mainPhoto').outerHTML.replace('mainPhoto','largePhoto'))"><img id="mainPhoto" src="${pic(d.id)}" alt="${p.name} 상품 예시"><span>확대</span></button>
   <div class="thumbs"><button class="thumb" onclick="gallery(0)" aria-pressed="true"><img src="${pic(p.id)}" alt="">상품 예시</button>
   <button class="thumb" onclick="gallery(1)" aria-pressed="false"><img src="${pic(p.id,true)}" alt="">${p.id>=13&&p.id<36?'디자인 예시':'활용 예시'}</button>
   <button class="textbtn" onclick="jump('sizes')">규격 비교 ${icon('next')}</button></div>
  </div>`
}
function bannerCompare(){
 const models=['PET 출력물','뉴그레이','심플배너 14L'];
 const features=['거치대 미포함','실내 · 원형 연결부와 뒷다리','실외 · 단면 물통형 받침'];
 return `<div class="modelGuide"><h3>구성별 모양과 포함 품목</h3><p>출력물과 두 종류의 거치대를 비교해 보세요. 큐방이나 로프로 고정할 때는 위에서 거치대 없는 부착 구성을 고르세요.</p><div>${models.map((model,i)=>`<button onclick="updateOpt('finish',${i});jump('productTop')"><img loading="lazy" src="${bannerPic(i)}" alt="${model} 구조도"><b>${model}</b><span>${features[i]}</span><strong>${money(price({...startingSpec(40),finish:i}))} 선택</strong></button>`).join('')}</div></div>`
}
function detailSections(d){
 const p=items[d.id],g=guides[d.id];
 const links=[['intro','상품 소개'],['sizes','규격 비교'],['paper','소재·마감'],['prices','수량별 가격'],['ready','파일 준비'],['process','제작·배송'],['qa','자주 묻는 질문']];
 if(mountIds.includes(p.id))links.splice(1,0,['mountGuide',mountLabel(p.id)]);
 return `<div class="jumpbar guideNav"><div>${links.map(([id,label])=>`<button onclick="jump('${id}')">${label}</button>`).join('')}</div><button class="mainbtn" onclick="jump('productTop')">옵션 선택</button></div>
 <div class="info guideInfo">
 <section id="intro"><div class="story"><div><small>${p.name}</small><h2>${g.title}</h2><p>${g.lead}</p><div class="keywords">${g.examples.map(v=>`<span>${v}</span>`).join('')}</div></div><img id="structurePic" src="${p.id===40?linePic(d):pic(d.id,d.id<13||d.id>=36)}" alt="${p.name} 제작 예시" loading="lazy"></div>${p.id===40?bannerCompare():`<p class="credit">연출한 예시 이미지입니다. 실제 색상과 마감은 다를 수 있어요.</p>`}</section>
 ${mountIds.includes(p.id)?'<section id="mountGuide" aria-label="설치 및 부착 안내"></section>':''}
 <section id="sizes"><h2>${sizeName(p.id)} ${allowedChoices(d,'size').length===1?'안내':'비교'}</h2><p>${p.sign?'제작 규격은 한 가지입니다. 간편 편집도 이 크기로 열립니다.':p.id===5?'A3 세로형 한 가지 규격입니다. 간편 편집도 같은 크기로 열립니다.':'가로 × 세로 비율을 비교해 보세요. 크기를 선택하면 견적과 간편 편집에 반영됩니다.'}</p><div class="comparison" id="sizeChoices"></div></section>
 <section id="paper"><h2>소재와 마감</h2><p>${p.sign?'소재와 구성별 포함 품목을 확인하세요. 시공은 포함되지 않습니다.':p.rates?'선택한 마감과 포장을 확인하세요. 위 주문 영역에서 변경할 수 있어요.':p.id===5?'스노우지 200g에 단면 컬러로 인쇄하며 코팅은 하지 않습니다.':'소재와 제작 옵션을 골라 아래 가격표에서 금액을 비교해 보세요.'}</p><div class="compareText"><div><h3>소재</h3><div id="matChoices"></div></div><div><h3>${p.rates?'선택한 구성':'제작 옵션'}</h3><div id="finishChoices"></div></div></div></section>
 <section id="prices"><h2>${quoteOnly(d.id)?'수량별 참고 예산 · 별도 견적 필요':'수량별 예상 가격'}</h2><p id="specLine"></p><div class="tableWrap"><table><thead><tr><th>수량</th><th>단가(약)</th><th>제작비</th><th>선택</th></tr></thead><tbody id="qtyChoices"></tbody></table></div><div class="subTotal" id="subTotal" aria-live="polite"></div></section>
 <section id="ready"><h2>인쇄 파일 준비하기</h2><p>${g.file}</p><div id="fileBox"></div></section>
 <section id="process"><h2>제작과 배송</h2><div class="guideSteps"><div><b>01　파일 확인</b><p>주문 규격과 원고 방향을 맞춰 주세요. 연락처와 오탈자도 확인해 주세요.</p></div><div><b>02　${p.days?'예상 '+eta(p):'제작 일정 확인'}</b><p>${p.days?'시안 확정 후 기준입니다. 주말과 공휴일, 배송 기간은 별도예요.':'수량과 제작 옵션에 따라 일정이 달라집니다. 행사 날짜가 정해졌다면 먼저 일정을 문의해 주세요.'}</p></div><div><b id="guideShipping"></b><p>${p.sign?'포장 크기와 거치대 구성에 따라 운임이 달라집니다. 발주 전에 별도로 확인합니다.':p.rates?'선택한 규격과 수량을 기준으로 상품별 배송비를 계산합니다.':'일반 상품의 제작비 합계가 5만 원 이상이면 일반 상품 배송비가 무료입니다.'}</p></div></div><p class="guideNotice">통합 v2 데모의 예시 견적입니다. 실제 결제·발주·제작·배송은 진행되지 않아요.</p>
 <p>주문제작은 인쇄 시작 후 단순 변심에 따른 취소가 제한될 수 있습니다. 오인쇄 등 계약 내용과 다른 경우는 제외됩니다. <button class="legalLink" type="button" onclick="readPolicy('returns')">취소·교환·환불 기준 보기</button></p></section>
 <section id="qa"><h2>자주 묻는 질문</h2><details open><summary>${g.question}</summary><p>${g.answer}</p></details>
 <details><summary>목록에 없는 크기도 편집할 수 있나요?</summary><p>표시된 ${allowedChoices(d,'size').length}가지 규격만 선택할 수 있습니다. 크기를 변경한 뒤에는 수량과 원고 배치를 다시 확인해 주세요.</p></details>
 <details><summary>인쇄용 파일이 없어도 되나요?</summary><p>규격을 고르고 간편 편집에서 글자와 이미지를 넣어 시안을 만들 수 있어요. 복잡한 칼선이나 제본이 필요하면 제작 전에 작업 지침을 확인하세요.</p></details>
 <button class="textbtn" style="margin-top:18px" onclick="guide()">전체 제작 가이드 보기</button></section>
 </div><section><div class="head"><h2>함께 준비하기 좋은 상품</h2></div>${cards(g.related)}</section>`
}


function printSketch(d){
 const p=items[d.id],s=p.s[d.size],[w,h]=s.split('×').map(Number),ratio=Math.min(240/w,146/h);
 const a=w*ratio,b=h*ratio,x=(330-a)/2,y=115-b/2,bleed=(p.rates||p.sign&&p.id!==41)&&p.id!==39?(p.id===37?2:1)*ratio:0;
 const fold=[16,26,29].includes(p.id),horizontal=p.id===29&&d.finish===0;
 return `<svg class="printSketch" viewBox="0 0 330 215" role="img" aria-label="${sizeName(p.id)} 가로 ${w} mm, 세로 ${h} mm">
 ${bleed?`<rect x="${x-bleed}" y="${y-bleed}" width="${a+2*bleed}" height="${b+2*bleed}" fill="#ffc4c7"/>`:''}
 <rect x="${x}" y="${y}" width="${a}" height="${b}" rx="${p.id===17?a/2:d.corner||p.id===19&&d.finish?6:0}" fill="white" stroke="#d91c2e" stroke-width="1.5"/>
 ${(p.id===41&&[1,2].includes(d.finish)||p.id===43&&d.finish===1)?[x+6,x+a-6].flatMap(cx=>[y+6,y+b-6].map(cy=>`<circle cx="${cx}" cy="${cy}" r="3" fill="#e7ebef" stroke="#535d68" stroke-width="1.4"/>`)).join(''):''}
 ${p.id===41&&d.finish===3?[x,x+a].map(cx=>`<path d="M${cx} ${y-3}v${b+6}" stroke="#a77748" stroke-width="5"/>`).join(''):''}
 ${fold?`<path d="${horizontal?`M${x} 115h${a}`:`M165 ${y}v${b}`}" stroke="#848896" stroke-dasharray="4 4"/>`:''}
 <path d="M${x} ${y-13}h${a}m0 -4v8M${x} ${y-17}v8M${x+a+13} ${y}v${b}m-4 0h8M${x+a+9} ${y}h8" stroke="#777f8c"/>
 <g text-anchor="middle" font-size="13" fill="#393f4c"><text x="165" y="${y-21}">${w} mm</text><text transform="translate(${x+a+28},115) rotate(90)">${h} mm</text></g></svg>`
}
function syncGuide(d){
 const p=items[d.id],g=guides[d.id],s=p.s[d.size],cost=price(d),ship=delivery([d]);
 const dim=p.s.map(v=>v.split('×').map(Number)),max=Math.max(...dim.filter((_,i)=>hasSize(p.id,i)).flat());
 const attrs=(key,i)=>p.rates?`data-opt="${key}${i}" aria-pressed="${d[key]===i}" onclick="${key==='size'?'selectFastSize':'selectFast'}(${i})"`:optionAttrs(key,i);
 if(mountIds.includes(d.id))$('mountGuide').innerHTML=mountPanel(d.id,d.finish);
 $('sizeChoices').innerHTML=dim.map(([w,h],i)=>!hasSize(p.id,i)?"":`<button class="measure" ${attrs('size',i)} ${allowedChoices(d,'size').length===1?'disabled':''}><div><span style="width:${w/max*98}px;height:${h/max*98}px;${p.id===17?'border-radius:50%':''}"></span></div><b>${presetName(p,i)} ${p.s[i]} mm</b><small>${g.sizes[i]}</small></button>`).join('');
 for(const [id,key,list,copy] of [['matChoices','material',p.m,g.materials],['finishChoices','finish',p.f,g.finish]]){
  $(id).innerHTML=p.rates&&key==='finish'?finishSummary(d):p.rates||allowedChoices(d,key).length===1?`<div class="fixedSpec"><b>${list[d[key]]}</b><p>${copy[d[key]]}</p></div>`:choiceRows(key,list,copy)
 }
 $('specLine').textContent=`${formatSize(s)} · ${p.m[d.material]} · ${p.f[d.finish]}${extraFinish(d)}`;
 $('qtyChoices').innerHTML=allowedChoices(d,'q').map(i=>{
  const n=sizesOf(p,d.size)[i];
  const temp={...d,q:i,fixed:undefined},value=price(temp);
  return `<tr class="${d.q===i?'sel':''}"><td>${units(temp)}</td><td>${money(Math.round(value/n))}</td><td><b>${money(value)}</b></td><td>${allowedChoices(d,'q').length===1?'기본 수량':`<button class="textbtn" aria-label="${units(temp)} 선택" ${attrs('q',i)}>${i===d.q?'선택됨':'선택'}</button>`}</td></tr>`
 }).join('');
 $('subTotal').innerHTML=`<span>${units(d)} · ${p.sign?'배송비 별도':'배송비 '+money(ship)+' 포함'} <b>${money(cost+ship)}</b></span><button class="outline" onclick="quote([cur])">견적서 보기</button>`;
 $('guideShipping').textContent=p.sign?'03　배송비 별도 확인':'03　예상 배송비 '+money(ship);
 $('fileBox').innerHTML=`<div class="guideFile"><div>${printSketch(d)}<small>${p.id===39?'완성 크기 기준':p.id===41?'작업 크기와 완성 크기가 같습니다. 마감 위치는 예시이며 원고에 표시하지 마세요.':p.id===43&&d.finish?'타공 위치는 예시입니다. 네 모서리에 글자와 로고를 놓지 마세요.':p.rates||p.sign?'빨간 선은 재단선, 바깥쪽은 작업 여백입니다.':'규격 비율 예시 · 실제 칼선과 다를 수 있어요.'}</small></div>
 <div><h3>${p.id===39?'완성 크기':sizeName(d.id)} ${s} mm</h3>
 <p>${p.rates||p.sign?`<b>${p.id===39?'펼친 규격':'작업 크기'} ${workSize(d)} mm</b>`:'재단 여백과 인쇄 가능 범위는 제작 전 확인해 주세요.'}</p>
 <p><b>${p.f[d.finish]}</b> · ${[36,38].includes(p.id)||p.f[d.finish]==='양면'?'앞면이 1쪽, 뒷면이 2쪽인 PDF로 준비하세요.':'시안 한 종류를 한 쪽으로 준비하세요.'}</p>
 <p>${[36,38].includes(p.id)||p.f[d.finish]==='양면'?'앞뒤를 한 파일에 담아 주세요.':'JPG, PNG, PDF 중 한 파일을 올려 주세요.'} 최대 20MB까지 가능해요. 사진은 간편 편집할 수 있고 PDF는 원본으로 첨부됩니다.</p>
 <div><button class="outline" onclick="editor('file')">${d.filekey?'파일 확인':'파일 선택'}</button>${drawingAllowed(d)?`<button class="mainbtn" onclick="editOrderSize(${d.size})">이 규격으로 편집</button>`:''}</div></div></div>`
}


function priceCheckText(id){
 if(items[id].sign)return '표시 금액은 선택한 구성의 예상 제작비입니다. 실제 제작 전 원고와 포장·배송비를 확인합니다.';
 const notes={
  1:'모양과 칼선의 복잡도, 최소 제작 수량에 따라 금액이 달라집니다.',
  7:'표지 용지와 내지 쪽수, 인쇄 색상에 따라 견적이 달라집니다.',
  8:'크기와 인쇄 수량을 확인한 후 개별 견적으로 안내합니다. 소량은 제작이 어려울 수 있습니다.',
  10:'한 개부터 제작할 수 있는지 인쇄 범위와 수량을 확인한 후 별도로 견적을 안내합니다.',
  11:'40×40 mm는 고리 부착 공간을 포함해 제작할 수 있는지 확인이 필요합니다.',
  9:'표시된 규격은 앞면 기준입니다. 옆면 폭과 손잡이 종류를 함께 알려 주세요.',
  12:'내지와 받침대의 실제 규격, 장수를 먼저 확인합니다.',
  16:'접는 선만 넣는 오시와 실제로 접어 드리는 접지는 제작비가 달라요.',
  18:'투명 필름 종류와 백색 인쇄 여부, 최소 제작 수량을 확인합니다.',
  30:'표시된 크기와 가장 가까운 제작 규격과 장수를 먼저 안내합니다.',
  35:'사용할 컵의 윗지름과 아랫지름, 홀더 높이를 알려 주세요. 제작 가능 여부부터 확인합니다.'
 };
 if(quoteOnly(id))return notes[id];
 return (notes[id]||'소재와 수량, 마감에 따라 제작 가능 여부와 비용을 확인합니다.')+' 표시 금액은 예상 견적입니다.'
}
function checkSpecQuote(){
 const p=items[cur.id];
 requestForm([p.name,p.s[cur.size]+' mm',units(cur),p.m[cur.material],p.f[cur.finish]+extraFinish(cur),'제작 가능 여부와 최종 금액을 확인해 주세요.'].join(' · '),true)
}

const signGuides=[
 ['거치대가 있으세요?','기존 거치대가 있다면 출력물만 교체하세요. 실내 통로에는 뉴그레이 거치대, 매장 밖에는 심플배너 14L 단면용 물통 거치대를 선택할 수 있습니다.','입구 안내|행사 홍보|메뉴 소개','세로형 · 네 모서리 금속링 4개','탄력 있는 PET에 단면 무광 핫코팅을 합니다.',['기존 거치대용 출력물 1장','출력물 1장과 뉴그레이 거치대 1개','출력물 1장과 심플배너 14L 단면용 거치대 1개'],'모서리에는 금속링이 들어갑니다. 중요한 문구는 링 가장자리에서 5 mm 이상 띄우고, 원고에 타공 표시를 넣지 마세요.','기존 거치대와 맞을까요?','출력물 크기와 네 모서리 고리의 위치를 먼저 확인해 주세요. 실외 세트도 강풍에는 실내로 옮겨 주세요.'],
 ['길 건너에서도 읽히는 한 줄','개업일이나 행사 이름처럼 꼭 보여야 하는 말 한 가지를 크게 넣어 보세요. 폭 5m를 펼칠 공간이 있는지 먼저 확인하세요.','개업 행사|이전 안내|축제','가로형 · 5m × 90cm','150데니어 현수막 원단에 수성 4색으로 인쇄합니다.',['기본 출력은 부속품이 없습니다.'],'가로로 긴 원고 한 쪽을 준비하세요. 중요한 내용은 재단선에서 40mm 이상 띄우세요. 링 위치는 표시하지 마세요. 각목 마감은 양 끝 100mm를 비워 주세요.','끈이나 고리가 포함되나요?','출력만 선택하면 고리와 끈이 없습니다. 금속링은 네 모서리를 보강한 뒤 달고, 로프 구성에는 3m 끈이 4개 들어갑니다. 현장 설치는 별도입니다.'],
 ['유리창을 메뉴판으로','창에 붙여 영업시간과 메뉴를 알려 보세요. 뒷면이 흰색이라 반대편에서 안쪽이 비치지 않습니다.','유리창 안내|영업시간|매장 로고','가로형 · 평평한 부착면용','무광 PVC 점착 시트에 무광 핫코팅을 하고 사각 재단합니다.',['무광 핫코팅 후 사각형으로 재단합니다.'],'사각형 한 장으로 제작합니다. 테두리까지 이미지가 꽉 차도록 배경을 작업 크기까지 늘려 주세요.','글자만 따로 잘라 주나요?','글자 모양 커팅과 부착 시공은 포함되지 않습니다. 부착면에 남은 먼지와 물기를 먼저 제거하세요.'],
 ['출입구에 두는 검정 아크릴 안내판','흰 글씨와 로고로 층별 안내나 영업시간을 또렷하게 보여 주세요. 설치할 자리에 A2 크기가 들어가는지 확인하세요.','층별 안내|브랜드 사인|이용 안내','A2 세로형 · 두께 5mm','검정 아크릴 앞면에 흰색과 컬러를 인쇄합니다.',['앞면에 흰색과 컬러를 인쇄합니다. 타공과 다보는 제외됩니다.'],'흰 잉크로 인쇄할 곳과 검정 바탕을 남길 곳을 구분해 주세요. 백색 인쇄용 파일은 제작 전에 별도로 확인합니다.','고정 나사가 포함되나요?','다보 구성을 선택하면 네 모서리를 뚫고 벽과 간격을 두는 은색 다보 4개를 드립니다. 벽면에 맞는 고정 방법은 시공 전에 확인하세요. 현장 설치는 포함되지 않습니다.'],
 ['카운터에서 고르는 오늘의 메뉴','대표 메뉴 사진을 크게, 가격은 줄을 맞춰 넣어 보세요. 실내 카운터에서 가볍게 옮겨 쓰기 좋은 세로형 메뉴판입니다.','카페 메뉴|가격표|실내 POP','B3 세로형 · 두께 5mm','백색 폼보드 앞면에 유포지 130㎛를 합지하고 단면 무광 콜드코팅합니다.',['후면이 흰색인 유포 스티커 130㎛를 앞면에 붙입니다.'],'가로 364 mm, 세로 515 mm 기준입니다. 메뉴 이름과 가격이 재단선에 닿지 않게 안쪽으로 배치하세요.','받침대가 함께 오나요?','받침대는 포함되지 않습니다. 폼테이프를 추가하면 보드와 따로 보내 드립니다. 부착면에서 먼저 시험해 주세요.']
];
signGuides.forEach(([title,lead,tags,size,stock,finish,file,question,answer],i)=>{
 Object.assign(guides[40+i],{title,lead,examples:tags.split('|'),sizes:[size],materials:[stock],finish,file,question,answer,related:[5,40,41,42,43,44]})
});
for(const id of liveIds){
 items[id].g=productSection(id);
 const g=guides[id];
 g.related=[...new Set([...g.related,...collections[items[id].g][1],36,37,38,39])].filter(i=>available(i)&&i!==id).slice(0,4)
}
Object.assign(guides[23],{question:'크기별로 몇 장을 주문할 수 있나요?',answer:'A5는 20매, A4는 10매, 20매, 100매를 선택할 수 있어요. A4 스노우지 150g 100매는 컬러 전단지와 같은 가격입니다.'});
Object.assign(guides[15],{question:'도장을 바로 찍어도 될까요?',answer:'랑데뷰 240g 용지에 코팅 없이 제작합니다. 사용하는 잉크의 번짐과 건조 시간을 먼저 시험해 주세요.'});
Object.assign(guides[25],{question:'봉투도 들어 있나요?',answer:'랑데뷰 240g 한 장에 인쇄하며 봉투는 포함되지 않습니다.'});

// Keep the short descriptions identical in the order panel and detail guide.
const finishHelp={
 36:['종이 표면을 그대로 살려요.','빛 반사를 줄이는 무광 필름으로 마감해요.'],
 37:['색이 선명하게 보이는 유광 마감이에요. 방수용은 아니에요.','필름 없이 종이 표면을 살려요. 필기 전 잉크를 시험하세요.'],
 38:['묶음으로 나눠 배포할 때 쓰는 기본 포장이에요.','이동하거나 보관할 때 박스에 담아 받아 보세요. 배송비는 별도예요.'],
 39:['봉투 몸체만 접착해요. 덮개는 직접 붙여 주세요.','덮개에 폭 10mm 양면테이프를 붙여요. 이면지를 떼어 바로 봉할 수 있어요.'],
 40:['금속링 4곳 · 쓰던 거치대에 출력물만 교체할 때','뉴그레이 거치대 1개 · 매장 안에 세울 때','심플배너 14L 단면용 1개 · 물통 받침으로 세울 때','지름 40mm 흡착판 4개 · 매끈한 유리면용, 거치대 제외','두께 5mm, 길이 3m의 PP 로프 4개 · 거치대 제외'],
 41:['천만 필요할 때 · 타공과 부속품 없음','끈이 있을 때 · 네 모서리 삼각 보강 후 금속링 부착','네 모서리 삼각 보강과 금속링, 두께 5mm의 PP 로프 3m씩 4개','양 끝에 각목을 넣어 펼칠 때 · 각목과 3m 로프 4개 포함, 금속링 제외'],
 42:['시트지 한 장만 받으실 때','부착 작업용 보조시트 1장 · 1,000 × 600mm'],
 43:['판만 필요할 때 · 타공과 고정 부품 없음','벽에서 띄워 설치할 때 · 은색 평헤드 다보 지름 15mm, 4개'],
 44:['보드만 받으실 때 · 받침대와 테이프 없음','백색 폼테이프 400 × 50mm 2개를 따로 동봉해요.']
};
for(const id of Object.keys(finishHelp))guides[id].finish=finishHelp[id];
Object.assign(guides[37],{file:'재단선 바깥으로 사방 2mm를 더해 주세요. 뒷면에는 떼기 쉽게 반칼이 들어가며 방향은 지정할 수 없습니다.'});
Object.assign(guides[38],{file:'앞면과 뒷면을 순서대로 놓고 사방 1mm 여백을 더해 주세요. 여러 주문을 함께 인쇄해 색상과 실제 수량에 차이가 생길 수 있어요.'});
