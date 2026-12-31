// Installation instructions by stable product and finish IDs. These are diagrams,
// not production templates or wall fastener specifications.
const mountIds=[41,40,42,43,44,5,37];
const mounting={
 41:[
  ['고정 장치가 있는 곳에 펼치기','현수막 원단 1장 · 고리와 끈 없음','원단을 물려 고정하는 전용 프레임 또는 집게',
   ['wide','크기부터 확인해요','5m 길이를 펼칠 공간과 기존 프레임의 고정 범위를 확인하세요.'],
   ['clip','위쪽부터 물려요','두 사람이 양 끝을 받치고 프레임 설명서에 따라 윗변을 고정하세요.'],
   ['stretch','주름을 고르게 펴요','가운데에서 양쪽으로 펴면서 아랫변을 고정하고 들뜬 곳이 없는지 살펴보세요.'],
   '원단에 직접 구멍을 내면 찢어질 수 있어요. 끈으로 묶으려면 금속링 구성을 선택하세요.'],
  ...[false,true].map(rope=>['금속링에 끈을 걸어 묶기', '네 모서리 삼각 보강과 금속링 4개'+(rope?' · 3m 로프 4개':' · 끈 없음'),rope?'튼튼한 고정점 네 곳':'설치 거리에 맞는 끈 4개와 튼튼한 고정점',
   ['ring','네 모서리를 살펴요','글자가 바르게 보이도록 펴고 삼각 보강과 금속링이 들뜨거나 찢어진 곳이 없는지 보세요.'],
   ['thread','끈을 하나씩 통과시켜요',(rope?'동봉한 3m 로프':'준비한 끈')+'를 금속링에 하나씩 꿰세요. 두 사람이 윗부분 양쪽을 받쳐 고정점에 느슨하게 묶으세요.'],
   ['tied','네 귀의 당김을 맞춰요','아랫부분도 묶고 한쪽에 힘이 몰리지 않도록 길이를 조금씩 조절하세요. 매듭과 남는 끈을 정리하세요.'],
   '사람이 다니는 길로 끈이 나오지 않게 하세요. 바람이 강해지기 전에 걷어 주세요.']),
  ['양 끝 각목에 로프 연결하기','양쪽 각목과 3m 로프 4개 · 금속링 없음','설치가 허용된 고정점 네 곳과 보조 인원',
   ['poles','각목을 확인해요','양쪽 봉제부에 각목이 제대로 들어 있고 빠지거나 갈라진 부분이 없는지 확인하세요.'],
   ['poleTie','위아래에 끈을 묶어요','각목 한 개에 두 줄씩, 위쪽과 아래쪽의 노출된 고정부에 끈을 묶으세요. 천에는 구멍을 내지 마세요.'],
   ['poleDone','양쪽을 함께 펼쳐요','두 사람이 각목을 세로로 잡고 윗줄과 아랫줄을 고정점에 연결하세요. 양쪽이 수직인지 확인하세요.'],
   '각목이 빠지거나 끈이 미끄러지면 사용을 멈추세요. 높은 곳과 강풍에 노출되는 곳은 전문 시공이 필요합니다.']
 ],
 40:[
  ['기존 거치대의 출력물 교체하기','600 × 1,800mm PET 출력물 · 금속링 4개','크기와 고리 위치가 맞는 기존 거치대',
   ['measure','거치대와 대조해요','기존 출력물과 새 출력물을 포개어 네 모서리 금속링 위치가 맞는지 확인하세요.'],
   ['hook','위쪽 고리에 걸어요','거치대를 안정적으로 세우고 인쇄면이 앞을 보도록 위쪽 금속링 두 개를 걸어 주세요.'],
   ['banner','아랫부분을 고정해요','아래 두 곳도 걸고 금속링이 빠지지 않는지, 출력물이 한쪽으로 당겨지지 않는지 살펴보세요.'],
   '고리 위치가 맞지 않으면 억지로 당기지 마세요. 거치대가 없다면 실내용 또는 실외용 세트를 선택하세요.'],
  ['뉴그레이 실내 거치대 조립하기','PET 출력물 1장과 뉴그레이 거치대 1개','평평한 실내 바닥과 뒷다리를 펼 공간',
   ['cross','지지대를 펼쳐요','중앙 연결부를 잡고 네 방향으로 지지대를 펼치세요. 분리된 연결부는 끝까지 맞물리게 끼우세요.'],
   ['leg','뒷다리로 받쳐요','뒷다리를 펴서 아래 두 다리와 함께 바닥에 안정적으로 닿게 하세요.'],
   ['banner','금속링 네 곳을 걸어요','인쇄면을 앞으로 놓고 위 두 곳부터 건 뒤 아래 두 곳을 연결하세요. 지지대가 휘거나 빠지지 않았는지 확인하세요.'],
   '실내용 거치대입니다. 바람이 드는 출입문과 통로를 피해 놓고, 해체할 때는 지지대를 잡은 채 고리를 푸세요.'],
  ['14L 물통형 실외 거치대 세우기','PET 출력물 1장과 심플배너 14L 단면용 거치대','평평한 설치 자리와 받침에 넣을 물',
   ['water','물통 받침을 준비해요','설치할 자리에 받침을 놓고 제품 표시를 따라 물을 채우세요. 마개를 닫고 새지 않는지 확인하세요.'],
   ['mast','중앙 기둥을 세워요','받침의 기둥 연결부에 기둥을 끼워 고정하고 위아래 지지대를 펴세요. 연결부가 흔들리지 않아야 해요.'],
   ['outdoor','출력물을 걸어요','인쇄면을 앞으로 두고 위쪽부터 금속링 네 곳을 연결하세요. 한쪽으로 기울거나 받침이 들리지 않는지 확인하세요.'],
   '물통을 채워도 강풍에는 넘어질 수 있어요. 바람이 강해지기 전에 실내로 옮기고 동결이 예상되면 물을 비우세요.'],
  ['유리창에 큐방으로 붙이기','PET 출력물과 지름 40mm 큐방 4개 · 거치대 없음','매끈한 유리면과 깨끗한 마른 천',
   ['wipe','유리를 닦아요','유리와 큐방의 먼지와 물기를 제거하세요. 요철이나 필름 이음선이 있는 곳은 피하세요.'],
   ['cup','뒤에서 큐방을 끼워요','오목한 면이 유리를 향하도록 출력물 뒤에서 금속링 네 곳에 큐방의 돌기를 끼우세요.'],
   ['glass','공기를 빼며 눌러요','윗부분 두 곳의 위치를 맞춰 누른 뒤 아래 두 곳도 누르세요. 가장자리가 밀착됐는지 수시로 확인하세요.'],
   '큐방은 시간이 지나면 떨어질 수 있습니다. 실내에서만 사용하고 사람 머리 위나 추락 위험이 있는 곳은 피하세요.'],
  ['세로 배너를 로프로 고정하기','PET 출력물과 3m 로프 4개 · 거치대 없음','고정이 허용된 튼튼한 구조물',
   ['measure','걸 자리를 확인해요','세로 1,800mm의 출력물을 펼치고 위아래 네 고정점에 끈이 닿는지 확인하세요.'],
   ['thread','금속링에 로프를 꿰어요','금속링마다 로프 한 개씩을 통과시키고 위쪽 두 곳을 먼저 고정하세요.'],
   ['vertical','아래쪽을 묶어요','아래 두 곳을 연결하고 좌우의 당김을 맞추세요. 매듭과 늘어진 끈을 정리하세요.'],
   '바람이 강해지기 전에 걷어 주세요. 보행로와 비상구를 가로질러 끈을 묶지 마세요.']
 ],
 42:[false,true].map(helper=>['큰 시트지를 고르게 붙이기','무광 시트지 1장'+(helper?'과 보조시트 1장':' · 보조시트 없음'),'부드러운 밀대와 마른 천, 위치 표시용 테이프',
  ['wipe','붙일 자리를 정해요','평평한 면을 닦아 말리세요. 뒷종이를 떼기 전에 대어 보고 윗변 위치를 테이프로 표시하세요.'],
  helper?['film','앞면에 보조시트를 붙여요','먼저 작은 부분에서 시험하세요. 인쇄면 위에 보조시트를 한쪽부터 밀며 덮고, 뒤집어 뒷종이를 위에서 조금만 벗기세요.']:['peel','윗변부터 맞춰요','뒷종이를 위에서 조금만 벗겨 뒤로 접으세요. 표시한 선에 윗변을 맞추고 가운데부터 살짝 붙이세요.'],
  ['smooth','중앙에서 바깥으로 밀어요','뒷종이를 조금씩 내리며 부드러운 밀대로 공기를 빼세요.'+(helper?' 밀착되면 앞의 보조시트만 표면과 나란히 접어 천천히 떼세요.':' 마지막으로 네 가장자리를 눌러 주세요.')],
  '거친 벽이나 들뜬 도장면에는 잘 붙지 않아요. 떼어낼 때 흔적이 남을 수 있으니 눈에 띄지 않는 곳에 먼저 시험하세요.']),
 43:[
  ['구멍 없는 아크릴 판 전시하기','A2 검정 아크릴 5mm · 타공과 부품 없음','판 크기와 무게를 지탱할 수 있는 전용 거치대',
   ['board','규격을 확인해요','가로 420mm, 세로 594mm 판을 담을 수 있는지, 고정 홈이 두께 5mm에 맞는지 확인하세요.'],
   ['base','받침에 맞춰요','거치대를 평평한 자리에 놓고 제품 설명서에 따라 판의 아래쪽을 홈에 고르게 끼우세요.'],
   ['stand','넘어짐을 점검해요','판에서 손을 떼기 전에 고정 장치를 잠그고 앞으로 기울거나 흔들리지 않는지 확인하세요.'],
   '테이프만으로 벽에 고정하지 마세요. 벽에 띄워 설치하려면 주문할 때 타공과 다보 구성을 선택하세요.'],
  ['타공한 아크릴 판을 벽에 띄워 달기','모서리 타공 4곳과 은색 평헤드 다보 4개','벽체에 맞는 고정 부품과 시공 도구 · 전문 시공 권장',
   ['holes','설치 위치를 표시해요','두 사람이 판을 받치고 수평을 맞추세요. 실제 판의 네 구멍 중심을 표시한 뒤 판을 내려놓으세요.'],
   ['spacer','다보 몸통을 고정해요','시공자가 벽 재질과 배선·배관 위치를 확인한 뒤 벽체에 맞는 부품으로 다보 몸통을 고정합니다.'],
   ['caps','판을 대고 캡을 잠가요','판을 받친 상태로 구멍을 몸통에 맞추세요. 캡을 대각선 순서로 조금씩 조이고 판이 흔들리지 않는지 확인하세요.'],
   '아크릴은 세게 조이면 갈라질 수 있습니다. 벽체와 매립 설비를 확인할 수 없으면 직접 뚫지 마세요.']
 ],
 44:[
  ['폼보드를 받침에 세우기','B3 폼보드 1장 · 받침대와 테이프 없음','두께 5mm에 맞는 보드용 받침대',
   ['board','방향을 맞춰요','인쇄면을 앞으로 놓고 세로 515mm 판이 들어갈 공간을 확인하세요.'],
   ['base','아랫변을 끼워요','평평한 실내 바닥이나 카운터에 받침을 놓고 아랫변 전체를 고르게 받쳐 주세요.'],
   ['stand','수직을 확인해요','모서리가 눌리거나 판이 휘지 않았는지 확인하세요. 카운터 끝에서 안쪽으로 옮겨 두세요.'],
   '물기와 열이 있는 곳에서는 판이 휠 수 있어요. 바람이 드는 자리를 피하세요.'],
  ['폼테이프로 실내 벽에 붙이기','폼보드 1장과 400 × 50mm 양면 폼테이프 2개','매끈한 실내 부착면과 마른 천',
   ['wipe','붙일 곳을 시험해요','눈에 띄지 않는 곳에서 접착력과 벽면 손상 여부를 확인하고 먼지와 물기를 닦으세요.'],
   ['strips','뒷면에 두 줄을 붙여요','인쇄면을 아래로 놓으세요. 긴 변과 나란히 왼쪽과 오른쪽 안쪽에 테이프를 한 줄씩 붙여 누르세요.'],
   ['press','두 줄을 따라 눌러요','보호지를 떼고 위치를 맞춰 붙이세요. 판을 받친 채 테이프가 있는 자리를 위에서 아래로 고르게 누르세요.'],
   '벽지나 페인트가 함께 떨어질 수 있습니다. 높은 곳이나 머리 위에는 붙이지 말고 들뜨면 즉시 떼어 주세요.']
 ],
 5:[['A3 포스터를 반듯하게 게시하기','세로형 포스터 10매 · 부착재와 액자 없음','게시판용 집게 또는 A3 액자',
  ['board','게시 위치를 잡아요','가로 297mm, 세로 420mm 한 장을 대어 보고 눈높이와 수평을 확인하세요.'],
  ['clip','윗부분을 고정해요','게시판용 집게 두 개로 위 양쪽을 고정하세요. 액자라면 판을 열고 안쪽 모서리에 맞추세요.'],
  ['poster','아랫변을 정리해요','가운데부터 아래로 펴고 네 귀가 말리지 않게 고정하세요. 액자는 뒷판을 닫아 고정하세요.'],
  '종이 포스터는 물기와 직사광선을 피해 실내에 게시하세요.']],
 37:[false,true].map(uncoated=>['포장 스티커를 들뜨지 않게 붙이기','초강접 종이 스티커 · '+(uncoated?'무코팅':'유광 코팅'),'마른 포장 표면과 시험할 여분 포장재',
  ['wipe','포장 표면을 정리해요','가루와 기름기를 닦고 완전히 말리세요. 굴곡과 두꺼운 이음새는 피하세요.'],
  ['split','뒷종이만 떼어요','뒷면의 칼선을 따라 살짝 구부리고 갈라진 뒷종이 한쪽을 벗겨 위치를 맞추세요.'],
  ['smooth','가운데부터 밀어 붙여요','남은 뒷종이를 빼면서 중심에서 가장자리까지 눌러 주세요. 네 귀가 뜨지 않았는지 확인하세요.'],
  '접착력이 강해 위치를 바꾸면 포장이 손상될 수 있어요. 방수용이 아니므로 물기가 맺히는 용기는 먼저 시험하세요.'])
};

// Original schematics. Dimensions, fasteners and the action being explained
// are drawn in a shared coordinate system, with red indicating the action.
function mountDrawing(kind,id){
 const ink='#29374b',red='#d52339',grey='#d6dee7',rose='#ffd9dc';
 const box=(x,y,w,h,c='white',r=3,line=ink)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${line}"/>`;
 const dot=(x,y,r,c='white',line=ink)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${line}"/>`;
 const path=(d,color=ink,w=2,fill='none')=>`<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}"/>`;
 const arrow=(x,y,x2,y2)=>path('M'+x+' '+y+'L'+x2+' '+y2,red,3)+`<path transform="translate(${x2} ${y2}) rotate(${Math.atan2(y2-y,x2-x)*180/Math.PI})" d="M-7 -5L0 0L-7 5" fill="none" stroke="${red}" stroke-width="3"/>`;
 const art=(x,y,w,h)=>box(x,y,w,h)+box(x+w*.17,y+h*.24,w*.66,h*.13,ink,1,'none')+box(x+w*.17,y+h*.46,w*.43,h*.08,red,1,'none')+box(x+w*.17,y+h*.66,w*.56,h*.045,grey,1,'none');
 const rail=path('M47 126H213','#ced5df',2), locations=(a,b,c,d,fn)=>[[a,b],[c,b],[a,d],[c,d]].map(([x,y])=>fn(x,y)).join('');
 const long=art(47,47,166,53),sheet=art(85,19,90,107),banner=art(109,12,42,112);
 const eye=(x,y)=>dot(x,y,3.4,'white',red);
 const joint=dot(130,62,10,ink)+dot(130,62,4,grey), cross=path('M98 13L162 112M162 13L98 112',ink,4)+joint;
 const sticks=box(43,33,8,81,'#d9b086')+box(209,33,8,81,'#d9b086');
 const ties=path('M53 53L24 31M207 53L236 31M53 94L24 116M207 94L236 116',red,3);
 const footing=box(88,107,84,17,grey,6)+box(98,102,64,8,'white',3);
 const back=box(81,15,98,114,'#fff',4);
 const diagrams={
  wide:long+path('M47 26V38M213 26V38')+arrow(125,32,51,32)+arrow(135,32,209,32),
  clip:(id===5?sheet:long)+[0,1].map(i=>{const x=id===5?95+i*70:61+i*138,y=id===5?20:47;return box(x-8,y-6,16,12,red,2)+path('M'+(x-4)+' '+(y-6)+'v-6h8v6')}).join(''),
  stretch:box(38,38,184,71,grey)+long+arrow(120,75,68,75)+arrow(140,75,192,75),
  ring:path('M71 125V21H205V125','none',0,'white')+path('M71 125V21H205')+path('M71 21H149L71 99Z',ink,2,rose)+dot(95,45,13,'white',red)+dot(95,45,7,grey)+arrow(165,82,111,52),
  thread:path('M95 123V27H210V123','none',0,'white')+path('M95 123V27H210')+dot(122,54,17,grey)+dot(122,54,10)+path('M50 98Q29 54 66 44Q82 40 122 54M122 54Q145 63 140 84',red,4)+arrow(140,84,129,103),
  tied:long+ties+locations(53,53,207,94,eye)+path('M24 21V124M236 21V124',ink,5),
  poles:long+sticks+arrow(16,73,36,73)+arrow(244,73,224,73),
  poleTie:box(107,15,20,115,'#d9b086')+box(102,57,103,69)+path('M116 57V126','#8795a7')+path('M47 31L120 43C142 47 135 23 113 29L97 34Q87 44 108 45L61 65',red,4),
  poleDone:long+ties+sticks+path('M24 21V124M236 21V124',ink,5),
  measure:banner+locations(114,17,146,119,eye)+path('M81 12H94M81 124H94')+arrow(87,64,87,15)+arrow(87,73,87,120),
  hook:box(79,56,105,72)+dot(105,80,14,grey)+dot(105,80,7)+path('M105 80V30Q105 20 116 20H158',ink,5)+arrow(58,35,58,77),
  banner:rail+path('M96 126L164 11M164 126L96 11',ink,4)+banner+locations(114,17,146,119,eye),
  cross:cross+arrow(104,63,77,34)+arrow(156,63,183,34),
  leg:rail+cross+path('M130 62L197 126',red,5)+arrow(168,55,193,90),
  water:rail+footing+box(145,96,12,7,grey)+path('M68 27L78 16L122 27L131 49L114 76L76 70Z',ink,2,'white')+path('M78 43H125L114 73L80 68Z','none',0,'#9bc9dd')+path('M126 40Q151 39 151 85','#539abd',5)+arrow(170,54,170,86),
  mast:rail+footing+box(126,14,8,88,grey)+path('M99 15L130 36L161 15M99 93L130 74L161 93',ink,3)+arrow(156,53,156,73),
  outdoor:rail+footing+box(126,18,8,86,grey)+art(110,9,40,87)+locations(115,14,145,91,eye),
  wipe:box(58,20,144,105,'#e8f2f8')+path('M76 55L94 37M76 77L116 37','white',5)+path('M92 90L120 46L171 63L149 106Z',ink,2,'white')+path('M149 106L142 89L162 83Z',ink,2,grey)+arrow(145,42,183,54),
  cup:box(58,16,8,110,'#a9d5eb')+path('M70 31Q119 72 70 113Z',ink,2,grey)+box(93,65,46,14,grey)+box(132,59,12,26,grey)+box(149,19,10,35)+box(149,90,10,34)+box(146,51,16,6,rose)+box(146,87,16,6,rose)+arrow(113,35,142,35),
  glass:box(55,9,150,121,'#e0eef5')+path('M130 9V130M69 43L90 22M170 116L189 97','white',4)+banner+locations(114,17,146,119,(x,y)=>dot(x,y,6,rose,red)+dot(x,y,2)),
  vertical:banner+path('M73 8V129M187 8V129',ink,4)+path('M73 10L114 17M146 17L187 10M73 127L114 119M146 119L187 127',red,3)+locations(114,17,146,119,eye),
  film:sheet+path('M72 125V52L123 12H184V125Z','#7b9bb0',2,'#c6e2ed77')+path('M72 52L123 12L125 54Z','#7b9bb0',2,'#fff')+arrow(53,44,53,89),
  peel:sheet+path('M85 53L131 19H85Z',ink,2,grey)+path('M85 53L131 19L129 62Z',ink,2,'white')+arrow(66,27,66,70),
  smooth:box(51,26,158,92)+box(114,49,32,47,grey,5)+box(112,85,36,11,ink,2)+arrow(103,72,67,72)+arrow(157,72,193,72),
  board:sheet+path('M61 19H74M61 126H74')+arrow(68,70,68,22)+arrow(68,76,68,123)+dot(171,106,17,'white',red)+path('M163 106L169 112L180 100',red,3),
  base:rail+box(80,110,100,14,grey)+box(91,105,78,6,ink)+art(91,11,78,79)+arrow(67,76,67,108)+arrow(193,76,193,108),
  stand:rail+sheet+box(78,113,104,12,grey)+dot(178,35,16,'white',red)+path('M170 35L176 41L186 30',red,3),
  holes:box(75,22,110,104)+locations(85,32,175,116,(x,y)=>dot(x,y,5,'white',red)+path('M'+(x-8)+' '+y+'h16M'+x+' '+(y-8)+'v16',red,1))+box(96,9,68,11,grey)+dot(130,14.5,4,'white',red),
  spacer:box(56,17,19,111,grey)+box(75,49,60,42,'white')+path('M88 49V91M128 50V90')+box(138,61,5,18,grey)+path('M94 70H138',ink,4)+arrow(190,70,154,70),
  caps:box(72,17,116,110,ink)+locations(83,28,177,116,(x,y)=>dot(x,y,6,grey,'white'))+arrow(92,37,168,107)+arrow(168,37,92,107),
  strips:back+box(91,27,14,90,rose,2,red)+box(155,27,14,90,rose,2,red),
  press:sheet+arrow(96,39,96,104)+arrow(164,39,164,104),
  poster:sheet+locations(91,25,169,120,(x,y)=>dot(x,y,4,red,'none')),
  split:box(54,30,152,83)+path('M128 30V113',ink,2)+path('M128 30L87 44Q107 77 87 100L128 113Z',ink,2,grey)+arrow(137,72,183,72)
 };
 if(!diagrams[kind])throw Error('Missing diagram '+kind);
 return `<svg class="mountDrawing" aria-hidden="true" viewBox="0 0 260 140" fill="none" stroke="${ink}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${diagrams[kind]}</svg>`
}
function mountLabel(id){return [5,37,42,44].includes(id)?'부착·게시 방법':'설치 방법'}
function mountPath(id,f){return '#install/'+id+'/'+f}
function mountJump(id){
 if(!mountIds.includes(id))return '';
 return `<button type="button" class="mountJump" onclick="jump('mountGuide')"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 6Q7 3 2 5V19Q7 17 12 20Q17 17 22 19V5Q17 3 12 6V20"/></svg>그림으로 보는 ${mountLabel(id)}<span aria-hidden="true">↓</span></button>`
}
function mountPanel(id,f,standalone=false){
 const [title,kit,need,one,two,three,note]=mounting[id][f],p=items[id];
 const path=mountPath(id,f);
 return `<div class="mountBody">
 <div class="mountIntro"><div><div class="mountLabel">${p.name} <i></i> ${p.f[f]}</div><h2>${title}</h2></div>
 <div class="mountActions">${standalone?'':`<a href="${path}" target="_blank" rel="noopener">크게 보기 ↗</a>`}<button onclick="copyMount(${id},${f})">링크 복사</button><button onclick="printMount(${id},${f})">인쇄</button></div></div>
 <dl class="mountKit"><div><dt>기본 구성</dt><dd>${kit}</dd></div><div><dt>따로 준비</dt><dd>${need}</dd></div></dl>
 <ol class="mountSteps">${[one,two,three].map(([kind,head,copy],i)=>`<li><div class="mountArt">${mountDrawing(kind,id)}<button class="zoomMount" aria-label="${head} 그림 확대" onclick="expandMount(${id},${f},${i})"><span aria-hidden="true">＋</span></button></div><h3><span>0${i+1}</span>${head}</h3><p>${copy}</p></li>`).join('')}</ol>
 <div class="mountCaution"><b>꼭 확인하세요</b><p>${note}</p></div>
 <div class="mountFoot">그림은 설치 순서를 보여 주는 예시입니다. 실제 부품과 동봉된 설명서를 먼저 확인하세요.${id===40||id===41?' 높은 곳이나 도로 주변 설치는 전문 시공업체에 맡기세요.':''}</div>
 </div>`
}
function expandMount(id,f,i){
 const [kind,head,copy]=mounting[id][f][3+i];
 show((i+1)+' / 3　'+head,`<div class="mountZoomed"><div class="mountArt">${mountDrawing(kind,id)}</div><p>${copy}</p>
 <div class="row"><button class="outline" ${i===0?'disabled':''} onclick="expandMount(${id},${f},${i-1})">이전 단계</button>
 <button class="mainbtn" onclick="${i===2?'dial.close()':'expandMount('+id+','+f+','+(i+1)+')'}">${i===2?'확인':'다음 단계'}</button></div></div>`);
 dial.querySelector('.mountZoomed .mainbtn').focus({preventScroll:true})
}
function mountPage(id,raw){
 if(!mountIds.includes(id))id=41;
 const f=/^\d+$/.test(raw)&&mounting[id][+raw]?+raw:0;
 document.title=items[id].name+' '+mountLabel(id)+' | 모아인쇄';
 $('main').innerHTML=`<div class="mountPage">
 <a class="mountHome" href="#home">홈</a>　/　설치 가이드
 <h1>설치 가이드</h1>
 <nav aria-label="설치할 상품">${mountIds.map(i=>`<a href="${mountPath(i,0)}" ${i===id?'aria-current="page"':''}>${items[i].short}</a>`).join('')}</nav>
 ${mounting[id].length>1?`<label class="mountSelect">주문한 구성<select onchange="location.hash='#install/${id}/'+this.value">${mounting[id].map((v,i)=>`<option value="${i}" ${f===i?'selected':''}>${items[id].f[i]}</option>`).join('')}</select></label>`:''}
 ${mountPanel(id,f,true)}
 <a class="mountReturn" href="#p/${id}">${items[id].name} 상품 보기 →</a></div>`
}
async function copyMount(id,f){
 const url=location.href.split('#')[0]+mountPath(id,f);
 try{await navigator.clipboard.writeText(url);toast('선택한 구성의 안내 링크를 복사했어요.')}
 catch{show('설치 가이드 링크',`<input aria-label="설치 안내 주소" readonly value="${esc(url)}" onclick="this.select()">`)}
}
function printMount(id,f){
 const slot=$('print'),old=slot.innerHTML;
 slot.innerHTML=`<div class="mountPrint"><h1>모아인쇄　·　설치 가이드</h1>${mountPanel(id,f,true)}</div>`;
 window.addEventListener('afterprint',()=>{slot.innerHTML=old},{once:true});
 window.print()
}
