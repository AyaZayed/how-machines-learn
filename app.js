const $=id=>document.getElementById(id);
const rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
const C=['109,74,255','232,80,58'];
const NAV=[['index.html','Home'],['lesson1.html','1 Learn'],['lesson2.html','2 Bias'],['lesson3.html','3 Neurons'],['homework.html','Homework']];
const nv=$('nav');if(nv){const f=location.pathname.split('/').pop()||'index.html';nv.innerHTML=NAV.map(([h,t])=>`<a href="${h}"${f===h?' aria-current="page"':''}>${t}</a>`).join('')}
function fit(cv,r){const W=cv.parentElement.clientWidth-36,H=Math.round(W*r),d=devicePixelRatio||1;cv.width=W*d;cv.height=H*d;cv.style.height=H+'px';cv.getContext('2d').setTransform(d,0,0,d,0,0);return[W,H]}
function KNN(id,sid){const cv=$(id),x=cv.getContext('2d');let pts=[],cls=0,k=3,W,H;
const pred=(px,py)=>{const d=pts.map(p=>({c:p.c,d:Math.hypot((p.x-px)*W,(p.y-py)*H)})).sort((a,b)=>a.d-b.d).slice(0,k),v=[0,0];d.forEach(n=>v[n.c]++);const t=v[0]+v[1];return v[0]===v[1]?(d[0].c?[.49,.51]:[.51,.49]):[v[0]/t,v[1]/t]};
const draw=()=>{x.clearRect(0,0,W,H);if(pts.length)for(let i=0;i<W;i+=10)for(let j=0;j<H;j+=10){const p=pred((i+5)/W,(j+5)/H),c=+(p[1]>p[0]);x.fillStyle=`rgba(${C[c]},${.1+.6*(Math.max(...p)-.5)})`;x.fillRect(i,j,10,10)}
pts.forEach(p=>{x.beginPath();x.arc(p.x*W,p.y*H,6,0,7);x.fillStyle=`rgb(${C[p.c]})`;x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke()});
const n=[0,0];pts.forEach(p=>n[p.c]++);$(sid).textContent=pts.length?`Group A: ${n[0]} points. Group B: ${n[1]} points. Each spot is coloured by a vote of its ${k} nearest points.`:'Click the canvas to add a point.'};
const size=()=>{[W,H]=fit(cv,.62);draw()};
cv.addEventListener('pointerdown',e=>{const r=cv.getBoundingClientRect();pts.push({x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height,c:cls});draw()});
addEventListener('resize',size);size();
return{set:p=>{pts=p;draw()},cls:c=>{cls=c},k:v=>{k=v;draw()}}}
function blobs(seed,n,share,sep){const r=rng(seed),p=[];for(let i=0;i<n;i++){const c=+(r()>=share);p.push({x:Math.min(.97,Math.max(.03,(c?.5+sep:.5-sep)+(r()-.5)*.36)),y:Math.min(.97,Math.max(.03,(c?.5+sep:.5-sep)*.9+.05+(r()-.5)*.5)),c})}return p}
function quiz(Q){const q=$('quiz');Q.forEach((x,i)=>{const d=document.createElement('div');d.className='q';d.innerHTML=`<p>${i+1}. ${x.q}</p>`+x.o.map((o,j)=>`<label><input type="radio" name="q${i}" value="${j}"> ${o}</label>`).join('');q.appendChild(d)});
$('chk').onclick=()=>{let s=0,all=true;Q.forEach((x,i)=>{const v=document.querySelector(`input[name=q${i}]:checked`);if(!v)all=false;else if(+v.value===x.a)s++});$('res').textContent=all?`You scored ${s} out of ${Q.length}.`:'Answer every question first.'}}
function neuron(){const cv=$('nc'),x=cv.getContext('2d');let W,H;const r=rng(11),P=[];while(P.length<14){const a=r(),b=r(),v=(a-.5)+.5*(b-.5);if(Math.abs(v)>.08)P.push({x:a,y:b,c:+(v>0)})}
const z=(a,b)=>$('w1').value*(a-.5)*2+$('w2').value*(b-.5)*2+ +$('bb').value;
const draw=()=>{x.clearRect(0,0,W,H);for(let i=0;i<W;i+=12)for(let j=0;j<H;j+=12){x.fillStyle=`rgba(${C[+(z((i+6)/W,(j+6)/H)>0)]},.16)`;x.fillRect(i,j,12,12)}
let ok=0;P.forEach(p=>{if((z(p.x,p.y)>0)===!!p.c)ok++;x.beginPath();x.arc(p.x*W,p.y*H,7,0,7);x.fillStyle=`rgb(${C[p.c]})`;x.fill();x.lineWidth=2;x.strokeStyle='#fff';x.stroke()});
$('wv').textContent=`w1 = ${(+$('w1').value).toFixed(1)}   w2 = ${(+$('w2').value).toFixed(1)}   bias = ${(+$('bb').value).toFixed(1)}`;
$('ns').textContent=ok===P.length?`All ${P.length} points are correct. You trained a neuron by hand.`:`${ok} of ${P.length} points are on the right side. Keep adjusting.`};
const size=()=>{[W,H]=fit(cv,.62);draw()};['w1','w2','bb'].forEach(i=>$(i).oninput=draw);addEventListener('resize',size);size()}
const pg=document.body.dataset.p;
if(pg==='1'){const m=KNN('cv','st'),a=$('ba'),b=$('bb');const pick=c=>{m.cls(c);a.setAttribute('aria-pressed',!c);b.setAttribute('aria-pressed',!!c)};a.onclick=()=>pick(0);b.onclick=()=>pick(1);
$('clr').onclick=()=>m.set([]);$('k').oninput=e=>{$('kv').textContent=e.target.value;m.k(+e.target.value)};
$('ex1').onclick=()=>m.set(blobs(7,28,.5,.22));$('ex2').onclick=()=>m.set(blobs(7,28,.5,.22).concat([{x:.3,y:.4,c:1},{x:.25,y:.55,c:1},{x:.72,y:.6,c:0},{x:.78,y:.5,c:0}]))}
if(pg==='2'){const m=KNN('cv','st');const f=()=>{const s=$('sh').value;$('shv').textContent=s+'%';m.set(blobs(3,44,s/100,.1))};$('sh').oninput=f;$('k').oninput=e=>{$('kv').textContent=e.target.value;m.k(+e.target.value)};m.k(5);f()}
if(pg==='3')neuron();
if(pg==='4')quiz([
{q:'How does k-nearest neighbours classify a new point?',o:['By a vote among its k closest labelled points','By a rule the programmer wrote for each case','By choosing the group that came first'],a:0},
{q:'A model scores perfectly on training data but badly on new data. What is this called?',o:['Underfitting','Overfitting','Labelling'],a:1},
{q:'A model is trained on 95 examples of one group and 5 of another. What is the likely problem?',o:['It will predict the larger group too often','It will refuse to make predictions','It will always be accurate'],a:0},
{q:'In a neuron, what does a weight control?',o:['How much one input matters to the output','How many neurons are in the network','The colour of the output'],a:0},
{q:'Why do we test a model on data it has never seen?',o:['To check it learned a pattern and did not just memorise examples','To make training faster','To add more labels'],a:0}]);
