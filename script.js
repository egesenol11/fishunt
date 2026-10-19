const cv=document.getElementById('c'),x=cv.getContext('2d'),W=120,H=160,fl=Math.floor;
const FISH=[
 {n:'Sardalya',lo:.05,hi:.25,pk:40,s:.6,w:.8,c:'#c9d6df'},{n:'Kefal',lo:.3,hi:1.5,pk:20,s:.8,w:1,c:'#9fb8c8'},
 {n:'Levrek',lo:.8,hi:4,pk:15,s:1,w:1.3,c:'#8fd3b6'},{n:'Çipura',lo:1.5,hi:7,pk:14,s:1.2,w:1.6,c:'#f2c14e'},
 {n:'Orfoz',lo:4,hi:20,pk:10,s:1.5,w:2,c:'#d98a5f'},{n:'Ton balığı',lo:15,hi:80,pk:5,s:1.8,w:2.6,c:'#6e8bd9'},
 {n:'Köpek balığı',lo:40,hi:200,pk:5,s:2.2,w:3.4,c:'#8d99a6'},{n:'Abis balığı',lo:100,hi:500,pk:7,s:2.7,w:4.5,c:'#c06bd9'}];
const CAT={
 rod:{t:'Olta',n:['Bambu olta','Fiber olta','Karbon olta','Usta olta'],c:[0,80,300,900],e:i=>'Kalama dayanıklılığı %'+[100,135,170,210][i]},
 reel:{t:'Makara',n:['Eski makara','Dişli makara','Hassas makara','Usta makara'],c:[0,60,250,800],e:i=>'Çekme hızı %'+[100,130,170,220][i]},
 line:{t:'Misina',n:['İnce misina','Örgü misina','Çelik misina','Usta misina'],c:[0,60,250,800],e:i=>i?'Balık %'+[0,20,38,55][i]+' daha yavaş misina alır':'Standart misina'},
 bait:{t:'Yem',n:['Solucan','Karides','Parlak yem','Canlı balık'],c:[0,100,400,1200],e:i=>'En büyük tür: '+FISH[[1,3,5,7][i]].n}};
const GMAX=[2.0,2.7,3.4,4.2],RM=[1,1.3,1.7,2.2],LM=[1,.8,.62,.45],CAPS=[1,3,5,7],UNL=[1,3,6,10];
const RC=['#b08a5a','#4fa58a','#3a3a4a','#ffd23f'],RACC=['#7a5a30','#cfe9e0','#6ee7ff','#ffffff'],REC=['#8a8a8a','#c9d6df','#6e8bd9','#ffd23f'],LC=['#f4ecd8','#9fe0c0','#cfd8e6','#ffd23f'];
const BOB=[['#d9534f','#ffffff'],['#ff9a3c','#ffe08a'],['#6ee7ff','#ffffff'],['#ffd23f','#fff3c4']];
const need=l=>30+20*l;
const KEY='olta-v2';
function fresh(){return{m:0,rod:0,reel:0,line:0,bait:0,xp:0,lvl:1,rec:{},set:{snd:1,mus:1,vib:1,left:0},seen:Date.now()}}
let S=fresh(),toast='',toastT=0;
try{const q=JSON.parse(localStorage.getItem(KEY));if(q){S=Object.assign(fresh(),q);S.set=Object.assign(fresh().set,q.set||{})}}catch(e){}
(function(){const el=(Date.now()-S.seen)/60000;if(el>1){const e=Math.floor(Math.min(el,120)*(1+S.rod+S.reel+S.line+S.bait)*.4);if(e>0){S.m+=e;toast='Yokken küçük olta '+e+' altın kazandı';toastT=4}}})();
function save(){try{S.seen=Date.now();localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let ac;function tone(f,d,ty,g){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),n=ac.createGain();o.type=ty;o.frequency.value=f;n.gain.value=g;n.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(n);n.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function beep(f,d,ty){if(S.set.snd)tone(f,d,ty||'square',.04)}
function buzz(n){try{S.set.vib&&navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
const NOTES=[261.6,329.6,392,440,392,329.6,293.7,349.2];let mt=null,mi=0;
function music(){if(mt)return;mt=setInterval(()=>{if(S.set.mus&&!paused())tone(NOTES[mi++%NOTES.length],1,'sine',.02)},650)}
addEventListener('pointerdown',music,{once:true});
let K=4;
function rs(){const dpr=window.devicePixelRatio||1,avail=document.getElementById('app').clientWidth;K=Math.max(1,fl(avail*dpr/W));cv.width=W*K;cv.height=H*K;cv.style.width=(W*K/dpr)+'px';cv.style.height=(H*K/dpr)+'px'}
addEventListener('resize',rs);rs();
let st='idle',t=0,wt=0,f=null,prog=0,ten=0,thr=0,nthr=1,hold=false,msg='',clock=0,step=3,lastLbl='',hintS='',msgS='',hintFight='',pend=null,resT=1.6;
const TIP={x:38,y:26},REST={x:83,y:80};
function kgs(k){return(k<1?k.toFixed(2):k<10?k.toFixed(1):''+Math.round(k)).replace('.',',')}
function pick(){const i=Math.max(0,CAPS[S.bait]-fl(Math.random()*3)),b=FISH[i];let r=(Math.random()+Math.random()+Math.random())/3;if(Math.random()<.05)r=.9+Math.random()*.1;const kg=b.lo+(b.hi-b.lo)*r;return Object.assign({},b,{i,r,kg,P:b.s*(.75+.5*r),sz:b.w*(.8+.5*r),val:Math.max(1,Math.round(kg*b.pk))})}
function end(m,sound,rt){msg=m;st='result';t=0;resT=rt||1.6;hold=false;ten=0;thr=0;sound&&beep(sound[0],sound[1],sound[2]);save();ui()}
function update(dt){
  clock+=dt;t+=dt;if(toastT>0)toastT-=dt;
  if(st=='cast'&&t>.55){st='wait';t=0;wt=.8+Math.random()*1.1}
  else if(st=='wait'&&t>=wt){st='bite';t=0;beep(780,.12);buzz(40)}
  else if(st=='bite'&&t>.55){st='fight';t=0;f=pick();prog=.35;ten=0;thr=0;nthr=1.3;hold=false}
  else if(st=='fight'){
    nthr-=dt;if(nthr<=0&&thr<=0){thr=.7;nthr=1.4+Math.random()*1.4;buzz(30)}
    if(thr>0)thr-=dt;
    const grip=step/8*GMAX[S.rod],Pc=f.P*(thr>0?1.5:1),ratio=grip/Pc,lm=LM[S.line],rm=RM[S.reel];
    ten+=(Pc/grip-ten)*Math.min(1,dt*6);
    if(hold){if(ratio>=1)prog+=.34*rm*(1-.45*(step-1)/7)/f.sz*dt;else prog-=.14*(1-ratio)*lm*dt}
    else prog-=(.035*f.P+(ratio<1?.14*(1-ratio)*lm:0))*dt;
    hintFight=ratio<1?'KALAMAYI ARTIR ↑':(grip>Pc*2.2&&step>1?'Fazla sert ↓ (çekme yavaşlıyor)':'Sağ: ÇEK   Sol: KALAMA');
    if(prog>=1){
      const nw=S.rec[f.i]==null,rc=!nw&&f.kg>S.rec[f.i];
      S.rec[f.i]=Math.max(S.rec[f.i]||0,f.kg);
      const xp=Math.round(6+f.i*7+f.r*8);pend={xp,val:f.val};
      const L=[];if(nw)L.push('YENİ TÜR!');else if(rc)L.push('YENİ REKOR!');L.push(f.n,kgs(f.kg)+' kg');
      msg=L.join('\n');st='choice';hold=false;ten=0;thr=0;
      sellB.textContent='SAT +'+f.val+'🪙 +'+xp+'XP';relB.textContent='SALI +'+(xp*2)+'XP';
      beep(nw||rc?990:660,.2,'triangle');save();ui();
    }else if(prog<=0)end('Balık kaçtı...',[200,.25,'sawtooth']);
  }else if(st=='result'&&t>resT){st='idle';t=0}
  const l=st=='fight'?'ÇEK':st=='idle'?'AT':st=='result'?'TAMAM':'...';
  if(l!=lastLbl){reelEl.textContent=l;lastLbl=l}
}
function finish(sell){
  if(st!='choice'||!pend)return;const p=pend,gain=sell?p.xp:p.xp*2;
  if(sell)S.m+=p.val;S.xp+=gain;
  const L=[sell?'Satıldı!':'Salındı!',(sell?'+'+p.val+'🪙  ':'')+'+'+gain+' XP'];let up=false;
  while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;up=true;L.push('SEVİYE '+S.lvl+'!');if(UNL.includes(S.lvl))L.push('Yeni ekipman açıldı!')}
  pend=null;end(L.join('\n'),up?[1100,.3,'triangle']:[sell?520:700,.12,'triangle'],up?2.6:1.5);
}
function R(c,a,b,w,h,al){x.globalAlpha=al==null?1:al;x.fillStyle=c;x.fillRect(fl(a),fl(b),w,h);x.globalAlpha=1}
function disc(cx,cy,r,c,al){for(let j=-r;j<=r;j++){const w=fl(Math.sqrt(r*r-j*j)+.5);R(c,cx-w,cy+j,2*w+1,1,al)}}
function ell(cx,cy,rx,ry,c){for(let j=-ry;j<=ry;j++){const w=fl(rx*Math.sqrt(1-(j*j)/(ry*ry+.01))+.5);R(c,cx-w,cy+j,2*w+1,1)}}
function curveG(rc,p0,p1,p2,col,s){let px=null,py=null;for(let i=0;i<=40;i++){const u=i/40,a=(1-u)*(1-u),b=2*u*(1-u),e=u*u,qx=fl(a*p0[0]+b*p1[0]+e*p2[0]),qy=fl(a*p0[1]+b*p1[1]+e*p2[1]);if(qx!==px||qy!==py){rc(typeof col=='function'?col(i):col,qx,qy,s,s);px=qx;py=qy}}}
function bobber(rc,px,py,tier){
  const a=BOB[tier][0],b=BOB[tier][1];
  rc(a,px-1,py-3,3,1);rc(a,px-2,py-2,5,1);rc(b,px-2,py-1,5,1);rc(b,px-1,py,3,1);
  if(tier==2)rc('#fff',px,py-3,1,1);
  if(tier==3){rc('#ffd23f',px-2,py+2,4,2);rc('#ffd23f',px+2,py+1,1,4);rc('#1a1626',px-1,py+2,1,1)}
}
function gear(rc,P,tier){
  curveG(rc,P.b,P.c,P.t,i=>(i==10||i==20||i==30)?RACC[S.rod]:RC[S.rod],2);
  const r=P.reel,rcl=REC[S.reel];
  rc(rcl,r[0]-2,r[1]-1,5,3);rc(rcl,r[0]-1,r[1]-2,3,5);rc('#1a1626',r[0],r[1],1,1);
  if(S.reel>=2)rc(rcl,r[0]+3,r[1]-1,2,1);if(S.reel>=3)rc('#fff',r[0]-2,r[1]-2,1,1);
  if(P.e)curveG(rc,P.t,P.m,P.e,P.lc||LC[S.line],1);
  if(P.bob)bobber(rc,P.e[0],P.e[1],S.bait);
}
function mix(a,b,u){const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const A=p(a),B=p(b);return'rgb('+A.map((v,i)=>fl(v+(B[i]-v)*u)).join(',')+')'}
const SKY=['#3b2f6b','#5b4a8a','#7d5589','#a45f86','#c96c82','#e0787f','#f08c7d','#ffa98a','#ffc79a'];
const WAT=[];for(let i=0;i<12;i++)WAT.push(mix('#3d6a94','#13223a',i/11));
function bang(cx,cy,c,s){R(c,cx-s,cy,2*s,5*s,1);R(c,cx-s,cy+6*s,2*s,2*s,1)}
function fishPos(){const k=Math.max(0,Math.min(1,prog));return{x:fl((84+Math.sin(clock*2.2)*8)*(1-k)+46*k+(thr>0?(Math.random()-.5)*5:0)),y:fl(126*(1-k)+54*k+(thr>0?(Math.random()-.5)*3:0))}}
function drawFish(p,fi){const rx=fl(4+fi.sz*2.4),ry=fl(2+fi.sz*.9);ell(p.x,p.y,rx,ry,fi.c);for(let j=-ry;j<=ry;j++){const w=fl((ry+2)*(1-Math.abs(j)/(ry+1)));R(fi.c,p.x+rx,p.y+j,w+1,1)}R('rgba(0,0,0,.22)',p.x-rx+3,p.y+1,rx*2-5,1);R('#1a1626',p.x-rx+2,p.y-1,2,2)}
function draw(){
  x.setTransform(K,0,0,K,0,0);x.imageSmoothingEnabled=false;
  const sx=(st=='fight'&&thr>0)?(Math.random()<.5?-1:1):0;x.translate(sx,0);
  for(let i=0;i<SKY.length;i++){const y0=fl(i*44/9),y1=fl((i+1)*44/9);R(SKY[i],-3,y0,W+6,y1-y0)}
  disc(86,44,14,'#ffc879',.25);disc(86,44,9,'#ffe0a0');disc(86,44,6,'#fff3c4');
  for(let i=0;i<12;i++){const y0=44+fl(i*(H-44)/12),y1=44+fl((i+1)*(H-44)/12);R(WAT[i],-3,y0,W+6,y1-y0)}
  for(let i=0;i<6;i++){const w=14-i*2+(fl(clock*3+i)%2);R('#ffe2a8',86-fl(w/2),46+i*5,w,1,.6-i*.08)}
  for(let i=0;i<12;i++){const y=52+i*9;for(let j=0;j<4;j++){const xx=((j*34+i*11+clock*(5+i%3)*2)%(W+20))-10;R('#6b9cc4',xx,y,5+i%3,1,.45)}}
  R('#7a5440',0,44,42,4);for(let a=6;a<42;a+=7)R('#5d3e2e',a,44,1,4);R('#5d3e2e',0,47,42,1);
  R('#4d3429',6,48,3,20);R('#4d3429',34,48,3,20);R('#2d1f18',6,60,3,1);R('#2d1f18',34,60,3,1);
  R('#2a2340',16,41,2,3);R('#2a2340',19,41,2,3);R('#3d5a80',15,33,7,9);R('#2c4263',15,39,7,1);
  R('#e8c9a0',16,28,5,5);R('#d9534f',15,25,7,3);R('#d9534f',14,28,9,1);R('#1a1626',20,30,1,1);R('#3d5a80',22,35,3,2);
  const tn=Math.min(1,ten),ty=TIP.y+(st=='fight'?fl(tn*4):0),tx=TIP.x;
  let tgt=null;
  if(st=='cast'){const kk=Math.min(1,t/.55);tgt={x:fl(tx+(REST.x-tx)*kk),y:fl(ty+(REST.y-ty)*kk-Math.sin(kk*Math.PI)*20)}}
  else if(st=='wait'||st=='bite'){tgt={x:REST.x,y:REST.y+(st=='bite'?2+fl(Math.sin(clock*30)*1.5):fl(Math.sin(clock*2)*.9))}}
  else if(st=='fight'){tgt=fishPos();drawFish(tgt,f)}
  const isF=st=='fight';
  gear(R,{b:[24,36],c:[31,24+(isF?tn*6:0)],t:[tx,ty],reel:[24,39],e:tgt?[tgt.x,tgt.y]:null,
    m:tgt?[(tx+tgt.x)/2,(ty+tgt.y)/2+(isF?fl((1-Math.min(1,ten))*5):3)]:null,bob:tgt&&!isF,lc:isF&&ten>1?'#ff9a9a':null},0);
  if(st=='bite')bang(REST.x,REST.y-16,'#ffd23f',2);
  if(isF&&thr>0)bang(tx+8,ty-10,'#ff6b6b',2);
  if(isF){
    R('#0e0a18',9,5,102,10);R('#2a2340',10,6,100,8);
    const c=ten<=.8?'#7bd88f':ten<=1?'#f2c14e':(fl(clock*12)%2?'#ff4d4d':'#ff9a9a');
    R(c,10,6,fl(100*Math.min(1,ten)),8);
    R('#0e0a18',9,17,102,7);R('#2a2340',10,18,100,5);R(f.c,10,18,fl(100*Math.max(0,Math.min(1,prog))),5);
  }
  if(st=='choice'&&f)drawFish({x:60,y:100},f);
  setUI();
}
function setUI(){
  let h='';
  if(st=='idle')h=toastT>0?toast:'AT düğmesine bas';
  else if(st=='wait')h='bekle...';
  else if(st=='fight')h=hintFight;
  if(h!==hintS){hintEl.textContent=h;hintS=h}
  const m=(st=='result'||st=='choice')?msg:'';
  if(m!==msgS){msgEl.style.display=m?'block':'none';msgEl.textContent=m;msgEl.classList.toggle('gold',m.startsWith('YENİ')||m.includes('SEVİYE'));msgS=m}
  const c=st=='choice'?'flex':'none';if(choiceEl.style.display!==c)choiceEl.style.display=c;
}
const $=id=>document.getElementById(id);
const shopP=$('shopP'),shopC=$('shopC'),colP=$('colP'),colC=$('colC'),setP=$('setP'),setC=$('setC'),reelEl=$('reel'),sl=$('sl'),fill=$('fill'),hintEl=$('hint'),msgEl=$('msg'),sn=$('sn'),ctl=$('ctl'),choiceEl=$('choice'),sellB=$('sell'),relB=$('rel');
function paused(){return shopP.classList.contains('on')||colP.classList.contains('on')||setP.classList.contains('on')}
let last=performance.now();
function loop(n){const dt=Math.min(.05,(n-last)/1000);last=n;if(!paused())update(dt);draw();requestAnimationFrame(loop)}
function down(){
  if(paused())return;
  if(st=='idle'){st='cast';t=0;beep(330,.08)}
  else if(st=='fight')hold=true;
  else if(st=='result'&&t>.4){st='idle';t=0}
}
sellB.onclick=()=>finish(true);relB.onclick=()=>finish(false);
reelEl.addEventListener('pointerdown',e=>{e.preventDefault();reelEl.setPointerCapture(e.pointerId);reelEl.classList.add('on');down()});
['pointerup','pointercancel'].forEach(n=>reelEl.addEventListener(n,()=>{hold=false;reelEl.classList.remove('on')}));
reelEl.addEventListener('contextmenu',e=>e.preventDefault());
let drag=false;
function paint(){sl.style.setProperty('--v',(step-1)/7);fill.style.height=(step/8*100)+'%';sn.textContent=step}
function setStep(e){const r=sl.getBoundingClientRect(),s=Math.max(1,Math.min(8,8-fl((e.clientY-r.top)/r.height*8)));if(s!==step){step=s;paint();buzz(5);beep(500+s*40,.03)}}
sl.addEventListener('pointerdown',e=>{e.preventDefault();sl.setPointerCapture(e.pointerId);drag=true;setStep(e)});
sl.addEventListener('pointermove',e=>{if(drag)setStep(e)});
['pointerup','pointercancel'].forEach(n=>sl.addEventListener(n,()=>{drag=false}));
cv.addEventListener('pointerdown',e=>{e.preventDefault();if(st=='idle'||st=='result')down()});
addEventListener('keydown',e=>{
  if(e.code=='Space'&&!e.repeat){e.preventDefault();reelEl.classList.add('on');down()}
  if(e.code=='ArrowUp'){step=Math.min(8,step+1);paint()}if(e.code=='ArrowDown'){step=Math.max(1,step-1);paint()}
});
addEventListener('keyup',e=>{if(e.code=='Space'){hold=false;reelEl.classList.remove('on')}});
const TC=['#b08a5a','#7fd1b9','#6e8bd9','#ffd23f'];
const SPR={rod:['.......#','......#.','.....#..','....#...','...#....','..#o....','.#.#....','#o......'],
 reel:['..####..','.#....#.','#..oo..#','#.o##o.#','#.o##o.#','#..oo..#','.#....#.','..####..'],
 line:['########','.#oooo#.','.#oooo#.','.#oooo#.','.#oooo#.','.#oooo#.','.#oooo#.','########'],
 bait:['........','..###..#','.#####.#','#o#####.','.#####.#','..###..#','........','........']};
function icon(cvs,cat,tier){const c=cvs.getContext('2d');c.clearRect(0,0,8,8);SPR[cat].forEach((row,y)=>[...row].forEach((ch,i)=>{if(ch=='.')return;c.fillStyle=ch=='o'?'#fff':TC[tier];c.fillRect(i,y,1,1)}))}
function icFish(cvs,col){const c=cvs.getContext('2d');c.clearRect(0,0,24,12);c.fillStyle=col;for(let j=-4;j<=4;j++){const w=Math.floor(8*Math.sqrt(1-j*j/20)+.5);c.fillRect(10-w,6+j,2*w,1)}for(let j=-3;j<=3;j++)c.fillRect(18,6+j,Math.max(1,4-Math.abs(j)),1);c.fillStyle='#1a1626';c.fillRect(5,5,1,1)}
function preview(cvs){
  const c=cvs.getContext('2d');c.imageSmoothingEnabled=false;
  c.fillStyle='#2a3d5a';c.fillRect(0,0,72,44);c.fillStyle='#3d6a94';c.fillRect(0,30,72,14);c.fillStyle='#ffc79a';c.fillRect(0,26,72,4);
  const rc=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(fl(a),fl(b),w,h)};
  gear(rc,{b:[6,40],c:[20,10],t:[56,8],reel:[10,36],m:[58,20],e:[58,32],bob:true},0);
}
let tab='rod';
function ui(){
  $('money').textContent='🪙 '+S.m;$('lvt').textContent='Sv '+S.lvl;$('xpf').style.width=Math.min(100,S.xp/need(S.lvl)*100)+'%';
  if(shopP.classList.contains('on'))renderShop();
}
function renderShop(){
  const T=['rod','reel','line','bait'];
  let h='<h2><span>Dükkan</span><span>🪙 '+S.m+'</span></h2><canvas class="gp" id="gp" width="72" height="44"></canvas><div class="dim" style="text-align:center;margin-bottom:10px">Takımın  ·  Seviye '+S.lvl+'</div><div id="tabs">'+T.map(k=>'<button data-t="'+k+'" class="'+(tab==k?'on':'')+'">'+CAT[k].t+'</button>').join('')+'</div>';
  const C=CAT[tab],cur=S[tab];
  C.n.forEach((nm,i)=>{
    let s;if(i==cur)s='<span class="tag">Takılı</span>';else if(i<cur)s='<span class="dim">Sahip</span>';
    else if(i==cur+1)s=S.lvl>=UNL[i]?'<button data-b="'+i+'" '+(S.m<C.c[i]?'disabled':'')+'>🪙'+C.c[i]+'</button>':'<span class="dim">Seviye '+UNL[i]+'<br>gerekli</span>';
    else s='<span class="dim">Kilitli</span>';
    h+='<div class="card" style="'+(i>cur+1?'opacity:.6':'')+'"><canvas class="ic" data-i="'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+nm+'</b><small>'+C.e(i)+'</small></div><div>'+s+'</div></div>';
  });
  h+='<button class="close alt" id="sc">Oltaya dön</button>';
  shopC.innerHTML=h;
  shopC.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderShop()});
  shopC.querySelectorAll('canvas.ic').forEach(c=>icon(c,tab,+c.dataset.i));
  preview($('gp'));
  shopC.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b,c=CAT[tab].c[i];if(S[tab]==i-1&&S.m>=c&&S.lvl>=UNL[i]){S.m-=c;S[tab]=i;beep(880,.12,'triangle');save();ui()}});
  $('sc').onclick=()=>shopP.classList.remove('on');
}
function renderCol(){
  const n=Object.keys(S.rec).length;
  let h='<h2><span>Koleksiyon</span><span>'+n+'/'+FISH.length+'</span></h2>';
  FISH.forEach((q,i)=>{const r=S.rec[i];h+='<div class="card"><canvas class="icf" data-f="'+i+'" width="24" height="12"></canvas><div class="ci"><b>'+(r!=null?q.n:'???')+'</b><small>'+(r!=null?'Rekor: '+kgs(r)+' kg':'Henüz yakalanmadı')+'</small></div></div>'});
  h+='<button class="close alt" id="cc">Oltaya dön</button>';
  colC.innerHTML=h;
  colC.querySelectorAll('canvas.icf').forEach(c=>{const i=+c.dataset.f;icFish(c,S.rec[i]!=null?FISH[i].c:'#3a3150')});
  $('cc').onclick=()=>colP.classList.remove('on');
}
let rst=false;
function renderSet(){
  const o=(k,l)=>'<div class="card"><div class="ci">'+l+'</div><button data-k="'+k+'" class="'+(S.set[k]?'':'alt')+'">'+(S.set[k]?'Açık':'Kapalı')+'</button></div>';
  setC.innerHTML='<h2><span>Ayarlar</span></h2>'+o('snd','Ses efektleri')+o('mus','Müzik')+o('vib','Titreşim')+o('left','Sol elli mod')+
   '<div class="card"><div class="ci">İlerlemeyi sıfırla</div><button class="alt" id="rs">'+(rst?'Emin misin?':'Sıfırla')+'</button></div><button class="close alt" id="sc2">Oyuna dön</button>';
  setC.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.set[k]=S.set[k]?0:1;ctl.classList.toggle('left',!!S.set.left);save();renderSet()});
  $('rs').onclick=()=>{if(!rst){rst=true;renderSet();return}try{localStorage.removeItem(KEY)}catch(e){}S=fresh();rst=false;st='idle';pend=null;ctl.classList.remove('left');ui();renderSet()};
  $('sc2').onclick=()=>{rst=false;setP.classList.remove('on')};
}
$('shop').onclick=()=>{hold=false;shopP.classList.add('on');renderShop()};
$('colb').onclick=()=>{hold=false;colP.classList.add('on');renderCol()};
$('menu').onclick=()=>{hold=false;setP.classList.add('on');renderSet()};
ctl.classList.toggle('left',!!S.set.left);
paint();ui();requestAnimationFrame(loop);