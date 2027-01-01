const BN=11,BONUS={"00":"3W","05":"2L","50":"2L","22":"2W","13":"3L","31":"3L","44":"2L"};
const LONGSET=new Set(LONG),bon=i=>{const r=i/BN|0,c=i%BN;return BONUS[""+Math.min(r,10-r)+Math.min(c,10-c)]||""};
let G,put={},sel=-1,note="";
function fill(r){while(r.length<7&&G.bag.length)r.push(G.bag.pop())}
const lvl=()=>G?G.level??(G.easy===false?2:0):0;
function bLevel(){G.level=(lvl()+1)%3;show()}
function bShuffle(){const els=()=>[...document.querySelectorAll("#bg .t")],used=Object.values(put),shown=[],hidden=[];G.me.forEach(l=>{const n=used.indexOf(l);if(n>=0){used.splice(n,1);hidden.push(l)}else shown.push(l)});const from=els().map(e=>e.getBoundingClientRect().left),order=shown.map((_,i)=>i);for(let tries=0;tries<9&&order.every((v,i)=>v==i);tries++)order.sort(()=>Math.random()-.5);G.me=order.map(i=>shown[i]).concat(hidden);sel=-1;show();els().forEach((e,n)=>{const dx=from[order[n]]-e.getBoundingClientRect().left;e.animate([{transform:`translate(${dx}px,0)`},{transform:`translate(${dx/2}px,${-28-(n%3)*12}px) rotate(${dx>0?-18:18}deg)`},{transform:"translate(0,0)"}],{duration:520,delay:n*45,easing:"ease-in-out",fill:"backwards"})});plink()}
function newGame(){const keep=lvl();const bag=[];"A8B2C2D4E11F2G3H2I8J1K1L4M2N6O7P2Q1R6S4T6U4V2W2X1Y2Z1".match(/\D\d+/g).forEach(t=>{for(let i=0;i<+t.slice(1);i++)bag.push(t[0])});
for(let i=bag.length;i;){const j=Math.random()*i--|0;[bag[i],bag[j]]=[bag[j],bag[i]]}
G={b:Array(121).fill(""),bag,me:[],cpu:[],ms:0,cs:0,idle:0,over:false,level:keep};fill(G.me);fill(G.cpu);put={};sel=-1;note="Your turn. Cover the star.";toot()}
function judge(p){const k=Object.keys(p).map(Number).sort((a,b)=>a-b),at=i=>G.b[i]||p[i]||"";
if(!k.length)return"Place some tiles first.";
const row=k.every(i=>(i/BN|0)==(k[0]/BN|0)),col=k.every(i=>i%BN==k[0]%BN);if(!row&&!col)return"Use one row or column.";
const ok=(i,d)=>d==1?(i/BN|0):0,words=[];let total=0,linked=false;
function scan(i,d){const same=j=>j>=0&&j<121&&(d==BN||(j/BN|0)==(i/BN|0));let a=i;while(same(a-d)&&at(a-d))a-=d;
let t="",sum=0,m=1,cells=[];for(let j=a;same(j)&&at(j);j+=d){const x=bon(j),n=p[j]?x:"";t+=at(j);cells.push(j);if(G.b[j])linked=true;sum+=P[at(j)]*(n=="2L"?2:n=="3L"?3:1);m*=n=="2W"?2:n=="3W"?3:1}
if(t.length>1){words.push(t);total+=sum*m}return cells}
let main=k.length>1?(row?1:BN):(at(k[0]-1)&&k[0]%BN||at(k[0]+1)&&k[0]%BN<10?1:BN);
const line=scan(k[0],main);if(!k.every(i=>line.includes(i)))return"Tiles can’t have gaps.";
k.forEach(i=>scan(i,main==1?BN:1));
if(!G.b.some(x=>x)){if(!p[60])return"The first word must cover the star."}else if(!linked)return"Connect to a word on the board.";
if(!words.length)return"Words need two or more letters.";
const bad=words.find(x=>!ALL.has(x)&&!LONGSET.has(x));if(bad)return bad+" isn’t a word.";
return{score:total+(k.length==7?40:0),words,p}}
function moves(rack){const out=[],empty=!G.b.some(x=>x),list=[...ALL];
for(const d of[1,BN])for(let n=0;n<BN;n++){const cells=[...Array(BN)].map((_,i)=>d==1?n*BN+i:i*BN+n);
if(empty?n!=5:![-1,0,1].some(o=>n+o>=0&&n+o<BN&&[...Array(BN)].some((_,i)=>G.b[d==1?(n+o)*BN+i:i*BN+n+o])))continue;
const have={};for(const l of rack.concat(cells.map(i=>G.b[i]).filter(x=>x)))have[l]=(have[l]||0)+1;
for(const word of list){const u={};let fits=true;for(const l of word)if((u[l]=(u[l]||0)+1)>(have[l]||0)){fits=false;break}if(!fits)continue;
for(let s0=0;s0+word.length<=BN;s0++){const left=[...rack],p={};let good=true;
for(let i=0;i<word.length;i++){const c=cells[s0+i];if(G.b[c]){if(G.b[c]!=word[i]){good=false;break}}else{const j=left.indexOf(word[i]);if(j<0){good=false;break}left.splice(j,1);p[c]=word[i]}}
if(!good||left.length==rack.length)continue;const m=judge(p);if(m.score&&m.words.includes(word))out.push(m)}}}
return out.sort((a,b)=>b.score-a.score)}
function commit(m,r){plink();for(const i in m.p){G.b[i]=m.p[i];r.splice(r.indexOf(m.p[i]),1)}fill(r);G.idle=0}
function finish(){if(G.idle<4&&!(!G.bag.length&&(!G.me.length||!G.cpu.length)))return false;G.over=true;[[0,.22],[.32,.22],[.64,.9]].forEach(([t,d])=>blast(t,d));setTimeout(()=>tada(true),1700);const won=G.ms>G.cs;note+=won?" You win! 10 coins.":" Game over.";if(won){s.c+=10;boom()}return true}
function cpuTurn(){if(finish())return show();const all=moves(G.cpu),short=all.filter(x=>x.words[0].length<=4),pool=short.length?short:all,mid=all.filter(x=>x.words[0].length<=5),mp=mid.length?mid:all,m=lvl()==0?pool[pool.length*(.6+Math.random()*.3)|0]:lvl()==1?mp[mp.length*(.2+Math.random()*.2)|0]:all[0];
if(m){commit(m,G.cpu);G.cs+=m.score;note+=` Computer played ${m.words[0]} for ${m.score}.`}else{G.idle++;if(G.bag.length){G.bag.unshift(...G.cpu.splice(0));fill(G.cpu)}note+=" Computer swapped."}finish();show()}
function wait(t){const g=G;g.busy=true;g.t=t;note=t+" Computer is thinking…";show();setTimeout(()=>{if(G!==g)return;g.busy=false;note=t;cpuTurn();save()},2500+Math.random()*2500)}
function bPlay(){const m=judge(put);if(typeof m=="string"){note=m;return show()}const best=moves(G.me)[0];commit(m,G.me);G.ms+=m.score;put={};sel=-1;
let t=`You scored ${m.score}.`;if(best&&best.score>m.score)t+=` Best was ${best.words[0]} for ${best.score}.`;else{t+=" That was the best move!";boom()}if(m.words.some(x=>x.length>=7)){boom();tada()}wait(t)}
function bPass(){put={};sel=-1;G.idle++;wait("You passed.")}
function bSwap(){const say1=t=>{note=t;show()};if(sel<0)return say1("Tap a tile first, then tap Swap.");if(!G.bag.length)return say1("No tiles left to swap.");if(s.c<20)return say1("Not enough coins. Tap Rewards.");
s.c-=20;const old=G.me[sel];G.me[sel]=G.bag.pop();G.bag.splice(Math.random()*(G.bag.length+1)|0,0,old);put={};sel=-1;save();plink();say1("Swapped "+old+". It’s still your turn.")}
function bHint(){if(s.c<20){note="Not enough coins. Tap Rewards.";return show()}const m=moves(G.me)[0];if(!m){note="No move found. Try swapping a tile or Pass.";return show()}
s.c-=20;save();const i=+Object.keys(m.p)[0];note=`Try ${m.words[0]} (${m.score}), using row ${(i/BN|0)+1}, column ${i%BN+1}.`;show()}
function cell(i){if(G.over||G.busy)return;if(put[i])delete put[i];else if(!G.b[i]&&sel>=0){put[i]=G.me[sel];sel=-1}else if(!G.b[i]){note="Tap a tile below first.";return show()}const m=judge(put);note=m.score?`${m.words.join(", ")}: ${m.score} points`:"";show()}
function show(){try{localStorage.rackupG=JSON.stringify({G,put,note})}catch(e){}if(!$("bg"))return;const used=Object.values(put),off=G.busy||G.over?"disabled":"";
$("bg").innerHTML=`<p><b>YOU ${G.ms} COMPUTER ${G.cs} TILES LEFT ${G.bag.length}</b><br><small>version 45</small></p><div class="grid">${G.b.map((l,i)=>{const t=l||put[i];return`<button class="c ${t?"on":bon(i)} ${put[i]?"new":""}" onclick="cell(${i})">${t?t+"<small>"+P[t]+"</small>":i==60?"★":bon(i)}</button>`}).join("")}</div><p>${note}</p><div>${G.me.map((l,i)=>{const n=used.indexOf(l);if(n>=0){used.splice(n,1);return""}return`<button class="t ${sel==i?"sel":""}" data-i="${i}" onclick="sel=${i};note='Now tap a square.';show()">${l}<small>${P[l]}</small></button>`}).join("")}</div><div class="sep"></div>
<button ${off} onclick="bPlay()">Play</button><button ${off} onclick="put={};show()">Recall</button><button ${off} onclick="bSwap()">Swap<small>🪙20</small></button><button ${off} onclick="bPass()">Pass</button><button ${off} onclick="bHint()">Hint<small>🪙20</small></button><button onclick="newGame();show()">New game</button><button onclick="bShuffle()">🔀 Shuffle</button><button onclick="G.easy;bLevel()" aria-label="Computer level">💻 ${["easy","medium","hard"][lvl()]}</button>`}
function board(){say("");let back=false;if(!G){try{({G,put,note}=JSON.parse(localStorage.rackupG));back=true}catch(e){newGame()}}$("v").innerHTML='<div id="bg"></div>';show();if(back&&G.busy)wait(G.t)}
document.head.insertAdjacentHTML("beforeend","<style>.grid{display:grid;grid-template-columns:repeat(11,1fr);gap:2px;margin:0 -10px}.grid .c{aspect-ratio:1;margin:0;padding:0;min-width:0;border-radius:4px;font-size:9px;background:#1d5c53;color:#cfe8e2;position:relative}.grid .on{background:#ffd66b;color:#2b1d05;font-size:17px}.grid .new{outline:2px solid #fff;touch-action:none}.grid small{position:absolute;right:1px;bottom:0;font-size:7px}.grid [class~='2W']{background:#8a5a86}.grid [class~='3W']{background:#b8475f}.grid [class~='3L']{background:#2b6ca3}.grid [class~='2L']{background:#3d8f9c}#bg .t{width:42px;margin:3px}.sel{outline:4px solid #ff8fa3;transform:translateY(-8px)}#bg .t{touch-action:none}</style>");
let drag=null;
addEventListener("touchstart",e=>{const t=e.target.closest("#bg .t");const n=e.target.closest(".grid .new");drag=t||n?{i:t?+t.dataset.i:-1,from:n?[...n.parentNode.children].indexOf(n):-1,x:e.touches[0].clientX,y:e.touches[0].clientY}:null},{passive:true});
addEventListener("touchend",e=>{if(!drag)return;const p=e.changedTouches[0];if(Math.hypot(p.clientX-drag.x,p.clientY-drag.y)>15){const c=cellAt(p.clientX,p.clientY-40);if(drag.from>=0){const i=c?[...c.parentNode.children].indexOf(c):-1;if(!G.busy&&i!=drag.from&&!G.b[i]&&!put[i]){const l=put[drag.from];delete put[drag.from];if(i>=0)put[i]=l;sel=-1;const m=judge(put);note=m.score?`${m.words.join(", ")}: ${m.score} points`:"";show()}}else if(c){const i=[...c.parentNode.children].indexOf(c);if(!G.b[i]&&!put[i]){sel=drag.i;cell(i)}}}drag=null});
let ghost=null;const drop=()=>{ghost?.remove();ghost=null};
addEventListener("touchmove",e=>{if(!drag)return;const p=e.touches[0];if(!ghost){ghost=document.createElement("div");ghost.textContent=drag.from>=0?put[drag.from]:G.me[drag.i];ghost.style.cssText="position:fixed;z-index:9;width:56px;height:60px;line-height:60px;border-radius:8px;background:#ffd66b;color:#2b1d05;font:700 34px system-ui;pointer-events:none;box-shadow:0 6px 12px #0008";document.body.append(ghost)}ghost.style.left=p.clientX-28+"px";ghost.style.top=p.clientY-70+"px"},{passive:true});
addEventListener("touchend",drop);addEventListener("touchcancel",()=>{drag=null;drop()});
function cellAt(x,y){const g=document.querySelector("#bg .grid");if(!g)return null;const r=g.getBoundingClientRect();if(x<r.left-8||x>r.right+8||y<r.top-8||y>r.bottom+8)return null;let best=null,d=1e9;for(const c of g.children){const q=c.getBoundingClientRect(),n=Math.hypot(x-q.left-q.width/2,y-q.top-q.height/2);if(n<d){d=n;best=c}}return best}
