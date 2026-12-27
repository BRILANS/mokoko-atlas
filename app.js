'use strict';
const $=id=>document.getElementById(id), map=$('map'), tip=$('tip'), key='mokoko.atlas.1';
const root='https://raw.githubusercontent.com/tkosminov/LostArkMap/master/';
const all=atlas.flatMap(g=>g.regions.map(r=>({...r,g})));
const uid=(r,s)=>r.g.path+'/'+s[4], ids=new Set(all.flatMap(r=>r.s.map(s=>uid(r,s))));
let done=new Set(),area=all[0],active,only=false,paths=true,zoom=1,x=0,y=0,scale,drag;
try{done=new Set(JSON.parse(localStorage.getItem(key)||'[]').filter(id=>ids.has(id)));area=all.find(r=>r.n===localStorage.getItem(key+'region'))||area}catch{$('save').textContent='저장소 확인 필요'}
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
 tip.hidden=true;active=s;if(center){zoom=Math.max(zoom,5);x=s[0];y=s[1];draw()}else pins();
 list();$('list').scrollTop=0;
}
function list(){
 const el=$('list'),n=count(area),total=area.s.length;
 el.innerHTML='<h2>'+area.n+'</h2><div class="row">모코코 씨앗 <b>'+n+' / '+total+'</b></div><progress value="'+n+'" max="'+total+'"></progress><h4>미수집 '+(total-n)+'개</h4>';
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
 const btn=button(parent,route?'':has(s)?'✓':i+1,()=>route?show():select(s,false),route?'path':(has(s)?'done ':'')+(active===s?'chosen':''));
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
 panel.innerHTML='<h2>수집 현황</h2><b>'+done.size+' / '+ids.size+'개</b> · 수록 지역 기준<progress value="'+done.size+'" max="'+ids.size+'"></progress>';
 for(const g of atlas){
 const rs=all.filter(r=>r.g===g),total=rs.reduce((v,r)=>v+r.s.length,0),n=rs.reduce((v,r)=>v+count(r),0);
 button(panel,g.n+'<small>'+n+' / '+total+'</small>',()=>{dialog.close();choose(rs.find(r=>count(r)<r.s.length)||rs[0])},'item')
 }dialog.showModal()
};
$('settings').onclick=()=>{
 panel.innerHTML='<h2>저장 및 백업</h2><p>이 브라우저에 자동 저장됩니다. 기기를 바꾸거나 브라우저 데이터를 지우기 전에 백업하세요.</p><button class="primary" id="export">수집 기록 내려받기</button><h4>백업 불러오기 · 기존 기록에 합치기</h4><input id="import" type="file" accept=".json"><p>번호를 누르면 상세 정보가 열립니다. 겹친 번호는 휠이나 ＋로 확대하세요. 주황색 표시는 통로와 상호작용 위치입니다. 주변 통로 안내는 거리 기준으로 표시됩니다.</p><p class="dim">구버전 지도 177개 지역 수록 · 페이튼 이후 대륙 등 미포함. 일부 위치와 조건은 현재 게임과 다를 수 있습니다.</p><a href="NOTICE.md">출처 · LostArkMap / MIT</a>';
 $('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify([...done])],{type:'application/json'}));a.download='mokoko.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)};
 $('import').onchange=async e=>{try{const entries=JSON.parse(await e.target.files[0].text());if(!Array.isArray(entries)||!entries.every(v=>ids.has(v)))throw Error();entries.forEach(v=>done.add(v));save();choose(area);dialog.close()}catch{alert('백업 파일을 확인하세요.')}};
 dialog.showModal()
};
choose(area);
