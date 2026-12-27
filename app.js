'use strict';
const $=id=>document.getElementById(id), map=$('map'), tip=$('tip'), key='mokoko.atlas.1';
const root='https://raw.githubusercontent.com/tkosminov/LostArkMap/master/';
const retired=new Set(['482','483','486'].map(id=>'maps/areas/Islands/'+id));
const sea=atlas.pop();
sea.regions=sea.regions.filter(r=>r.n!=='크누트의 무덤');
atlas.push(sea);
let group;
for(const line of `파푸니카
얕은_바닷길 11411 854496674799458311405346190764013385038491654375
니아_마을 11401 241302283051449320807466065493163870523736647664100329
별모래_해변 11412 786669464464240275152374313490745473835654516897605234
티카티카_군락지 11413 281780801323655353555535495921306767228529095513191339424331376290460405
비밀의_숲 11414 555582145388237527629874788667891603598109444306444310346339268104
나스카_온천 11451 548542759487841492828451647432624405445522354503214371469365418241
오레하의_우물 11452 389807342824320790378707531749509674469655516599382659570418
베른_남부
칸다리아_영지 11611 456068392089328159171286298460573434690230803371863370837605600596586564540698
벨리온_유적지 11612 698600820225717109595040493844497697391385271349159406358807556143219315
로웬
어금니의_강 11711 861717589861923440681273471350517427452596160436163299548107
웅크린_늑대의_땅 11713 908120214871171857068796573253493288484280
레갸르방크_대평원 11714 693057639398454378522467600605161492104573401944
엘가시아
아리안오브 11811 112358151319201424099493137633792339
헤스테라_정원 11812 638451944410846772178729241587284507375462428479423335499147656228728135579823
필레니소스_산 11813 440417443116888581719737518788397755306589367853508314475768408717340733292663643573
플레체
플레체 11911 072591182642423741600592609471391243296171628263875117682100688104464818518241516250686098
프리힐리아_평원 11912 212639206643737770233510677493699568827513835522318214467221467042
볼다이크
칼리나리 11913 690665802831717832332857245628329366146198543288491247526264527267530268
대우림 11914 143259141264228549206435309318471755589671587669698677694673689674534475457117
쿠르잔_남부
저주받은_땅,_베스페르 11916 835647659714493685210299139305171260257230257232257229423066336174684362529799527798618621616625405491
엘네아드 11917 241746184803609867609854884514889492585422583432098143319081
쿠르잔_북부
아비도스_주둔지 11918 947401467837483826605514600526605746171734130729500389521395507426556780889557
세우트_협곡 11919 284647301479422691728130629184534152526152013224017216215496224496824590
림레이크_남섬
샤 11921 070396393717542560438505803520900479587100648415645415527307
누크만의_협곡 11922 074520798404806404616462694453444796393798349775216720210720132663507620499620
카다룸_제도
카다룸_제도 11923 355809363672378714361714268815470647
세이크리아
라사모아 - 640703642705754696619640678818355813359810165394386475388477740304612462693472427601
바체레노 - 634251634175458604718492312604597062610062790445361620320590374740818364
그늘진_처리장 - 767572510109282153
알데바란의_바다
골드러시_아일랜드 - 867658455326625084
기묘한_염원의_섬 - 359627
너울_섬 - 695401130367530221
덧없는_기억의_섬 - 661742540565376327
도어도르_섬 - 437737386400385411
무병장수_온천도 - 575045358494523370509239520085
버려진_섬_베렌타 - 348117836045622304342458383201
볼트라크_섬 - 248601
블랙킵 - 396357557740325792
블랙킵_·_크립타_최상층 3 375481
블랙킵_·_젠로드_집무실 4 256274
생명의_숲 - 498695234558723161
신비의_섬 - 702625384127373112
유람선_페스티아 - 736518
유람선_페스티아_·_선상갑판 2 277236
유람선_페스티아_·_선장실 4 894485
조각난_흔적의_섬 - 317458864223863230
조각난_흔적의_섬_·_지하 2 418804423809
섬
기약의_섬 50088 409116467302443307323451759512733456
꿈꾸는_추억의_섬 50130 533659672225
두키_주식회사 50109 734456728465629549
라일라이_아일랜드 50133 510661728389534305
메투스_제도 50046 586448358415
모코모코_야시장 50128 561366497497473603
비밀스러운_연구실 59005 507546371254462099548180542198
비탄의_섬 50120 428104707207174540
속삭이는_작은_섬 50114 431328440712861591814475639772507737547491
수라도 50087 590389473599
스노우팡_아일랜드 50127 435837398798
어그러진_안개의_숲 50129 686316733581208635
우르누잔의_섬 50137 456355690163435749345363870336
잔혹한_장난감_섬 50131 682733766603596654
탄식의_정원 59026 490070626750779548
환죽도 50118 639510
아르데타인
토트리치 - 271626470590504410547465565437701375681324624150 99,100,102,101,+,103,104,+
바람결_구릉지 - 347256640340802419256486407499553643576741527281532281 137,139,140,136,135,134,133,+,+
베른_북부
고대유적_엘베리아 D 613889543689547691470601700555707548545421678062616182311683 140,141,142,143,144,145,146,148,147,+
로헨델
정령의_땅 D 724576310547630775884684612169603256412094 154,152,153,162,159,160,+
몽환의_궁전 D 563394556098712174 163,164,167
몽환의_궁전_·_2층 D2 520460010338621034 168,169,170
몽환의_궁전_·_4층 D4 527356
볼다이크
현자의_탑 - 329678429089114125944520630059653361694547478122761399
현자의_탑_·_80층 2 661348
림레이크_남섬
얀의_길 - 612234280151283151246160258597186851852541854541535752293208567592720383610234
섬
죽음의_협곡 - 495559331527608273744241757268 72,73,71,+,+
바다의_요람_페르마타_·_선상갑판 3 262236498653
바다의_요람_페르마타_·_주점 4 708485
노틸러스의_흔적 - 233710146577
노틸러스의_흔적_·_2층 2 373610
버즐링_아일랜드 - 560529
버즐링_아일랜드_·_2층 2 081623546530
인디고_섬_·_얕은_바다_속 2 396182541739
인디고_섬_·_고요한_심해 3 562362544473561478
모코콩_아일랜드 - 653239
모코콩_아일랜드_·_3층 3 206267
황혼의_예배당 D 434580`.split('\n')){
 let [name,code,points,keys]=line.split(' '),n=name.replaceAll('_',' ');
 if(!code){
  group=atlas.find(g=>g.n===n);
  if(!group){group={n,name:n,path:'kr/'+n,regions:[]};atlas.push(group)}
  continue;
 }
 const old=group.regions.find(r=>r.n===n);
 const d=code.startsWith('D')||['11451','11452','59005','59026'].includes(code);
 const inven=+code>10000,base=n.split(' · ')[0],suffix=code.replace('D','').replace('-','');
 const file=(base==='고대유적 엘베리아'?'고대 유적 엘베리아':base)+(d?' [던전]':'')+(suffix?'_'+suffix:'');
 const src=inven?'https://static.inven.co.kr/image_2011/lostark/dataninfo/world/maps/'+code+'.png?v=1':'https://loaguard.com/maps/'+encodeURIComponent(file)+'.webp';
 const ref=inven?'https://lostark.inven.co.kr/dataninfo/world/?code='+code:'https://loaguard.com/collectibles/map/';
 const h=inven?1000:1084/1024*1000;
 const s=points.match(/.{6}/g).map((pair,i)=>{
 let id=keys?.split(',')[i];if(!id||id==='+')id=n+'-'+i;
 const orig=old?.s.find(v=>v[4]===id);
 return [+pair.slice(0,3),+pair.slice(3)*h/1000,orig?.[2]||'',orig?.[3]||'',id]
 });
 const r={n,k:n,b:[0,0,1000,h],s,d,t:[],src,ref,inven};
 if(old)Object.assign(old,r);else group.regions.push(r);
}
atlas.splice(atlas.indexOf(sea),1);atlas.push(sea);
for(const g of atlas)g.regions.sort((a,b)=>Number(a.d)-Number(b.d)||(g===sea?a.n.localeCompare(b.n,'ko'):0));
const advice={
'라사모아':{

4:'가도 남서쪽 정자 근처 계단을 올라 발코니를 따라 건물 뒤로 이동하세요.',
5:'마르티노 항구의 짐꾼 곁에서 철수 신호를 기다린 뒤 3분 안에 화분 옆 다리로 배에 오르세요.',
8:'대도서관에서 원형 책상 동쪽 → 남쪽 난간 → 동쪽 계단 순으로 쪽지를 읽으세요. 버프는 약 5분입니다.',
11:'전야 퀘스트로 얻는 교리심판관 칭호를 장착하고 셀렌치나 상점가 서쪽 계단 아래에서 랜턴을 드세요.',
13:'다미아노 상업지 북쪽 아우렐리오에게 지하층 활성화 키를 1,000실링에 구입하고 가도 북동쪽 석상 건물을 작동하세요.',
14:'마르티노 항구 모험가 길드의 긴 탁자에서 남자가 다가올 때까지 대기하세요. 고기를 먹고 10초 안에 놀자에요 이모티콘을 사용하세요.'
},
'바체레노':{
2:'성채 남서쪽 울타리에서 첫 쪽지를 읽고 구릉지의 붉은 기운을 따라 5분 안에 쪽지 3장을 순서대로 확인하세요.',
3:'생존자들의 갈림길 서쪽 폭포 옆 절벽에서 이동한 뒤 등불 남쪽 절벽에서 한 번 더 이동하세요.',
8:'노인의 푸념 버프 4개가 필요합니다. 생존자들의 갈림길 남서쪽 폐가와 델르마 평원의 기도 지점을 확인하세요.',
9:'성채 스퀘어홀 위 첼소에게 비석을 1,000실링에 구매하고 델르마 평원 북쪽 돌무더기에서 기도하세요.',
11:'탑 근처 깃발에서 남쪽 절벽으로 가서 향긋한 서풍을 받은 뒤 1분 안에 사다리를 타세요.',
12:'탑 남쪽 마른 나무 옆 절벽에서 향긋한 동풍을 받고 1분 안에 사다리를 타세요.'
},
'죽음의 협곡':['남쪽 통로 끝을 살펴보세요.','점프로 남서쪽 구역에 진입하세요.','섬 입구로 돌아오는 점프 직전입니다.','점프 후 동쪽 바위를 부수면 안쪽에 2개가 있습니다.','동쪽 바위 뒤 비밀 공간의 두 번째 씨앗입니다.'],
'너울 섬':['','서쪽 절벽을 내려간 뒤 얼음 지대 북단에서 점프하세요.','북쪽 덩굴을 공격한 뒤 전망 지점 왼쪽을 확인하세요.'],
'생명의 숲':['폭포를 따라 내려가 이끼 낀 바위를 찾으세요.','북서쪽 절벽에서 건너뛴 뒤 나무 아래를 확인하세요.','북쪽 숲 안의 뿌리 동굴 오른편입니다.'],
'기묘한 염원의 섬':['부두 서쪽의 나무통 위 풀밭을 확인하세요.'],
'볼트라크 섬':['서쪽 부두에서 흙길로 올라가 왼편 횃불을 찾으세요.'],
'무병장수 온천도':['‘걸어서 증기 속으로’ 완료 후 북쪽 폭포 안으로 들어가 큰 탕 뒤를 확인하세요.'],
'도어도르 섬':['남서쪽 통나무집 아래 장작더미를 찾으세요.'],
'블랙킵':['블러드벤 주점 남서쪽 배관 옆 난간으로 가세요.','동쪽 길 남단의 천막 울타리 왼쪽을 확인하세요.','서쪽 길에서 철망과 지붕 사이를 확인하세요.'],
'유람선 페스티아 · 선장실':['선상갑판 북쪽의 트리 두 그루 사이 문을 통해 창고 안으로 이동하세요.'],
'비탄의 섬':['탄식의 정원은 던전 목록에서 별도로 체크합니다.']
};
const prep={
'라사모아':'일부 씨앗은 모험가 길드 음식과 놀자에요 이모티콘, 또는 무결한 발걸음 업적으로 얻는 빛의 성찰자 칭호가 필요합니다.',
'블랙킵':'원정대 퀘스트 ‘피는 피로 씻는 법’을 먼저 완료하세요.',
'카다룸 제도':'6개 중 2개는 만남의 시장 ‘향기가 솔솔’ 또는 네리아 주점 ‘만치도치’ 버프가 필요합니다.',
'버려진 섬 베렌타':'열쇠를 조사하면 5분간 버프가 유지됩니다. 동굴 진입 전 남동쪽 선인장 뒤를 확인하세요.',
'신비의 섬':'숨은 길은 절벽 덩굴로 내려가 모아르 들기로 석상 2개를 옮기세요.',
'몽환의 궁전':'층별 지도를 확인하세요. 기존 체크가 있다면 층과 번호를 다시 대조하세요.',
'현자의 탑':'64층과 80층의 지도가 나뉘어 있습니다.',
'파푸니카':'막힌 곳에서는 조화의 노래와 파푸니카 진 보유 여부를 확인하세요.',
'베른 남부':'일부 숨은 길에서 태양의 찬가가 필요합니다.',

'로웬':'일부 장소에서 늑대의 노래가 필요합니다.'
};
function newHint(s){
 const n=area.n,base=n.split(' · ')[0],i=area.s.indexOf(s);
 const nearby=area.s.filter(v=>Math.hypot(v[0]-s[0],v[1]-s[1])<18).length;
 const detail=Array.isArray(advice[n])?advice[n][i]:advice[n]?.[i+1];
 const condition=detail&&n==='라사모아'?'':prep[base]||prep[area.g.n];
 const pos=(s[1]<area.b[3]*.35?'북':s[1]>area.b[3]*.65?'남':'')+(s[0]<350?'서':s[0]>650?'동':'');
 return [detail||s[3]||((pos?pos+'쪽':'중앙')+' · '+(n.split(' · ')[1]||base)),nearby>1?'근처에 '+nearby+'개가 모여 있습니다. 목록에서 따로 체크하세요.':'',condition?'지역 참고 · '+condition:''].filter(Boolean).join(' ');
}

document.querySelector('footer').innerHTML='한국 서버 · 2026.12.27<br>모코코 씨앗 1,552개<br><a target="_blank" rel="noopener" href="https://loaguard.com/collectibles/map/">로아가드 ↗</a> · <a target="_blank" rel="noopener" href="https://lostark.inven.co.kr/dataninfo/world/">인벤 ↗</a> · <a target="_blank" rel="noopener" href="https://github.com/tkosminov/LostArkMap">LostArkMap ↗</a>';
const all=atlas.flatMap(g=>g.regions.map(r=>({...r,g})));
const uid=(r,s)=>r.g.path+'/'+s[4], ids=new Set(all.flatMap(r=>r.s.map(s=>uid(r,s))));
let done=new Set(),area=all[0],active,only=false,paths=true,zoom=1,x=0,y=0,scale,drag;
try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>ids.has(id)||retired.has(id)));area=all.find(r=>r.n===localStorage.getItem(key+'region'))||area}catch{$('save').textContent='저장소 확인 필요'}
function save(){
 try{localStorage.setItem(key,JSON.stringify([...done]));localStorage.setItem(key+'region',area.n);$('save').textContent='이 기기에 저장됨'}
 catch{$('save').textContent='저장 실패';alert('브라우저 저장소를 사용할 수 없습니다. 설정에서 백업하세요.')}
}
const has=s=>done.has(uid(area,s)),count=r=>r.s.filter(s=>done.has(uid(r,s))).length;
function button(parent,label,fn,cls=''){
 const el=document.createElement('button');el.className=cls;el.innerHTML=label;el.onclick=fn;parent.append(el);return el;
}
atlas.forEach((g,i)=>$('group').add(new Option(g.n,i)));
$('group').onchange=()=>choose(all.find(r=>r.g===atlas[$('group').selectedIndex]));
$('search').oninput=sidebar;
function sidebar(){
 const el=$('areas'),q=$('search').value.replaceAll(' ','').toLowerCase();el.replaceChildren();
 $('group').selectedIndex=atlas.indexOf(area.g);
 let prev='';
 for(const r of all){
 if(q?!((r.g.n+r.n+r.k).replaceAll(' ','').toLowerCase().includes(q)):area.g!==r.g)continue;
 const title=q?r.g.n:r.d?'던전':area.g.n==='섬'?'섬 목록':'지역';
 if(prev!==title)el.insertAdjacentHTML('beforeend','<h4>'+title+'</h4>');prev=title;
 button(el,(r.d?'◇ ':'⌖ ')+r.n+'<small>'+count(r)+' / '+r.s.length+'</small>',()=>choose(r),'item '+(r===area?'on':''));
 }
 if(!prev)el.textContent='검색 결과가 없습니다.';
}
function choose(r){
 area=r;active=r.s.find(s=>!has(s));$('search').value='';tip.hidden=true;
 $('crumb').innerHTML='<span class="dim">'+r.g.n+'　›　</span>'+r.n;
 sidebar();list();fit();$('list').scrollTop=0;
 if(innerWidth<=790)$('areas').querySelector('.on')?.scrollIntoView({block:'nearest',inline:'center'});
 try{localStorage.setItem(key+'region',area.n)}catch{}
}
function photo(parent,s){
 if(!s[2])return;
 const i=new Image();i.referrerPolicy='no-referrer';i.onload=()=>{if(parent===tip)tip.style.top=clamp(parseFloat(tip.style.top),4,map.clientHeight-tip.offsetHeight-4)+"px"};i.alt='위치 참고 사진';i.onerror=()=>i.remove();i.src=root+'images/marker_hints/'+s[2];parent.append(i);
}
function hint(s){
 if(area.src)return newHint(s);
 if(area.t.includes(s))return s[3];
 const dist=t=>Math.hypot(s[0]-t[0],s[1]-t[1]);
 const t=area.t.slice().sort((a,b)=>dist(a)-dist(b))[0];
 const near=t&&dist(t)<Math.max(area.b[2]-area.b[0],area.b[3]-area.b[1])*.10;
 return [s[3],near?'주변 통로 · '+t[3]:''].filter(Boolean).join(' / ')||(s[2]?'참고 사진과 주변 지형을 비교하세요.':'지도를 확대해 번호 중심을 확인하세요.');
}
function toggle(s){
 const id=uid(area,s);
 if(has(s)){done.delete(id);active=s}else{done.add(id);active=area.s.find(a=>!has(a))}
 save();tip.hidden=true;sidebar();list();pins();
}
function select(s,center){
 tip.hidden=true;active=s;if(center){const nearest=Math.min(...area.s.filter(v=>v!==s).map(v=>Math.hypot(s[0]-v[0],s[1]-v[1])));zoom=Math.min(32,Math.max(zoom,5,32*zoom/(scale*(nearest||1))));x=s[0];y=s[1];draw()}else pins();
 list();$('list').scrollTop=0;
}
function list(){
 const el=$('list'),n=count(area),total=area.s.length;
 el.innerHTML='<h2>'+area.n+'</h2><div class="row">모코코 씨앗 <b>'+n+' / '+total+'</b></div><progress value="'+n+'" max="'+total+'"></progress><h4>미수집 '+(total-n)+'개</h4>';
 if(area.src){
 const info=document.createElement('p');info.className='dim';
 info.innerHTML='<a target="_blank" rel="noopener noreferrer" href="'+area.ref+'">'+(area.inven?'인벤':'로아가드')+' 지도 ↗</a> · 2026.12.27';
 el.insertBefore(info,el.querySelector('h4'));
 const layers=all.filter(r=>r.g===area.g&&r.n.split(' · ')[0]===area.n.split(' · ')[0]);
 if(layers.length>1)for(const layer of layers)button(info,layer.n.split(' · ')[1]||(layer.n==='현자의 탑'?'64층':'기본 지도'),()=>choose(layer),layer===area?'on':'')
 }
 if(active){
 const a=document.createElement('div');a.className='card';el.append(a);
 button(a,'⌖　모코코 #'+(area.s.indexOf(active)+1)+'　 ⤢',()=>select(active,true),'item');
 photo(a,active);const p=document.createElement('p');p.textContent=hint(active);a.append(p);
 button(a,has(active)?'수집 취소':'✓　수집 완료',()=>toggle(active),'primary');
 }else el.insertAdjacentHTML('beforeend','<b>이 지역을 모두 수집했습니다.</b>');
 const details=document.createElement('details');details.innerHTML='<summary>수집 완료 '+n+'개</summary>';
 area.s.forEach((s,i)=>{
 if(s===active&&!has(s))return;
 const line=document.createElement('div');line.className='seed';(has(s)?details:el).append(line);
 button(line,'⌖　모코코 #'+(i+1),()=>{if(has(s))only=false;select(s,true)},'item');
 button(line,has(s)?'☑':'☐',()=>toggle(s),'check').ariaLabel=(i+1)+'번 수집 상태 변경';
 });if(n)el.append(details);
}
function fit(){zoom=1;x=(area.b[0]+area.b[2])/2;y=(area.b[1]+area.b[3])/2;draw()}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function draw(){
 tip.hidden=true;
 const [l,t,r,b]=area.b,W=map.clientWidth,H=map.clientHeight;
 scale=Math.min((W-24)/(r-l),(H-24)/(b-t))*zoom;
 x=clamp(x,l,r);y=clamp(y,t,b);
 const z=clamp(Math.ceil(Math.log2(scale)),1,({Islands:7,'Lutheran East':6,Anich:5})[area.g.name]||4),step=512/2**z;
 const box=$('tiles');Object.assign(box.style,{left:W/2+(l-x)*scale+'px',top:H/2+(t-y)*scale+'px',width:(r-l)*scale+'px',height:(b-t)*scale+'px'});
 if(area.src){
 if(box.dataset.map!==area.src){
 box.dataset.map=area.src;box.replaceChildren();$('status').textContent='지도 불러오는 중…';
 const image=new Image();image.alt=area.n+' 지도';image.referrerPolicy='no-referrer';
 image.style.cssText='width:100%;height:100%;inset:0';
 image.onload=()=>{if(image.isConnected)$('status').textContent=''};
 image.onerror=()=>{if(image.isConnected)$('status').innerHTML='지도 로드 실패 · <a target="_blank" rel="noopener" href="'+area.ref+'">원본 열기 ↗</a>'};
 box.append(image);image.src=area.src;
 }
 pins();return;
 }
 delete box.dataset.map;
 const stale=new Set(box.children);$('status').textContent='';
 for(let i=Math.floor(Math.max(0,l,x-W/scale/2)/step);i*step<Math.min(512,r,x+W/scale/2);i++)
 for(let j=Math.floor(Math.max(0,t,y-H/scale/2)/step);j*step<Math.min(512,b,y+H/scale/2);j++){
 let path=area.g.path;
 for(let k=z-1;k>=0;k--)path+='/'+(((i>>k)&1)+2*((j>>k)&1));
 let img=$(path);
 if(!img){img=new Image();img.id=path;img.alt='';img.referrerPolicy='no-referrer';
 img.onerror=()=>{if(!img.isConnected)return;if(!img.dataset.retry){img.dataset.retry='1';img.src=root.replace('tkosminov','liuyongly')+path+'.jpg'}else $('status').textContent='일부 지도 불러오기 실패 · 연결을 확인하세요.'};
 img.src=root+path+'.jpg';box.append(img)}
 stale.delete(img);
 Object.assign(img.style,{left:(i*step-l)*scale+'px',top:(j*step-t)*scale+'px',width:step*scale+.6+'px',height:step*scale+.6+'px'});
 }
 stale.forEach(img=>img.remove());pins()
}
function pins(){
 $('paths').hidden=!area.t.length;
 const parent=$('pins');parent.replaceChildren();
 $('only').innerHTML=(only?'<b>☑</b>':'☐')+' 미수집만 보기';
 $('paths').innerHTML='<span style="color:#ffc05b">'+(paths?'◆':'◇')+'</span> 통로';
 const add=(s,i,route)=>{
 if(!route&&only&&has(s))return;
 const left=map.clientWidth/2+(s[0]-x)*scale,top=map.clientHeight/2+(s[1]-y)*scale;
 const title=route?'통로 힌트':'모코코 #'+(i+1);
 function show(){
 tip.hidden=false;tip.innerHTML='<b>'+title+'</b><br>'+hint(s);photo(tip,s);
 tip.style.left=clamp(left-tip.offsetWidth/2,4,map.clientWidth-tip.offsetWidth-4)+'px';
 tip.style.top=(top>tip.offsetHeight+22?top-tip.offsetHeight-18:Math.min(top+20,map.clientHeight-tip.offsetHeight-4))+'px';
 }
 const btn=button(parent,route?'':has(s)?'✓':i+1,()=>route?show():select(s,area.s.some(v=>v!==s&&Math.hypot(v[0]-s[0],v[1]-s[1])*scale<24)),route?'path':(has(s)?'done ':'')+(active===s?'chosen':''));
 btn.ariaLabel=title+' '+hint(s);btn.style.left=left+'px';btn.style.top=top+'px';
 btn.onmouseenter=btn.onfocus=show;btn.onmouseleave=btn.onblur=()=>tip.hidden=true;
 };
 if(paths)area.t.forEach((s,i)=>add(s,i,true));area.s.forEach((s,i)=>add(s,i,false));
}
function magnify(f,dx=0,dy=0){let prev=zoom;zoom=clamp(zoom*f,1,32);if(zoom===1)return fit();x+=dx/scale*(1-prev/zoom);y+=dy/scale*(1-prev/zoom);draw()}
map.onwheel=e=>{e.preventDefault();let rect=map.getBoundingClientRect();magnify(e.deltaY<0?1.35:1/1.35,e.clientX-rect.left-rect.width/2,e.clientY-rect.top-rect.height/2)};
map.onpointerdown=e=>{if(e.target.closest('button'))return;tip.hidden=true;drag=[e.clientX,e.clientY,x,y];map.setPointerCapture(e.pointerId)};
map.onpointermove=e=>{if(drag){x=drag[2]-(e.clientX-drag[0])/scale;y=drag[3]-(e.clientY-drag[1])/scale;draw()}};
map.onlostpointercapture=()=>drag=null;
$('only').onclick=()=>{only=!only;if(only&&active&&has(active)){active=area.s.find(s=>!has(s));list()}pins()};
$('paths').onclick=()=>{paths=!paths;pins()};
$('plus').onclick=()=>magnify(1.6);$('minus').onclick=()=>magnify(1/1.6);$('fit').onclick=$('home').onclick=fit;
new ResizeObserver(draw).observe(map);

const panel=$('panel'),dialog=$('dialog');
$('stats').onclick=()=>{
 panel.innerHTML='<h2>수집 현황</h2><b>'+[...done].filter(id=>ids.has(id)).length+' / '+ids.size+'개</b> · 수록 지역 기준<progress value="'+[...done].filter(id=>ids.has(id)).length+'" max="'+ids.size+'"></progress>';
 for(const g of atlas){
 const rs=all.filter(r=>r.g===g),total=rs.reduce((v,r)=>v+r.s.length,0),n=rs.reduce((v,r)=>v+count(r),0);
 button(panel,g.n+'<small>'+n+' / '+total+'</small>',()=>{dialog.close();choose(rs.find(r=>count(r)<r.s.length)||rs[0])},'item')
 }dialog.showModal()
};
$('settings').onclick=()=>{
 panel.innerHTML='<h2>저장 및 백업</h2><p>이 브라우저에 자동 저장됩니다. 기기를 바꾸거나 브라우저 데이터를 지우기 전에 백업하세요.</p><button class="primary" id="export">수집 기록 내려받기</button><h4>백업 불러오기 · 기존 기록에 합치기</h4><input id="import" type="file" accept=".json"><p>번호를 누르면 상세 정보가 열립니다. 겹친 번호는 휠이나 ＋로 확대하세요. 주황색 표시는 통로와 상호작용 위치입니다. 주변 통로 안내는 거리 기준으로 표시됩니다.</p><p class="dim">한국 서버 2026.12.27 기준 1,552개 · 로아가드, 인벤 지도, LostArkMap 참고. 일부 지형과 안내는 구버전입니다. 크누트의 무덤 3개는 집계에서 제외하고 백업에는 보존합니다. 몽환의 궁전 등 교체된 지도의 기존 체크는 재확인하세요.</p><a href="NOTICE.md">출처 · LostArkMap / MIT</a>';
 $('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify([...done])],{type:'application/json'}));a.download='mokoko.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 $('import').onchange=async e=>{try{const entries=JSON.parse(await e.target.files[0].text());if(!Array.isArray(entries)||!entries.every(v=>ids.has(v)||retired.has(v)))throw Error();entries.forEach(v=>done.add(v));save();choose(area);dialog.close()}catch{alert('백업 파일을 확인하세요.')}};
 dialog.showModal()
};
choose(area);
