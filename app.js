{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const norm=s=>s.toLowerCase().replace(/\s/g,'');
// 용어 대조표: 영문, 한글, 위치, 설명, 링크
const G=[
["Add sub page", "하위 페이지 추가", "리포트 대화 상자", "1.a, 1.b처럼 하위 번호로 생성", "#td-opt"],
["Angle connection", "코너 연결", "연결 심벌 도구 모음", "선을 90도로 꺾는 심벌", "#conn-symbols"],
["Base point", "기준점", "심벌, 스탬프, 템플릿", "배치할 때 마우스에 붙는 점", "#symbol-library"],
["Based on potential", "전위 기준", "Connection Batch Definition", "접점을 지나도 번호가 같은 선번 규칙", "#line-number"],
["Based on signal", "신호 기준", "Connection Batch Definition", "접점을 지나면 번호가 바뀌는 선번 규칙", "#line-number"],
["Batch edit table", "테이블 편집", "오른쪽 클릭", "여러 심벌을 표로 고치기", "#object-tables"],
["Black Box", "블랙박스", "Design", "심벌이 없는 장치를 그리는 박스", "#boxes"],
["Branch properties", "분기 속성", "심벌 더블 클릭", "심벌의 태그와 속성을 편집하는 창", "#place-symbol"],
["Break point", "끊김점", "연결 심벌 도구 모음", "자동 연결을 끊는 심벌", "#auto-connect"],
["Cable core", "케이블 코어", "Connection Definition", "케이블 안의 심선", "#wire-cable"],
["Cable core", "케이블 심선", "Connection Definition", "케이블을 이루는 한 가닥", "#wire-cable"],
["Cable Definition", "케이블 정의", "Design", "여러 가닥을 케이블로 묶기", "#wire-cable"],
["Cable List", "케이블 개요", "Reports", "케이블 번호, 모델, 코어 구조를 정리한 표", "#all-reports"],
["Cloud Parts Library", "클라우드 부품 라이브러리", "Data Management", "서버에 저장된 부품 데이터", "#cloud-library"],
["Connect Point Batch-Definition", "연결점 일괄 정의", "Design", "연결점 번호를 한꺼번에 매기기", "#tag-batch"],
["Connection Batch-Definition", "연결 일괄 정의", "Design", "라인 번호를 한꺼번에 매기기", "#line-number"],
["Connection Definition", "연결 정의", "Design", "전선 번호, 색상, 굵기 지정", "#wire-cable"],
["Connection List", "연결 목록", "Reports", "모든 전기 연결의 번호와 양쪽 연결 대상을 정리한 표", "#all-reports"],
["Connection point", "연결점", "심벌, 스탬프", "연결선이 붙는 점", "#symbol-library"],
["Cross junction", "크로스 조인트", "연결 심벌 도구 모음", "교차 연결 심벌", "#conn-symbols"],
["Customized Report Templates", "사용자 리포트 템플릿", "Reports", "리포트 템플릿을 등록하고 관리하는 창", "#all-reports"],
["Data Management", "데이터 관리", "상단 탭", "부품, 심벌, 도곽, 스탬프 관리", "#ribbon-map"],
["Data Sync", "데이터 동기화", "SWORKS", "도면과 데이터를 수동으로 맞추기", "#finish"],
["Design", "설계", "상단 탭", "심벌, 연결선 등 회로도를 그리는 메뉴", "#ribbon-map"],
["Device properties", "디바이스 속성", "Branch properties 창", "부품의 번호, 모델, 제조사를 지정하는 창", "#pl-part"],
["Device tag", "디바이스 태그", "Branch properties", "K1처럼 디바이스를 구분하는 이름", "#project-code"],
["Device Tag Batch-Definition", "디바이스 태그 일괄 정의", "Design", "태그를 한꺼번에 매기고 바꾸기", "#tag-batch"],
["Device-connection diagram", "디바이스 연결 다이어그램", "Manufacturing Diagram", "현장 배선용 도면", "#device-diagram"],
["Export Excel file", "Excel 파일 내보내기", "Reports 탭 Export 영역", "리포트 데이터를 Excel로 저장하는 창", "#pl-excel"],
["Favorites", "즐겨찾기", "Symbol 창", "자주 쓰는 심벌을 모아 두는 곳", "#place-symbol"],
["Full device tag", "전체 디바이스 태그", "Branch properties", "기능과 위치까지 포함한 이름", "#project-code"],
["Function designation", "기능 지정", "페이지 내비게이터", "페이지를 기능별로 묶는 계층", "#project-code"],
["Go to graphic", "도면으로 이동", "내비게이터 오른쪽 클릭", "목록에서 도면 위치로 이동", "#navigators"],
["Insert mode", "삽입 방식", "붙여넣기, 템플릿", "태그를 유지하거나 증가시키는 설정", "#edit-symbol"],
["Interruption point", "중단점", "연결 심벌 도구 모음", "떨어진 곳을 전기적으로 잇는 심벌", "#interruption"],
["Jumper", "점퍼", "연결 심벌 도구 모음", "1대 3 연결 심벌", "#conn-symbols"],
["Jumper connection", "점퍼 연결", "단자 다이어그램 표", "단자끼리의 연결을 노란 선으로 표시하는 열", "#td-see"],
["Line", "연결", "Design", "연결선을 한 가닥씩 그리기", "#manual-line"],
["Local parts library", "로컬 부품 라이브러리", "Data Management", "내 컴퓨터에 저장된 부품 데이터", "#pl-part"],
["Location designation", "위치 지정", "페이지 내비게이터", "페이지를 설치 위치별로 묶는 계층", "#project-code"],
["Manufacturing Diagram", "제작 도면", "상단 탭", "배선도와 개요 다이어그램", "#ribbon-map"],
["Mounting Panel", "마운팅 패널", "Panel Layout Diagram", "부품을 붙이는 판", "#panel-layout"],
["Mounting Rail", "마운팅 레일", "Panel Layout Diagram", "부품을 끼우는 레일", "#panel-layout"],
["Multi-Line", "다중선", "Design", "연결선 여러 가닥을 한 번에 그리기", "#manual-line"],
["Multi-terminal device", "다중 단자 디바이스", "Data Management", "연결점이 많은 장치를 저장한 그림", "#multi-terminal"],
["New page", "새 페이지", "프로젝트 오른쪽 클릭", "프로젝트에 도면 페이지를 추가", "#new-page"],
["New Project", "새 프로젝트", "SWORKS", "프로젝트를 만드는 창", "#new-project"],
["Overview diagram", "개요 다이어그램", "Manufacturing Diagram", "부품 외형을 기준으로 한 결선 도면", "#overview-diagram"],
["Page properties", "페이지 속성", "페이지 오른쪽 클릭", "페이지 유형, 도곽, 표제란을 정하는 창", "#new-page"],
["Page type", "페이지 유형", "Page properties", "회로도, 표지, 패널 레이아웃 등의 구분", "#new-page"],
["Panel Layout Diagram", "패널 레이아웃 도면", "상단 탭", "제어반 안의 부품 배치", "#panel-layout"],
["Parts List", "부품 목록", "Reports", "디바이스별 모델, 명칭, 제조사, 부품 번호를 집계한 표", "#parts-list"],
["Place by transversal line", "가로지르기 선으로 배치", "단자 심벌 오른쪽 클릭", "연결선과 교차하는 지점마다 단자를 한 번에 배치", "#transversal-placement"],
["PLC addressing", "PLC 어드레싱", "Design", "PLC 주소를 한꺼번에 부여", "#plc-address"],
["PLC Box", "PLC 박스", "Design", "PLC를 그리는 박스", "#boxes"],
["Plot frame", "도곽", "Page properties", "도면 테두리와 구획", "#frame-library"],
["Plot Frame Library", "도곽 라이브러리", "Data Management", "도곽과 표제란을 만드는 곳", "#frame-library"],
["Potential Definition", "전위 정의", "Design", "전위 이름과 색 지정", "#potential"],
["Potential Tracking", "전위 추적", "Design", "이어진 전선 경로 표시", "#potential"],
["Project Designation Batch-Definition", "프로젝트 지정 일괄 정의", "Design", "기능과 위치를 한꺼번에 지정", "#project-code"],
["Project properties", "프로젝트 속성", "프로젝트 오른쪽 클릭", "이름과 작성자 정보를 고치는 창", "#new-project"],
["Quantity", "수량", "Symbol 창", "같은 심벌을 등간격으로 배치할 개수", "#batch-place"],
["Replace", "바꾸기", "Branch properties", "심벌 종류를 바꾸는 버튼", "#edit-symbol"],
["Report template", "리포트 템플릿", "리포트 대화 상자", "표의 열 구성과 양식을 정하는 서식", "#td-opt"],
["Reports", "리포트", "상단 탭", "목차, 부품 목록, 단자 다이어그램 등을 자동 생성하는 메뉴", "#all-reports"],
["Schematic Templates", "회로도 템플릿", "Design", "회로를 저장하고 다시 쓰는 기능", "#templates"],
["Schematics Check", "회로도 검사", "Design", "리포트 전에 오류 확인", "#schematics-check"],
["Stamp", "스탬프", "Data Management", "도면에 찍는 부품 그림", "#stamp-library"],
["Star shaped source", "스타 소스", "Interruption Point Edit", "한 곳에서 여러 곳으로 연결", "#interruption"],
["Start page", "시작 페이지 번호", "리포트 대화 상자", "리포트의 첫 페이지 번호", "#td-opt"],
["Structure Box", "구조 박스", "Design", "기능과 위치를 묶어 지정하는 박스", "#boxes"],
["Structure tag", "구조 식별자", "리포트 대화 상자", "페이지 트리에서 리포트가 놓일 위치", "#td-opt"],
["Style", "스타일", "Branch properties", "심벌의 방향 번호 1~8", "#edit-symbol"],
["Summarized Parts List", "부품 집계 목록", "Reports", "같은 부품을 묶어 수량을 집계한 표. 구매용", "#parts-list"],
["SWORKS", "프로젝트", "상단 탭", "프로젝트 생성, 열기, 설정, 인쇄", "#ribbon-map"],
["Symbol", "심벌", "Design", "차단기, 모터, 단자 등을 골라 배치하는 창", "#place-symbol"],
["Symbol Library", "심벌 라이브러리", "Data Management", "심벌을 만들고 고치는 곳", "#symbol-library"],
["Synchronous selection", "동기 선택", "심벌 오른쪽 클릭", "도면에서 목록 위치로 이동", "#navigators"],
["T-node", "T-노드", "연결 심벌 도구 모음", "선이 갈라지는 심벌", "#conn-symbols"],
["Table of Contents", "목차", "Reports", "프로젝트의 모든 도면 페이지를 정리한 표", "#all-reports"],
["Terminal Diagram", "단자 다이어그램", "Reports", "단자의 연결 관계를 표로 정리한 도면", "#terminal-diagram"],
["Terminal-strips navigator", "단자대 내비게이터", "내비게이터", "단자대를 한눈에 보고 일괄 편집하는 창", "#tp-num"],
["Terminals and plugs", "단자와 플러그", "Symbol 창", "단자 심벌이 모여 있는 분류", "#place-symbol"],
["Title block", "표제란", "Page properties", "도면 이름, 작성자 등을 적는 칸", "#frame-library"],
["Update Connections", "연결 업데이트", "Reports", "도면의 연결 정보를 동기화. 리포트 생성 전에 실행", "#td-sync"],
["Variant", "스타일", "Symbol 창", "심벌의 방향과 모양", "#edit-symbol"],
["Wire Duct", "배선 덕트", "Panel Layout Diagram", "전선이 지나는 덕트", "#panel-layout"]];
const R=[];for(const m of[1,2])['U','V','W'].forEach((p,i)=>R.push([`F${m}:${i*2+2}`,(m-1)*3+i+1,`M${m}:${p}1`]));
const circ=has=>{let s='';for(const m of[1,2]){const c=m===1?120:330;s+=`<text x="${c-95}" y="82">F${m}</text><text x="${c-95}" y="322">M${m}</text><path class="ln" stroke-dasharray="5 4" d="M${c-60} 78H${c+40}"/>`;
[0,1,2].forEach(i=>{const x=c-50+i*50,n=(m-1)*3+i+1;s+=`<path class="ln" d="M${x} 18V52M${x} 104L${x-15} 58M${x-5} 47l10 10M${x+5} 47l-10 10"/><path class="ln" data-k="${n}" d="M${x} 104V${i===1?272:262}${i===1?'':`L${c+(i-1)*30} 288`}"/><text x="${x+6}" y="124" style="font-size:13px">${i*2+2}</text>${has(x)?`<g class="tm" data-k="${n}" tabindex="0" role="button" aria-label="단자 X1:${n}"><rect x="${x-18}" y="160" width="36" height="44" rx="4"/><text x="${x}" y="188" text-anchor="middle">${n}</text></g>`:''}<text x="${x+6}" y="250" style="font-size:13px">${'UVW'[i]}1</text>`});
s+=`<circle class="ln" cx="${c}" cy="318" r="46" style="fill:var(--bg)"/><text x="${c}" y="327" text-anchor="middle" style="font-size:26px">M</text>`}return s};
$('#cs').innerHTML=`<text x="6" y="188">X1</text>`+circ(()=>true);
const cut=()=>{const e=+$('#tr').value,X=[70,120,170,280,330,380];$('#tv').innerHTML=`<path class="cut" d="M40 182H${e}"/>`+circ(x=>x<=e).replace(/ tabindex="0" role="button"/g,'')+`<circle cx="${e}" cy="182" r="6" fill="var(--red)"/>`;$('#tn').textContent=X.filter(x=>x<=e).length};$('#tr').addEventListener('input',cut);cut();
const P=[['F1','DB-32','차단기','A사','1001'],['F2','DB-32','차단기','A사','1001'],['F3','DB-32','차단기','A사','1001'],['K1','DC-18','접촉기','B사','2040'],['K2','DC-18','접촉기','B사','2040'],['H1','DL-24','표시등','C사','3100']],on=new Set(['F1','F2','F3','K1','K2']);
let bt=0;const tab=b=>{bt=b;const g=new Map;for(const x of P)if(on.has(x[0]))g.set(x[1],[...(g.get(x[1])||[]),x]);const H=b?['부품 번호','모델','명칭','수량','제조사']:['디바이스','모델','명칭','수량','제조사','부품 번호'],W=b?[...g.values()].map(a=>[a[0][4],a[0][1],a[0][2],a.length,a[0][3]]):P.map(x=>on.has(x[0])?[x[0],x[1],x[2],1,x[3],x[4]]:[x[0],'',x[2],1,'','']);$('#pt').innerHTML=`<thead><tr>${H.map(h=>`<th>${h}</th>`).join('')}</tr></thead><tbody>${W.map(w=>`<tr>${w.map(c=>c===''?'<td class="no">미선정</td>':`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody>`;const no=P.filter(x=>!on.has(x[0])).map(x=>x[0]).join(', ');$('#pd').textContent=b?(no?`부품을 선정하지 않은 ${no}: 집계에서 빠집니다. 이대로 발주하면 부품이 누락됩니다.`:'모든 부품이 집계되었습니다. 같은 부품끼리 묶여 있어 발주 자료로 쓰기 좋습니다.'):(no?`부품을 선정하지 않은 ${no}: 목록에는 나오지만 모델과 제조사가 비어 있습니다.`:'모든 디바이스에 부품이 선정되었습니다. 이제 부품 집계 목록을 확인해 보십시오.');$$('#pk button').forEach(e=>e.setAttribute('aria-pressed',on.has(e.textContent)));$('#b1').setAttribute('aria-pressed',!b);$('#b2').setAttribute('aria-pressed',!!b)};$('#b1').addEventListener('click',()=>tab(0));$('#b2').addEventListener('click',()=>tab(1));$('#pk').insertAdjacentHTML('beforeend',P.map(x=>`<button>${x[0]}</button>`).join(''));$('#pk').addEventListener('click',e=>{const k=e.target.closest('button')?.textContent;if(k){on.has(k)?on.delete(k):on.add(k);tab(bt)}});tab(0);
$('#rt tbody').innerHTML=R.map(r=>`<tr data-k="${r[1]}"><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');
const pick=k=>$$('#d1 [data-k]').forEach(e=>e.classList.toggle('on',e.dataset.k===k));pick('2');
const dm=$('#d1');dm.addEventListener('click',e=>{const t=e.target.closest('[data-k]');if(t)pick(t.dataset.k)});dm.addEventListener('keydown',e=>{const t=e.target.closest('.tm');if(t&&/^( |Enter)$/.test(e.key)){e.preventDefault();pick(t.dataset.k)}});
const sq=(n,m=0)=>Array.from({length:Math.max(n,m)},(_,i)=>`<span${i<n?'':' class="miss"'}>${i+1}</span>`).join('');
let Y=[8,6,6];const syn=()=>{const[a,b,c]=Y;$('#y1').innerHTML=sq(a);$('#y2').innerHTML=sq(b,a);$('#y3').innerHTML=sq(c,a);$('#ym').textContent=c===a?`회로도와 표가 모두 단자 ${a}개로 일치합니다.`:b===a?'도면 데이터가 최신입니다. 이제 표를 다시 생성하면 됩니다.':`회로도의 단자 ${a}개 중 ${a-c}개가 표에 없습니다. Update Connections부터 실행하십시오.`;$('#ya').disabled=a>=12;$('#yu').className=b<a?'go':'';$('#yr').className=b===a&&c<a?'go':''};
const yb=(i,f)=>$(i).addEventListener('click',()=>{f();syn()});yb('#ya',()=>{if(Y[0]<12)Y[0]++});yb('#yu',()=>Y[1]=Y[0]);yb('#yr',()=>Y[2]=Y[1]);yb('#yz',()=>Y=[8,6,6]);syn();
const live=(ids,f)=>{ids.forEach(i=>$(i).addEventListener('input',f));f()};
live(['#gs','#gq','#gb'],()=>{const a=$('#gs').value,n=+$('#gq').value,b=$('#gb').checked;$('#gqo').textContent=n+'장';$('#gp').innerHTML=Array.from({length:n},(_,i)=>`<span>${b?(i?a+'.'+String.fromCharCode(96+i):a):a==='A'?String.fromCharCode(65+i):+a+i}</span>`).join('')});
const tm=(x,y,t,k)=>`<rect x="${x-19}" y="${y-22}" width="38" height="44" rx="4" fill="${k?'var(--dk)':'var(--yel)'}"${k?' stroke="var(--ink)" stroke-width="2"':''}/><text x="${x}" y="${y+6}" text-anchor="middle" style="font-size:20px;fill:${k?'#fff':'#231c18'}">${t}</text>`;
live(['#hr'],()=>{const h=+$('#hr').value,y=60+h*12;$('#hro').textContent=h?h+'칸':'없음';let o=`<path class="cut" d="M90 60H${h?300:620}"/>`+(h?`<path class="cut" d="M390 ${y}H620"/>`:'')+'<text x="40" y="66" style="font-size:20px">X1</text>'+(h?`<text x="350" y="${y+6}" style="font-size:20px">X2</text>`:'');for(let i=0;i<6;i++)o+=i<3?tm(120+i*75,60,i+1):tm(420+(i-3)*75,y,h?i-2:i+1);$('#hv').innerHTML=o;$('#hm').textContent=h?'높이가 달라 X1과 X2로 나뉘고, X2의 번호는 1부터 다시 시작합니다.':'높이가 같아 하나의 단자대 X1로 묶이고, 번호가 1부터 6까지 이어집니다.'});
live(['#n1','#n2'],()=>{const a=+$('#n1').value,b=+$('#n2').value;$('#n1o').textContent=a;$('#n2o').textContent=b;$('#ns').innerHTML=Array.from({length:8},(_,i)=>`<span>${a+i*b}</span>`).join('')});
live(['#eq','#eg'],()=>{const n=+$('#eq').value,g=+$('#eg').value;$('#eqo').textContent=n+'개';$('#ego').textContent=g+'칸';const d=44+g*6;let o='';for(let i=0;i<n;i++)o+=tm(45+i*d,65,i+1,i<2);$('#ev').innerHTML=o;$('#em').textContent=n>2?`2번 클릭으로 ${n}개가 놓였습니다. ${n-2}개는 자동으로 배치되었습니다.`:'직접 클릭한 2개만 놓였습니다. 수량을 늘려 보십시오.'});
// 체험 화면. sim(이름, 조절 항목, 그리기, 누르기, 처음 상태)
let uid=0;
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rg=(k,l,a,b,v,u='')=>({k,l,t:'r',a,b,v,u}),se=(k,l,o,v=0)=>({k,l,t:'s',o,v}),tx=(k,l,v,m=24)=>({k,l,t:'t',v,m}),ck=(k,l,v=false)=>({k,l,t:'c',v});
function sim(name,ctl,draw,act,st={}){
  const root=document.querySelector(`[data-sim="${name}"]`);if(!root)return;
  const el={},box=document.createElement('div');
  box.innerHTML='<div class="so"></div><p class="msg" aria-live="polite"></p>'+(ctl.length?'<div class="cts">'+ctl.map(c=>{const i=c.id='s'+(++uid);
    return c.t==='c'?`<label class="ck"><input type="checkbox" id="${i}"${c.v?' checked':''}><span>${c.l}</span></label>`:
    `<div class="ctl"><label for="${i}">${c.l}</label>${c.t==='r'?`<output id="${i}o" for="${i}"></output><input id="${i}" type="range" min="${c.a}" max="${c.b}" value="${c.v}">`:c.t==='s'?`<select id="${i}">${c.o.map((o,n)=>`<option value="${n}"${n===c.v?' selected':''}>${o}</option>`).join('')}</select>`:`<input id="${i}" type="text" autocomplete="off" maxlength="${c.m}" value="${c.v}">`}</div>`}).join('')+'</div>':'');
  root.append(...box.childNodes);
  const out=root.querySelector('.so'),msg=root.querySelector('.msg');ctl.forEach(c=>el[c.k]=document.getElementById(c.id));
  const val=()=>Object.fromEntries(ctl.map(c=>[c.k,c.t==='c'?el[c.k].checked:c.t==='t'?el[c.k].value:+el[c.k].value]));
  const go=()=>{const v=val();ctl.forEach(c=>{if(c.t==='r')document.getElementById(c.id+'o').textContent=v[c.k]+c.u});const f=document.activeElement?.closest?.('.so')===out?document.activeElement.dataset.a:null;const[h,m]=draw(v,st);out.innerHTML=h;msg.textContent=m||'';msg.hidden=!m;if(f)out.querySelector(`[data-a="${CSS.escape(f)}"]`)?.focus()};
  ctl.forEach(c=>el[c.k].addEventListener('input',go));
  if(act){const hit=e=>{const a=e.target.closest('[data-a]');if(a&&out.contains(a)){act(a.dataset.a,st,val());go()}};out.addEventListener('click',hit);out.addEventListener('keydown',e=>{if(/^(Enter| )$/.test(e.key)&&e.target.closest('g[data-a]')){e.preventDefault();hit(e)}})}
  go();
}
const svg=(w,h,s,l='')=>`<svg viewBox="0 0 ${w} ${h}" role="${/data-a/.test(s)?'group':'img'}" aria-label="${l}">${s}</svg>`;
const T=(x,y,t,o='')=>`<text x="${x}" y="${y}" ${o}>${t}</text>`,L=(d,c='ln')=>`<path class="${c}" d="${d}"/>`,mid='text-anchor="middle"';
const brk=(x,y,t,c='')=>`<g class="${c}">${L(`M${x} ${y-40}V${y-14}M${x} ${y+40}V${y+16}L${x-14} ${y-12}M${x-5} ${y-19}l10 10M${x+5} ${y-19}l-10 10`)}${t?T(x-52,y+6,t):''}</g>`;
const coil=(x,y,t,c='')=>`<g class="${c}">${L(`M${x} ${y-34}V${y-15}M${x} ${y+15}V${y+34}`)}<rect class="dv" x="${x-28}" y="${y-15}" width="56" height="30"/>${t?T(x-60,y+6,t,'text-anchor="end"'):''}</g>`;
const btns=a=>'<div class="bts">'+a.map(([k,l,c])=>`<button type="button" data-a="${k}"${c?` class="${c}"`:''}>${l}</button>`).join('')+'</div>';
const tbl=(h,r)=>`<div class="scroll"><table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(w=>`<tr>${w.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const row=(l,h)=>`<div class="rw"><b>${l}</b><div class="sqs">${h}</div></div>`,sp=(t,c='')=>`<span${c?` class="${c}"`:''}>${t}</span>`;
const num=i=>'ABCDEFGHIJ'[i];

/* 1단계 */
const SC=[['리본','기능을 고르는 곳입니다. SWORKS, Design, Reports 등의 탭으로 나뉘어 있습니다.',10,10,620,52],['내비게이터','페이지, 디바이스, PLC, 연결을 트리로 보여 줍니다. 더블 클릭하면 페이지가 열립니다.',10,70,150,190],['미리 보기','내비게이터에서 고른 항목의 그림을 보여 줍니다.',10,268,150,80],['도면 공간','회로도와 리포트를 그리고 보는 곳입니다.',168,70,410,278],['연결 심벌','코너, T-노드, 중단점, 끊김점을 꺼냅니다. 원하는 곳으로 옮길 수 있습니다.',586,70,44,278],['상태 도구 모음','스냅, 그리드, 직교를 켜고 끕니다.',10,356,620,34]];
sim('screen',[],(v,s)=>[svg(640,400,SC.map((c,i)=>`<g data-a="${i}" tabindex="0" role="button" aria-label="${c[0]}" class="hot${s.i===i?' on':''}"><rect x="${c[2]}" y="${c[3]}" width="${c[4]}" height="${c[5]}" rx="4"/>${i===4?`<text transform="translate(${c[2]+17} ${c[3]+c[5]/2}) rotate(90)" ${mid}>${c[0]}</text>`:T(c[2]+c[4]/2,c[3]+c[5]/2+6,c[0],mid)}</g>`).join('')),SC[s.i][0]+': '+SC[s.i][1]],(a,s)=>s.i=+a,{i:3});
sim('projname',[tx('n','Project Name','CONTROL_PANEL_01')],v=>{const n=v.n.trim(),b=[...new Set(n.match(/[.?*<>|:]/g)||[])];return[row('만들어지는 파일',n&&!b.length?[n+'.swPro',n+'.db'].map(f=>sp(esc(f))).join('')+sp('페이지.dwg','miss'):sp('만들 수 없음','miss')),!n?'이름을 입력하십시오.':b.length?`쓸 수 없는 문자가 있습니다: ${b.join(' ')}`:'사용할 수 있는 이름입니다. dwg 파일은 페이지를 추가할 때마다 하나씩 생깁니다.']});
sim('pagename',[tx('f','기능 지정 (=)','01'),tx('l','위치 지정 (+)','71A1'),tx('d','문서 유형 (&)',''),tx('p','페이지 이름','1')],v=>{const f=esc(v.f.trim()),l=esc(v.l.trim()),d=esc(v.d.trim()),p=esc(v.p.trim());return[`<p class="big">${(f?'='+f:'')+(l?'+'+l:'')+(d?'&amp;'+d:'')+(f||l||d?'-':'')+(p||'?')}</p>`,p?(f||l||d?'내비게이터에서 기능, 위치, 문서 유형 순서로 폴더가 나뉘어 정리됩니다.':'페이지 이름만으로도 만들 수 있습니다.'):'페이지 이름은 반드시 입력해야 합니다.']});
sim('rotate',[],(v,s)=>{const ok=s.r%2===0;return[svg(640,300,`<g transform="rotate(${s.r*90} 320 100)">${brk(320,100,'')}</g>`+(ok?L('M320 140V206','ln on'):'')+coil(320,240,'K1')+T(250,106,'F1','text-anchor="end"'))+btns([['t','Tab 키 누르기','go']]),ok?'연결점이 위아래로 놓여 K1과 자동으로 연결됩니다.':'연결점이 옆을 향하고 있어 K1과 연결되지 않습니다. Tab 키를 한 번 더 누르십시오.']},(a,s)=>s.r=(s.r+1)%4,{r:1});
sim('autoconn',[rg('x','모터의 좌우 위치',-6,6,-3,'칸')],v=>{const d=v.x*20,X=[270,310,350],P=X.map(x=>x+d);let o='',n=0;X.forEach((x,i)=>{o+=brk(x,60,'')+T(x+7,98,i*2+2,'style="font-size:12px"');const j=P.indexOf(x);if(j>=0){n++;o+=L(`M${x} 100V206`,'ln on')}o+=L(`M${P[i]} 206V${i===1?222:216}${i===1?'':`L${P[1]+(i-1)*27} 234`}`)});o+=`<circle class="dv" cx="${P[1]}" cy="264" r="42"/>`+T(P[1],273,'M',mid+' style="font-size:26px"')+T(190,66,'F1')+T(P[0]-38,214,'M1','text-anchor="end"')+L('M250 60H350','ln ds');return[svg(640,320,o),n===3?'연결점 3개의 줄이 모두 맞아 연결선 3가닥이 자동으로 생겼습니다.':n?`${n}가닥만 이어졌습니다. 한 칸씩 밀려 다른 상과 연결되었으니 위치를 바로잡으십시오.`:'줄이 맞지 않아 연결선이 생기지 않습니다.']});
sim('breakpt',[ck('b','끊김점 놓기')],v=>[svg(640,290,brk(320,50,'F5')+coil(320,240,'K1')+(v.b?L('M320 90V130M320 166V206','ln ds')+`<circle cx="320" cy="148" r="8" fill="var(--yel)"/>`:L('M320 90V206','ln on'))),v.b?'끊김점 때문에 두 심벌이 연결되지 않습니다.':'줄이 맞아 자동으로 연결된 상태입니다.']);

/* 2단계 */
sim('multiline',[se('d','방향',['Horizontal line','Vertical line']),rg('q','Quantity',1,10,6,'가닥'),rg('g','Spacing',1,4,2,'칸')],v=>{let o='';for(let i=0;i<v.q;i++){const k=i*v.g*6;o+=v.d?L(`M${300+k} 20V${280-k}H620`,'ln on'):L(`M20 ${30+k}H${340-k}V290`,'ln on')}return[svg(640,300,o),`두 번 클릭으로 ${v.q}가닥이 같은 간격으로 꺾여 그려집니다.`]});
const CS=[['코너 연결','90°로 꺾을 때 씁니다. 네 방향이 있습니다.','M320 60V150H520'],['T-노드','한 선에서 갈라질 때 씁니다. 타깃의 순서를 정할 수 있습니다.','M120 150H520M300 150L320 172V250'],['점퍼','한 점에서 세 방향으로 나눌 때(1:3) 씁니다.','M120 150H520M320 50V128L340 150M320 172V250M320 128L300 150M320 172L300 150'],['크로스 조인트','네 방향의 선이 교차해 이어질 때 씁니다.','M120 150H300L320 172V250M320 50V128L340 150H520'],['중단점','다른 곳이나 다른 페이지로 이어질 때 씁니다. 같은 태그끼리 연결됩니다.','M120 150H400'],['끊김점','자동 연결을 끊을 때 씁니다.','M120 150H290M350 150H520']];
sim('connsym',[],(v,s)=>[btns(CS.map((c,i)=>[i,c[0],s.i===i?'go':'']))+svg(640,290,L(CS[s.i][2],'ln on')+(s.i===4?'<path d="M400 132l34 18-34 18z" fill="var(--yel)"/>'+T(446,156,'L11 /2.A3'):s.i===5?'<circle cx="320" cy="150" r="8" fill="var(--yel)"/>':'')),CS[s.i][0]+': '+CS[s.i][1]],(a,s)=>s.i=+a,{i:1});
sim('tnode',[se('o','타깃 순서',['1. 왼쪽  2. 오른쪽','1. 오른쪽  2. 왼쪽','1. 오른쪽  2. 아래쪽','1. 왼쪽  2. 아래쪽'])],v=>{const p={왼쪽:[110,150],오른쪽:[530,150],아래쪽:[320,262]},o=[['왼쪽','오른쪽'],['오른쪽','왼쪽'],['오른쪽','아래쪽'],['왼쪽','아래쪽']][v.o],src=['왼쪽','오른쪽','아래쪽'].find(k=>!o.includes(k)),S=p[src],A=p[o[0]],B=p[o[1]];return[svg(640,300,L(`M${S[0]} ${S[1]}L${A[0]} ${A[1]}`,'ln on')+L(`M${A[0]} ${A[1]}L${B[0]} ${B[1]}`,'ln ds')+[[S,'소스'],[A,'타깃 1'],[B,'타깃 2']].map(([q,t],i)=>`<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="${i?'var(--yel)':'var(--ink)'}"/>`+T(q[0],q[1]-18,t,mid)).join('')),`전선이 소스(${src})에서 ${o[0]}을 먼저 거쳐 ${o[1]}으로 이어집니다.`]});
sim('interrupt',[se('m','방식',['쌍 중단점 (1:1)','스타 중단점 (1:여러 개)']),rg('n','중단점 개수',2,6,4,'개')],v=>{const c=[[120,150],[320,50],[520,90],[540,220],[320,260],[200,60]],a=(p,t,k)=>`<path d="M${p[0]-14} ${p[1]-13}l28 13-28 13z" fill="${k?'var(--ink)':'var(--yel)'}"/>`+T(p[0]+20,p[1]+6,t);let o='',m;if(v.m){for(let i=1;i<v.n;i++)o+=L(`M${c[0]}L${c[i]}`,'ln ds');m=`기준점 하나가 나머지 ${v.n-1}곳과 모두 연결됩니다.`}else{for(let i=0;i+1<v.n;i+=2)o+=L(`M${c[i]}L${c[i+1]}`,'ln ds');m=v.n%2?`페이지 순서대로 두 개씩 짝을 이룹니다. 마지막 1개는 상대가 없습니다.`:`페이지 순서대로 두 개씩 짝을 이루어 ${v.n/2}쌍이 됩니다.`}for(let i=0;i<v.n;i++)o+=a(c[i],'L11',v.m&&!i);return[svg(640,300,o),m]});
sim('wiredef',[tx('n','Connection designation','L81'),se('c','Color',['GY (회색)','BK (검정)','RD (빨강)','BU (파랑)','GNYE (녹황)']),se('s','Cross-section',['0.5','0.75','1.5','2.5','4'],1)],v=>{const C=['GY','BK','RD','BU','GNYE'][v.c],h=['#8a8f94','var(--ink)','#d0342c','#2468c8','#3c9a3c'][v.c],w=[.5,.75,1.5,2.5,4][v.s];return[svg(640,200,`<path d="M60 110H580" stroke="${h}" stroke-width="${3+w*2}" fill="none"/>${v.c===4?'<path d="M60 110H580" stroke="#f2d024" stroke-width="'+(1+w)+'" stroke-dasharray="16 16" fill="none"/>':''}`+L('M300 124l24-28')+T(320,70,esc(v.n)||'(번호 없음)',mid+' style="font-size:22px"')+T(320,160,`${C} ${w}`,mid)),`전선 번호 ${v.n||'없음'}, 색상 ${C}, 단면적 ${w} mm²로 정의됩니다. 이 정보는 연결 목록에도 나타납니다.`]});
sim('cabledef',[rg('x','가로지르는 선의 길이',1,6,3)],v=>{let o='';for(let i=0;i<6;i++){const x=90+i*70,on=i<v.x;o+=L(`M${x} 20V210`,on?'ln on':'ln')+T(x,234,'L'+(i+1),mid)+(on?L(`M${x-10} 126l20-22`):'')}o+=`<path class="cut" style="stroke-dasharray:none" d="M60 115H${105+(v.x-1)*70}"/>`+T(500,100,'W02')+T(500,124,'GPSL')+T(500,148,'10X1.5');return[svg(640,250,o),`L1부터 L${v.x}까지 ${v.x}가닥이 케이블 W02로 묶입니다.`]});
const BX=[['블랙박스','var(--ink)','디바이스 연결점'],['PLC 박스','#b04fd8','PLC 연결점'],['구조 박스','#12a3a3','디바이스']];
sim('boxes',[],(v,s)=>{const b=BX[s.t];let i='';if(s.i==='conn'||(s.t===2&&s.i==='dev'))for(let k=0;k<4;k++)i+=s.t===2?coil(190+k*90,150,''):`<circle class="dv" cx="${190+k*90}" cy="150" r="13"/>`+L(`M${190+k*90} 137V96`)+T(190+k*90,186,k+1,mid);const M={'':`${b[0]}입니다. 아래 버튼을 눌러 무엇이 가능한지 확인하십시오.`,term:s.t===2?'구조 박스는 묶는 역할만 하므로, 안에 든 단자에도 새 기능과 위치가 부여됩니다.':`넣을 수 없습니다. ${b[0]} 안에는 단자와 단자대를 놓을 수 없으니 ${b[2]}을 쓰십시오.`,conn:s.t===2?'구조 박스 자체는 디바이스가 아니므로 연결점을 갖지 않습니다.':`${b[2]}을 넣어 배선할 자리를 표현합니다.`,part:s.t===2?'할 수 없습니다. 구조 박스는 디바이스가 아니어서 태그도 부품도 지정할 수 없습니다.':'할 수 있습니다. 박스를 더블 클릭하고 Device Properties에서 부품을 고릅니다.'};if(s.t===2&&s.i==='conn')i='';return[btns(BX.map((x,k)=>['b'+k,x[0],s.t===k?'go':'']))+svg(640,250,`<rect x="120" y="60" width="400" height="150" fill="none" stroke="${b[1]}" stroke-width="3" stroke-dasharray="16 9"/>`+T(120,46,['-U3','-A1','=01+71A1'][s.t])+i)+btns([['term','단자 넣기'],['conn','연결점 넣기'],['part','부품 선정하기']]),M[s.i]]},(a,s)=>{if(a[0]==='b')s.t=+a[1],s.i='';else s.i=a},{t:0,i:'conn'});
const PT=[['1001','DB-32','차단기','A사'],['1002','DB-50','차단기','A사'],['1101','DB-32N','누전 차단기','C사'],['2040','DC-18','접촉기','B사'],['2041','DC-32','접촉기','B사'],['2210','TR-18','과부하 계전기','B사'],['3100','DL-24','표시등','C사'],['4005','PS-24-5','전원 장치','D사']];
sim('partsearch',[tx('q','검색어','차단기')],v=>{const k=norm(v.q),f=PT.filter(p=>norm(p.join('|')).includes(k));return[tbl(['부품 번호','모델','명칭','제조사'],f.length?f:[['–','–','–','–']]),f.length?`${f.length}개를 찾았습니다. 실제 화면에서는 더블 클릭하면 선정됩니다.`:'찾은 부품이 없습니다. 검색어를 줄여 보십시오.']});
const inc=(v,n)=>['K','F','M'].map(c=>c+(v?n:1));
sim('paste',[se('m','Insert mode',['Remain unchanged (그대로)','Increase according to the rules (규칙대로 증가)'],1),rg('n','붙여 넣는 횟수',1,5,3,'번')],v=>{let o='';for(let i=0;i<=v.n;i++)o+=coil(100+i*100,90,'')+T(100+i*100,40,'K'+(v.m?i+1:1),mid+(i?'':' style="fill:var(--red)"'));return[svg(640,150,o),v.m?`K1을 원본으로 K2부터 K${v.n+1}까지 차례로 만들어집니다.`:'모두 K1입니다. 같은 디바이스의 다른 부분을 그릴 때만 이 방식을 쓰십시오.']});
sim('variant',[rg('s','Style',1,8,1)],v=>{const r=(v.s-1)%4*90,f=v.s>4?-1:1;return[svg(640,230,`<g transform="translate(320 115) scale(${f} 1) rotate(${r})">${L('M0 -80V-20M0 80V26L-24 -18M0 -20l14 0v-14l14 0')}<text x="12" y="-62">1</text><text x="12" y="76">2</text></g>`),`${r?r+'° 회전':'기본 방향'}${f<0?' + 좌우 대칭':''}입니다. 실제 번호와 방향의 대응은 심벌마다 다를 수 있습니다.`]});
sim('shiftdrag',[rg('a','선의 기울기',-3,3,0)],v=>{let o='';const y=i=>170+v.a*(i-2.5)*13;for(let i=0;i<6;i++){const x=100+i*85;o+=L(`M${x} 20V34L${x-12} 36M${x} 34`)+L(`M${x-12} 30L${x} 60V${y(i)}`,'ln on')+T(x+10,34,'K'+(i+1),'style="font-size:13px"')+`<path d="M${x-10} ${y(i)}h20l-10 20z" fill="var(--yel)"/>`}o+=`<path class="cut" d="M50 ${y(-.6)}L575 ${y(5.6)}"/>`;return[svg(640,300,o),v.a?'비스듬히 그으면 심벌이 계단처럼 놓입니다. 코너 심벌을 붙일 때 선이 겹치지 않아 편리합니다.':'수평으로 그으면 심벌 6개가 한 줄로 놓입니다.']});
sim('template',[rg('n','불러오는 횟수',1,4,3,'번'),se('m','태그 방식',['Remain unchanged (그대로)','Increase according to the rules (규칙대로 증가)'],1)],v=>{let o='';for(let i=0;i<v.n;i++){const x=90+i*150,t=inc(v.m,i+1);o+=brk(x,70,'')+L(`M${x} 110V146M${x} 194V170L${x-14} 146M${x} 194V214`)+`<circle class="dv" cx="${x}" cy="244" r="28"/>`+T(x,250,'M',mid)+T(x+20,76,t[1])+T(x+20,166,t[0])+T(x+36,250,t[2])}return[svg(640,290,o),v.m?`디바이스 ${v.n*3}개가 배치되고 태그가 겹치지 않게 매겨집니다.`:v.n>1?'모든 회로의 태그가 같아 서로 다른 디바이스로 구분되지 않습니다. 규칙대로 증가를 고르십시오.':'저장한 태그 그대로 들어옵니다.']});
const NV=[['F1','차단기'],['F2','차단기'],['K1','접촉기'],['K2','접촉기']];
sim('navsync',[],(v,s)=>[`<div class="two"><div class="tree"><b>+71A1</b>${NV.map((d,i)=>`<button type="button" data-a="${i}"${s.i===i?' class="on"':''}>-${d[0]} ${d[1]}</button>`).join('')}</div>${svg(400,300,NV.map((d,i)=>{const x=i%2?290:130,y=i<2?80:220;return`<g data-a="${i}" tabindex="0" role="button" aria-label="${d[0]}" class="pickd${s.i===i?' on':''}"><rect x="${x-80}" y="${y-54}" width="130" height="108" rx="6"/>${i<2?brk(x,y,d[0]):coil(x,y,'')+T(x-68,y-34,d[0])}</g>`}).join(''))}</div>`,`${NV[s.i][0]}: 목록과 도면에서 동시에 표시됩니다. 실제 화면에서는 Go to graphic과 Synchronous selection을 사용합니다.`],(a,s)=>s.i=+a,{i:2});
sim('tablefill',[tx('t','Function text','냉각 펌프')],(v,s)=>[tbl(['디바이스','모델','Function text'],['K1','K2','K3','K4'].map((d,i)=>[d,'DC-18',esc(s.r[i])||'<i>비어 있음</i>']))+btns([['one','첫 줄에만'],['all','열 전체에','go'],['num','번호를 붙여서'],['x','지우기']]),s.r.every(Boolean)?'네 줄이 모두 채워졌습니다. 심벌을 하나씩 열 때보다 훨씬 빠릅니다.':'아직 비어 있는 줄이 있습니다.'],(a,s,v)=>{s.r=s.r.map((x,i)=>a==='x'?'':a==='one'?(i?x:v.t):a==='num'?v.t+' '+(i+1):v.t)},{r:['','','','']});

const trm=(x,y,n)=>`<circle class="dv" cx="${x}" cy="${y}" r="13"/>`+L(`M${x} ${y+13}V${y+50}`)+T(x+10,y+40,n);
sim('termrow',[rg('y','두 번째 묶음의 높이',-2,2,1,'칸')],v=>{const y=130+v.y*34,s=!v.y;let o=T(86,136,'X2','text-anchor="end" style="font-size:20px"');[1,2,3].forEach((n,i)=>{o+=trm(120+i*70,130,n)+trm(390+i*70,y,s?n+3:n)});o+=s?L('M120 100H530','ln ds'):T(356,y+6,'X3','text-anchor="end" style="font-size:20px;fill:var(--red)"');return[svg(640,270,o),s?'같은 줄이므로 단자대 X2에 이어지고 번호도 4, 5, 6으로 계속됩니다.':'줄이 달라 새 단자대 X3이 만들어지고 번호가 1부터 다시 시작합니다.']});
sim('termedit',[rg('s','Terminal number (시작 번호)',1,50,1),rg('i','Increment (증분)',1,10,2)],v=>{let o=T(56,96,'X1','text-anchor="end" style="font-size:20px"');for(let i=0;i<6;i++)o+=trm(90+i*95,90,v.s+i*v.i);return[svg(640,180,o),`${v.s}번부터 ${v.i}씩 늘어나 마지막 단자는 ${v.s+5*v.i}번이 됩니다.`]});

/* 3단계 */
const TG=['K1','K2','K3','KA1','F1','F2'];
sim('tagbatch',[se('m','방식',['Replace (바꾸기)','Add prefix (앞에 붙이기)','Add suffix (뒤에 붙이기)','Tail increment (끝 번호 더하기)']),tx('o','Old string (바꾸기에서만 사용)','K'),tx('n','New string 또는 더할 값','KM')],v=>{const f=t=>v.m===0?(v.o?t.split(v.o).join(v.n):t):v.m===1?v.n+t:v.m===2?t+v.n:t.replace(/\d+$/,d=>+d+(parseInt(v.n)||0)),r=TG.map(f),c=r.filter((x,i)=>x!==TG[i]).length;return[row('이전',TG.map(t=>sp(t,'miss')).join(''))+row('이후',r.map((t,i)=>sp(esc(t),t===TG[i]?'miss':'')).join('')),v.m===0&&r.includes(v.n+'A1')&&v.o==='K'?`${c}개가 바뀝니다. KA1도 ${v.n}A1이 되니, 원하지 않는 태그가 섞이지 않았는지 확인하십시오.`:v.m===3&&!parseInt(v.n)?'더할 값을 숫자로 입력하십시오.':`${c}개가 바뀝니다.`]});
sim('tagorder',[tx('p','태그 글자','K',5),rg('s','시작 번호',1,20,1),rg('i','Increment',1,5,1),se('d','Incremental direction',['Row then Column (행 먼저)','Column then Row (열 먼저)'])],v=>{let o='';for(let r=0;r<2;r++)for(let c=0;c<4;c++){const k=v.d?c*2+r:r*4+c;o+=coil(110+c*140,80+r*120,'')+T(110+c*140,30+r*120,esc(v.p.slice(0,5))+(v.s+k*v.i),mid+(k?'':' style="fill:var(--red)"'))}return[svg(640,260,o),v.d?'위에서 아래로 내려간 다음 오른쪽 열로 옮겨 갑니다.':'왼쪽에서 오른쪽으로 간 다음 아래 행으로 옮겨 갑니다.']});
sim('lineauto',[se('s','번호 모양',['카운터','페이지 번호 + 카운터','소스 디바이스 + 타깃 디바이스']),rg('b','시작 번호',1,50,1),ck('o','전체 덮어쓰기')],v=>{let n=v.b-1,o='';const M={1:'L1',4:'N'};for(let i=0;i<6;i++){const y=34+i*42;let t;if(M[i]&&!v.o)t=M[i];else{n++;t=v.s===0?n:v.s===1?'01-'+String(n).padStart(3,'0'):`QF1:${i+1}-KM1:${i+1}`}const k=M[i]&&!v.o;o+=L(`M130 ${y}H510`,k?'ln':'ln on')+T(120,y+6,'QF1:'+(i+1),'text-anchor="end"')+T(520,y+6,'KM1:'+(i+1))+T(320,y-7,t,mid+(k?'':' style="fill:var(--red)"'))}return[svg(640,270,o),v.o?'6가닥 모두 새 번호로 바뀝니다. 손으로 넣은 L1과 N도 사라집니다.':'손으로 넣은 L1과 N은 그대로 두고 나머지 4가닥에만 번호를 매깁니다.']});
sim('projcode',[tx('f','Function designation (=)','02'),tx('l','Location designation (+)','B1')],(v,s)=>[`<div class="sqs pad">${s.d.map((d,i)=>`<button type="button" data-a="${i}" aria-pressed="${s.p.has(i)}">${esc(d)}-${['K1','K2','K3','F1','F2','H1'][i]}</button>`).join('')}</div>`+btns([['m','Mark','go'],['x','처음으로']]),s.p.size?`${s.p.size}개를 골랐습니다. Mark를 누르면 코드가 바뀝니다.`:s.done?'고른 디바이스의 코드가 바뀌었습니다. 태그는 같아도 서로 다른 위치의 디바이스로 구분됩니다.':'바꿀 디바이스를 먼저 누르십시오.'],(a,s,v)=>{if(a==='x')s.d=Array(6).fill('=01+A1'),s.p.clear(),s.done=0;else if(a==='m'){s.done=s.p.size;s.p.forEach(i=>s.d[i]=(v.f?'='+v.f:'')+(v.l?'+'+v.l:''));s.p.clear()}else s.p.has(+a)?s.p.delete(+a):s.p.add(+a)},{d:Array(6).fill('=01+A1'),p:new Set([0,1]),done:0});
sim('plc',[rg('b','시작 바이트',0,7,0),rg('t','시작 비트',0,7,0),rg('n','연결점 수',4,20,12,'점')],v=>{let h='';for(let i=0;i<v.n;i++){const k=v.b*8+v.t+i;h+=sp(`${k>>3}.${k%8}`)}const e=v.b*8+v.t+v.n-1;return[row('부여되는 주소',h),`${v.b}.${v.t}부터 ${e>>3}.${e%8}까지 매겨집니다. 바이트.비트 형식의 예이며, 실제 규칙은 쓰는 PLC에 맞춰 정하십시오.`]});
const DW=[['F1:2','K1:1'],['F1:4','K1:3'],['F1:6','K1:5'],['K1:2','M1:U1'],['K1:4','M1:V1'],['K1:6','M1:W1']];
sim('devconn',[],(v,s)=>{let a='',b='';for(let i=0;i<3;i++){const x=70+i*60;a+=brk(x,60,'');a+=L(`M${x} 170V196L${x-14} 172M${x} 200V214`)+T(x+7,166,i*2+1,'style="font-size:12px"')}const seg=(i,d)=>`<g data-a="${i}" tabindex="0" role="button" aria-label="전선 ${DW[i][0]}에서 ${DW[i][1]}" class="wr${s.i===i?' on':''}"><path class="hit" d="${d}"/><path class="ln" d="${d}"/></g>`;for(let i=0;i<3;i++){const x=70+i*60;a+=seg(i,`M${x} 100V170`)+seg(i+3,`M${x} 214V${i===1?262:256}`)}a+=`<circle class="dv" cx="130" cy="300" r="40"/>`+T(130,309,'M',mid+' style="font-size:24px"')+T(16,66,'F1')+T(16,196,'K1')+T(60,310,'M1','text-anchor="end"');b='<rect class="dv" x="30" y="130" width="240" height="90" rx="4"/>'+T(150,182,'K1',mid+' style="font-size:22px"');for(let i=0;i<3;i++){const x=70+i*80;b+=T(x,150,i*2+1,mid)+T(x,214,i*2+2,mid)+seg(i,`M${x} 130V70`)+seg(i+3,`M${x} 220V280`)+`<text class="${s.i===i?'hl':''}" x="${x}" y="60" ${mid}>${DW[i][0]}</text><text class="${s.i===i+3?'hl':''}" x="${x}" y="300" ${mid}>${DW[i+3][1]}</text>`}return[`<div class="two e"><div><b>회로도</b>${svg(300,350,a)}</div><div><b>디바이스 연결 다이어그램</b>${svg(300,350,b)}</div></div>`,`K1의 ${s.i<3?DW[s.i][1].slice(3):DW[s.i][0].slice(3)}번 연결점과 이어지는 상대는 ${s.i<3?DW[s.i][0]:DW[s.i][1]}입니다. 작업자는 배선도만 보고도 결선할 수 있습니다.`]},(a,s)=>s.i=+a,{i:1});
sim('newline',[],(v,s)=>{let ln=[[]];s.o.forEach((d,i)=>{if(s.b.has(d)&&i)ln.push([]);ln.at(-1).push(d)});return[ln.map((l,i)=>`<div class="rw"><b>${i+1}번째 줄</b><div class="sqs">${l.map(d=>`<button type="button" data-a="b${d}" aria-pressed="${s.b.has(d)}">${d}</button><button type="button" class="ar" data-a="u${d}" aria-label="${d} 앞으로">◀</button>`).join('')}</div></div>`).join(''),`${ln.length}줄로 배치됩니다. 디바이스를 누르면 줄바꿈, ◀를 누르면 순서가 앞당겨집니다.`]},(a,s)=>{const d=a.slice(1),i=s.o.indexOf(d);if(a[0]==='b')s.b.has(d)?s.b.delete(d):s.b.add(d);else if(i)[s.o[i-1],s.o[i]]=[s.o[i],s.o[i-1]]},{o:['F1','F2','K1','K2','K3','H1'],b:new Set(['K1'])});
const SM=[['기본 스탬프가 이미 도면에 배치됨',['기본 스탬프'],['기본 스탬프','새 스탬프'],'기존 스탬프가 남고 새 스탬프가 하나 더 붙습니다.'],['기본 스탬프가 아직 배치되지 않음',['기본 스탬프'],['새 스탬프'],'기본 스탬프가 없어지고 새 스탬프로 바뀝니다.'],['직접 추가한 스탬프가 하나 있음',['추가한 스탬프'],['추가한 스탬프','새 스탬프'],'배치 여부와 관계없이 기존 것이 남고 하나가 더 붙습니다.']];
sim('stampmatch',[se('c','현재 상태',SM.map(x=>x[0]),1)],(v,s)=>{const c=SM[v.c];if(s.c!==v.c)s.c=v.c,s.a=0;return[row('추가하기 전',c[1].map(t=>sp(t)).join(''))+row('추가한 뒤',s.a?c[2].map(t=>sp(t)).join(''):sp('아직 추가하지 않음','miss'))+btns([['a',s.a?'되돌리기':'스탬프 추가','go']]),s.a?c[3]:'스탬프 추가를 눌러 결과를 확인하십시오.']},(a,s)=>s.a=!s.a,{a:1,c:1});
sim('termtable',[],(v,s)=>{const R=[1,2,3,4,5].map(i=>[`F${Math.ceil(i/3)}:${(i-1)%3*2+2}`,i,`M${Math.ceil(i/3)}:${'UVW'[(i-1)%3]}1`]),H=['연결 대상 1','X1','연결 대상 2'];return[(s.h?`<div class="scroll"><table class="hz">${H.map((h,k)=>`<tr><th>${h}</th>${R.map(r=>`<td>${r[k]}</td>`).join('')}</tr>`).join('')}</table></div>`:tbl(H,R))+btns([['t','Tab 키 누르기','go']]),s.h?'가로 방향입니다. 도면 아래쪽의 낮고 긴 자리에 알맞습니다.':'세로 방향입니다. 도면 옆의 좁고 긴 자리에 알맞습니다.']},(a,s)=>s.h=!s.h,{h:false});
const PP=[['차단기',72],['접촉기',45],['계전기',28],['전원 장치',110],['PLC',160],['단자대',90]];
sim('panel',[rg('w','패널 폭',500,1000,600,' mm')],(v,s)=>{const rail=v.w-120,k=580/1000;let o=`<rect class="dv" x="30" y="14" width="${v.w*k}" height="272"/>`,over=0;const y=[60,150,240];s.r.forEach((r,i)=>{o+=`<rect x="${30+60*k}" y="${y[i]-5}" width="${rail*k}" height="10" fill="var(--soft)" opacity=".5"/>`;let x=60;r.forEach(p=>{const bad=x+PP[p][1]>60+rail;if(bad)over++;o+=`<rect x="${30+x*k}" y="${y[i]-28}" width="${PP[p][1]*k-2}" height="56" rx="3" fill="${bad?'none':'var(--yel)'}" stroke="var(--ink)"${bad?' stroke-dasharray="5 4"':''}/>`;x+=PP[p][1]+4});if(i<2)o+=`<rect x="${30+20*k}" y="${y[i]+37}" width="${(v.w-40)*k}" height="16" fill="var(--line)"/>`});const used=s.r[s.k].reduce((a,p)=>a+PP[p][1]+4,0);return[svg(640,300,o)+btns([0,1,2].map(i=>['r'+i,`레일 ${i+1}`,s.k===i?'go':'']))+btns([...PP.map((p,i)=>['p'+i,`${p[0]} ${p[1]}`]),['x','레일 비우기']]),over?`점선으로 표시된 부품 ${over}개가 레일보다 깁니다. 패널을 넓히거나 다른 레일로 옮기십시오.`:`레일 ${s.k+1}에 ${Math.max(0,rail-used)} mm가 남았습니다.`]},(a,s)=>{const n=+a[1];if(a[0]==='r')s.k=n;else if(a==='x')s.r[s.k]=[];else if(s.r[s.k].length<12)s.r[s.k].push(n)},{k:1,r:[[3,4,0],[0,0,1,1],[5]]});
sim('libsort',[se('m','Category List',['Category (종류별)','Manufacturer (제조사별)'])],v=>{const g={};PT.forEach(p=>(g[p[v.m?3:2]]??=[]).push(p));return[Object.entries(g).map(([k,a])=>row(k,a.map(p=>sp(p[1])).join(''))).join(''),v.m?'제조사가 정해져 있을 때 편리합니다.':'어떤 제조사의 제품이 있는지 비교할 때 편리합니다.']});
sim('symnew',[rg('n','연결점 개수',1,6,2,'개')],v=>{let o='<rect class="dv" x="250" y="100" width="140" height="80"/><path class="cut" style="stroke-dasharray:none" d="M320 128v24M308 140h24"/>'+T(336,146,'기준점','style="font-size:13px"');for(let i=0;i<v.n;i++){const up=i%2===0,x=v.n<3?320:270+Math.floor(i/2)*50;o+=L(up?`M${x} 100V56`:`M${x} 180V224`,'ln on')+T(x+8,up?52:240,i+1)}return[svg(640,270,o+T(410,146,'KA','style="font-size:20px"')),v.n===1?'연결점이 하나이므로 단일단(Single-terminal) 심벌입니다.':`연결점이 ${v.n}개이므로 다중단(Multi-terminal) 심벌입니다.`]});
sim('importmode',[se('m','가져오기 방식',['덮어쓰기 가져오기','증분 가져오기'])],v=>[row('지금 라이브러리',['차단기','접촉기','표시등'].map(t=>sp(t,'miss')).join(''))+row('가져올 파일',['접촉기 (새 그림)','표시등 (새 그림)','센서'].map(t=>sp(t)).join(''))+row('가져온 뒤',sp('차단기','miss')+(v.m?sp('접촉기','miss')+sp('표시등','miss'):sp('접촉기 (새 그림)')+sp('표시등 (새 그림)'))+sp('센서')),v.m?'이름이 같은 접촉기와 표시등은 건너뛰고 센서만 추가됩니다.':'이름이 같은 심벌은 새 그림으로 바뀝니다. 직접 고친 심벌이 있으면 먼저 백업하십시오.']);
sim('frame',[rg('c','가로 구획',4,10,8,'칸'),rg('r','세로 구획',2,6,4,'칸')],(v,s)=>{const w=560/v.c,h=250/v.r,C=Math.min(s.c,v.c-1),Q=Math.min(s.r,v.r-1);let o='';for(let r=0;r<v.r;r++)for(let c=0;c<v.c;c++)o+=`<g data-a="${c},${r}" class="cell${c===C&&r===Q?' on':''}"><rect x="${50+c*w}" y="${30+r*h}" width="${w}" height="${h}"/></g>`;for(let c=0;c<v.c;c++)o+=T(50+c*w+w/2,22,c+1,mid);for(let r=0;r<v.r;r++)o+=T(32,30+r*h+h/2+6,num(r),mid);return[svg(640,300,o),`이 자리는 ${num(Q)}${C+1}입니다. 중단점과 상호 참조가 /3.${num(Q)}${C+1}처럼 페이지와 좌표로 위치를 알려 줍니다.`]},(a,s)=>[s.c,s.r]=a.split(',').map(Number),{c:1,r:0});

const psu=(x,y,t)=>`<rect x="${x}" y="${y}" width="150" height="96" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-dasharray="12 7"/>`+['L','N','+','-'].map((n,i)=>{const cx=x+24+i*34;return`<circle class="dv" cx="${cx}" cy="${y+38}" r="8"/>`+L(`M${cx} ${y+30}V${y+10}`)+T(cx,y+72,n,mid)}).join('')+T(x+75,y-12,t,mid);
sim('mtdev',[],(v,s)=>{const n=s.n;let o=psu(20,70,'직접 그린 장치');if(n>0)o+=L('M182 118H232','ln on')+`<rect class="dv" x="236" y="78" width="130" height="80" rx="6"/>`+T(301,112,'부품 PS-24-5',mid)+T(301,138,n>1?'그림 연결됨':'그림 저장됨',mid);const gh=(x,y,w,h,t)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="none" stroke="var(--soft)" stroke-width="1.5" stroke-dasharray="4 6"/>`+T(x+w/2,y+h/2+6,t,mid+' style="fill:var(--soft)"');if(n<1)o+=gh(236,78,130,80,'부품');if(n<3)o+=gh(430,30,150,96,'도면')+gh(430,170,150,96,'도면');if(n>2)o+=L('M368 118H410','ln on')+psu(430,30,'G1')+psu(430,170,'G2');return[svg(640,290,o)+btns([['1','그림 저장',n===0?'go':''],['2','부품에 연결',n===1?'go':''],['3','도면에 놓기',n===2?'go':''],['0','처음으로']]),['연결점이 있는 장치를 한 번만 그립니다. 그림 저장을 누르십시오.','그림이 파일로 저장되었습니다. 이제 부품에 연결하십시오.','부품에 그림이 연결되었습니다. 도면에 놓아 보십시오.','같은 부품을 쓰는 디바이스마다 그림을 다시 그리지 않고 바로 놓을 수 있습니다.'][n]]},(a,s)=>{a=+a;if(a===0||a<=s.n+1)s.n=a},{n:0});

/* 실습 반영 추가 */
sim('linerule',[se('r','증분 규칙',['신호 기준','전위 기준'])],v=>{const n=v.r?[1,1,1]:[1,1,2],w=['M90 80H200','M224 80H330','M390 80H500'],p=[145,277,445];
 const o=w.map((d,i)=>L(d,'ln on')+T(p[i],68,n[i],mid+' style="fill:var(--red)"')).join('')+`<rect class="dv" x="30" y="58" width="60" height="44"/>`+T(60,130,'QF1',mid)+`<circle class="dv" cx="212" cy="80" r="12"/>`+T(212,130,'단자 X1',mid)+L('M330 80H342L382 60M382 80H390')+T(360,130,'접점 S1',mid)+`<rect class="dv" x="500" y="62" width="64" height="36"/>`+T(532,130,'코일 K1',mid);
 return[svg(600,150,o,'차단기에서 단자, 접점, 코일로 이어지는 전선 번호'),v.r?'단자와 접점을 지나도 모두 1번입니다. 접점 앞뒤의 전선을 번호로 구분할 수 없습니다.':'단자 앞뒤는 똑같이 1번이고, 접점을 지나면 2번으로 바뀝니다.']});
sim('coiltag',[se('a','주접점의 태그',['-K2','-K1']),se('b','보조 접점의 태그',['-K3','-K1'])],v=>{const t=['-K1',v.a?'-K1':'-K2',v.b?'-K1':'-K3'],N=['코일','주접점','보조 접점'],u=[...new Set(t)];
 return[tbl(['도면의 심벌','Device tag'],N.map((n,i)=>[n,t[i]]))+row('프로그램이 아는 기기',u.map(k=>sp(k+' ('+N.filter((_,i)=>t[i]===k).join(', ')+')')).join('')),u.length===1?'기기 하나로 묶였습니다. 코일에 부품을 한 번만 선정하면 됩니다.':`아직 서로 다른 기기 ${u.length}개로 처리됩니다.`]});
sim('potential',[se('p','색을 지정할 상',['L1','L2','L3']),ck('d','전위 지정하기',true)],v=>{const C=['#c0392b','#1c2a4e','#d9730d'];let o='';for(let i=0;i<3;i++){const y=50+i*50,on=v.d&&v.p===i,s=on?` style="stroke:${C[i]};stroke-width:5"`:'';o+=['M60 '+y+'H150','M210 '+y+'H280','M340 '+y+'H410','M434 '+y+'H510'].map(d=>`<path class="ln" d="${d}"${s}/>`).join('')+T(48,y+6,'L'+(i+1),'text-anchor="end"')+`<circle class="dv" cx="422" cy="${y}" r="12"/>`}
 o+=[[150,'차단기'],[280,'접촉기'],[510,'모터']].map(([x,t])=>`<rect class="dv" x="${x}" y="28" width="60" height="144"/>`+T(x+30,198,t,mid)).join('')+T(422,198,'단자',mid);
 return[svg(600,212,o,'3상 회로의 전위 색 구분'),v.d?`L${v.p+1}의 색이 차단기, 접촉기, 단자를 지나 모터까지 이어집니다.`:'전위를 지정하지 않아 세 상의 색이 모두 같습니다.']});

/* 공통 동작 */
$$('.pick').forEach(p=>p.addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b)return;p.querySelectorAll('[data-p]').forEach(x=>x.setAttribute('aria-pressed',x===b));p.querySelectorAll('[data-q]').forEach(x=>x.hidden=x.dataset.q!==b.dataset.p)}));
$$('.chk').forEach(c=>{const f=()=>{const a=[...c.querySelectorAll('input')],n=a.filter(i=>i.checked).length;c.querySelector('.msg').textContent=n===a.length?'모두 마쳤습니다.':`${a.length}개 중 ${n}개를 마쳤습니다.`};c.addEventListener('change',f);f()});
const terms=()=>{const k=norm($('#q3').value),r=G.filter(g=>norm(g.slice(0,4).join('|')).includes(k));$('#gl tbody').innerHTML=r.map(g=>`<tr><td>${g[4]?`<a href="${g[4]}">${g[0]}</a>`:g[0]}</td><td>${g[1]}</td><td>${g[2]}</td><td>${g[3]}</td></tr>`).join('');$('#gn').hidden=!!r.length};
$('#q3').addEventListener('input',terms);terms();
// 검색: 페이지, 소제목, 용어 순
const IDX=[];$$('article.view').forEach(a=>{IDX.push([a.dataset.t,a.querySelector('.ah h1').textContent,'#'+a.id,a.dataset.k])});$$('article.view').forEach(a=>{a.querySelectorAll('section[id]>h2').forEach(h=>IDX.push([h.textContent,a.dataset.t,'#'+h.parentNode.id,'']));a.querySelectorAll('summary').forEach(h=>{const s=h.closest('section');if(s)IDX.push([h.textContent,a.dataset.t+' · 막혔을 때','#'+s.id,h.nextElementSibling?.textContent||''])})});G.forEach(g=>IDX.push([g[0]+' = '+g[1],'용어 · '+g[3],g[4]||'#glossary','']));
for(const id of['#q1','#q2']){const q=$(id),b=q.nextElementSibling;
const run=()=>{const k=norm(q.value);b.hidden=!k;if(!k)return;const s=x=>norm(x[0]).includes(k)?0:norm(x[1]).includes(k)?1:2;const r=IDX.filter(x=>norm(x.join('|')).includes(k)).map((x,i)=>[s(x),i,x]).sort((a,c)=>a[0]-c[0]||a[1]-c[1]).slice(0,8);b.innerHTML=r.map(([,,x])=>`<a href="${x[2]}">${esc(x[0])}<small>${esc(x[1])}</small></a>`).join('')||'<p>검색 결과가 없습니다. 화면의 영문 메뉴명으로 다시 검색해 보십시오.</p>'};
q.addEventListener('input',run);q.addEventListener('focus',run);
q.addEventListener('keydown',e=>{if(e.key==='Enter')b.querySelector('a')?.click();if(e.key==='Escape')b.hidden=true});
b.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;b.hidden=true;q.value='';if(a.hash===location.hash)route()});
document.addEventListener('click',e=>{if(!q.parentNode.contains(e.target))b.hidden=true})}
// 1단계 진행 상황은 이 브라우저에만 저장
let done;try{done=new Set(JSON.parse(localStorage.getItem('swia-done')||'[]'))}catch{done=new Set}
const prog=()=>{const L1=$$('.qs li');L1.forEach(l=>l.classList.toggle('ok',done.has(l.dataset.s)));const n=L1.filter(l=>done.has(l.dataset.s)).length,nx=L1.find(l=>!done.has(l.dataset.s));$('#pg').textContent=n?(nx?`${L1.length}단계 중 ${n}단계를 마쳤습니다.`:'10단계를 모두 마쳤습니다. 이제 2단계로 넘어가 보십시오.'):'';const g=$('#go');g.href=nx?'#'+nx.dataset.s:'#lv2';g.textContent=!n?'첫 도면까지 따라하기 시작':nx?`이어서 하기: ${nx.querySelector('b').textContent}`:'2. 좀 더 활용하기'};
document.addEventListener('click',e=>{const a=e.target.closest('[data-done]');if(a){done.add(a.dataset.done);try{localStorage.setItem('swia-done',JSON.stringify([...done]))}catch{}prog()}const i=e.target.closest('.con figure img');if(i){const z=$('#zoom');z.querySelector('img').src=i.src;z.querySelector('img').alt=i.alt;z.showModal()}});prog();
$('#zoom').addEventListener('click',e=>{if(e.target.tagName!=='IMG')$('#zoom').close()});
function route(){const h=location.hash.slice(1),el=document.getElementById(h),v=el?.closest('.view')||$('#home'),hm=v.id==='home';$$('.view').forEach(x=>x.hidden=x!==v);document.body.classList.toggle('h',hm);document.title=(hm?'':v.dataset.t+' · ')+'SuperWORKS IA 한국어 도움말';$$('.top [data-n]').forEach(a=>a.dataset.n===(hm?h:'lv'+v.dataset.lv)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(el&&el!==v)el.scrollIntoView();else scrollTo(0,0)}
addEventListener('hashchange',route);route();
const hot=window.claude?.hot;hot?.snapshot?.(()=>['q1','q2','q3'].map(i=>$('#'+i).value));hot?.ready?.(d=>{if(Array.isArray(d)){['q1','q2','q3'].forEach((i,n)=>$('#'+i).value=d[n]||'');terms()}});

addEventListener('hashchange',()=>$$('video').forEach(v=>{if(!v.paused&&!v.offsetParent)v.pause()}));

}
