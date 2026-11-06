const cv=document.getElementById('c'),x=cv.getContext('2d'),W=120,H=160,fl=Math.floor;
const $=id=>document.getElementById(id);
const FISH=[
 {n:'Sardalya',lo:.05,hi:.25,pk:40,s:.6,w:.8,c:'#c9d6df'},{n:'Kefal',lo:.3,hi:1.5,pk:20,s:.8,w:1,c:'#9fb8c8'},
 {n:'Levrek',lo:.8,hi:4,pk:15,s:1,w:1.3,c:'#8fd3b6'},{n:'Çipura',lo:1.5,hi:7,pk:14,s:1.2,w:1.6,c:'#f2c14e'},
 {n:'Orfoz',lo:4,hi:20,pk:10,s:1.5,w:2,c:'#d98a5f'},{n:'Ton balığı',lo:15,hi:80,pk:5,s:1.8,w:2.6,c:'#6e8bd9'},
 {n:'Köpek balığı',lo:40,hi:200,pk:5,s:2.2,w:3.4,c:'#8d99a6'},{n:'Abis balığı',lo:100,hi:500,pk:7,s:2.7,w:4.5,c:'#c06bd9'},
 {n:'Kılıç balığı',lo:60,hi:250,pk:9,s:3.1,w:5.2,c:'#7fb8d6'},{n:'Mavi marlin',lo:150,hi:600,pk:10,s:3.6,w:6,c:'#3d7be0'},
 {n:'Dev kalamar',lo:200,hi:700,pk:12,s:4.2,w:6.8,c:'#e05a6a'},{n:'Leviathan',lo:500,hi:2000,pk:14,s:5,w:8,c:'#ff7a45'},
 {n:'Reis Levrek',lo:14,hi:24,pk:26,s:1.8,w:4.2,c:'#6fe3b8'},{n:'Mercan Kralı',lo:30,hi:60,pk:30,s:2.5,w:5,c:'#ff6f91'},
 {n:'Körfez Ejderi',lo:90,hi:160,pk:32,s:3.3,w:6.4,c:'#ff8a3c'},{n:'Okyanus Hükümdarı',lo:250,hi:500,pk:30,s:4,w:7.4,c:'#4fd0ff'},
 {n:'Girdap Canavarı',lo:600,hi:1200,pk:32,s:5.1,w:8.5,c:'#e65cff'},{n:'Mercan Papağanı',lo:1,hi:6,pk:22,s:1.4,w:1.8,c:'#ff9acb'},
 {n:'Altın Ringa',lo:8,hi:40,pk:12,s:2,w:2.4,c:'#ffd23f'},{n:'Gümüş Ton',lo:20,hi:90,pk:8,s:3,w:3.6,c:'#d6e2ec'},
 {n:'Girdap Yılanı',lo:100,hi:400,pk:11,s:4.1,w:6.5,c:'#9d6cff'},
 {n:'Hamsi',lo:.01,hi:.04,pk:90,s:.45,w:.6,c:'#b7c9d6',tg:'s'},{n:'Barbun',lo:.1,hi:.6,pk:35,s:.75,w:.9,c:'#ff8f7a',tg:'d'},{n:'Lüfer',lo:.4,hi:2.5,pk:22,s:.9,w:1.3,c:'#7aa8c8',tg:'y'},
 {n:'Palyaço Balığı',lo:.02,hi:.15,pk:120,s:.7,w:.8,c:'#ff9a3c',tg:'s'},{n:'Melek Balığı',lo:.1,hi:.8,pk:50,s:1,w:1.1,c:'#6ee7ff',tg:'s'},
 {n:'Mürekkep Balığı',lo:.5,hi:3,pk:28,s:1.45,w:1.6,c:'#c9a0dc',tg:'k'},{n:'Barakuda',lo:3,hi:15,pk:12,s:1.7,w:2.4,c:'#9aa8b8',tg:'y'},
 {n:'Kor Balığı',lo:.5,hi:4,pk:24,s:1.8,w:1.8,c:'#ff6a3c',tg:'s'},{n:'Yılan Balığı',lo:1,hi:6,pk:22,s:2.1,w:2.8,c:'#7a8a58',tg:'d'},
 {n:'Kızıl Ahtapot',lo:3,hi:20,pk:16,s:2.4,w:3,c:'#e05a6a',tg:'k'},{n:'Volkan Mersini',lo:20,hi:100,pk:10,s:2.8,w:3.6,c:'#b8643a',tg:'n'},
 {n:'Uçan Balık',lo:.3,hi:1.5,pk:40,s:2.9,w:2.5,c:'#9ad0ff',tg:'s'},{n:'Manta',lo:80,hi:300,pk:8,s:3.4,w:5.5,c:'#5a7aa8',tg:'d'},
 {n:'Dev Ahtapot',lo:60,hi:250,pk:11,s:3.7,w:5.8,c:'#d04a5a',tg:'k'},{n:'Yelken Balığı',lo:40,hi:120,pk:14,s:3.85,w:5.6,c:'#3dc8e8',tg:'y'},
 {n:'Hayalet Balık',lo:5,hi:40,pk:30,s:3.7,w:3.8,c:'#cfd8ff',tg:'n'},{n:'Kristal Mersin',lo:100,hi:400,pk:14,s:4,w:5.8,c:'#c58bff',tg:'d'},
 {n:'Girdap Piranası',lo:30,hi:120,pk:20,s:4.3,w:4.5,c:'#ff4d6d',tg:'y'},{n:'Işık Balığı',lo:1,hi:8,pk:70,s:3.6,w:2.2,c:'#fff3a0',tg:'s'}];
// Tür etiketleri: s=sürü, d=dip, y=yırtıcı, k=derin/yumuşakça, n=nadir. Özel yemler bu etiketlere göre balık çeker.
const TAGS={0:'s',1:'s',2:'y',3:'d',4:'d',5:'y',6:'y',7:'d',8:'y',9:'y',10:'k',11:'n',12:'y',13:'n',14:'k',15:'y',16:'n',17:'s',18:'s',19:'y',20:'k'};
FISH.forEach((f,i)=>{if(!f.tg)f.tg=TAGS[i]||'s'});
const MAPS=[
 {n:'Sakin Liman',pool:[21,0,22,1,23,2,3],boss:12,br:1,bb:1,acc:'#ffd23f',cs:0,cc:'#ffe0d4',cd:'#c98aa0',hz:'#ffc79a',cl:[[8,16,2.4,10],[18,12,1.6,70],[27,18,1.1,40],[13,10,3,100]],sun:'#ffe0a0',w1:'#2f5f8f',w2:'#0f1c33',sky:['#2a1f5c','#43307a','#6a3f82','#964b84','#c2587f','#e46b79','#f58472','#ff9d7c','#ffbf8c']},
 {n:'Mercan Koyu',pool:[24,25,17,26,4,27,5],boss:13,br:2,bb:2,acc:'#ff6f91',cs:1,cc:'#ffd1e6',cd:'#d890b0',hz:'#ffb3d1',cl:[[7,26,2,5],[15,20,3,60],[24,30,1.4,30]],sun:'#ffd0b0',w1:'#2c8aa0',w2:'#0d2f48',sky:['#4a2a6a','#7a3a7e','#a8467a','#d4577a','#f06b78','#ff8577','#ff9f7b','#ffb78a','#ffd09b']},
 {n:'Kızıl Körfez',pool:[28,18,29,6,30,7,31],boss:14,br:3,bb:3,acc:'#ff8a3c',cs:2,cc:'#ff9a6a',cd:'#5a2030',hz:'#ff9a6a',cl:[[9,22,1.8,20],[20,26,1.2,70],[28,18,2.4,110]],sun:'#ffcf6a',w1:'#8a4a5a',w2:'#2a1020',sky:['#3a1a40','#5e204a','#8a2a4a','#b8393f','#dc5237','#ee6f33','#f9902f','#ffb03a','#ffd25a']},
 {n:'Dev Okyanus',pool:[32,19,8,33,9,34,35],boss:15,br:4,bb:4,acc:'#4fd0ff',cs:3,cc:'#fff0c0',cd:'#d9a070',hz:'#ffe0a0',cl:[[6,30,1.5,0],[14,24,2.2,50],[23,34,1,90],[29,20,2,20]],sun:'#ffe9b0',w1:'#2a6a9a',w2:'#0a1c38',sky:['#1e2a5a','#2d3f78','#4a5a8a','#7a6a8a','#b0788a','#d98a80','#f0a070','#ffc080','#ffe0a0']},
 {n:'Efsane Girdap',pool:[39,36,37,20,10,38,11],boss:16,br:5,bb:5,acc:'#e65cff',cs:4,cc:'#e8b8ff',cd:'#8a5ac0',hz:'#d9a8ff',cl:[[8,24,2,10],[17,30,1.3,80],[26,22,2.6,40]],sun:'#ffc0d0',w1:'#5a3a9a',w2:'#150a30',sky:['#1a1040','#321860','#54207a','#7a2a8a','#a63a90','#d04a90','#f0608a','#ff8a8a','#ffb8a0']}];
const CAT={
 rod:{t:'Olta',n:['Bambu olta','Fiber olta','Karbon olta','Usta olta','Titanyum olta','Kristal olta'],c:[0,80,300,900,2500,6500],e:i=>'Kalama dayanıklılığı %'+[100,135,170,210,260,320][i]},
 reel:{t:'Makara',n:['Eski makara','Dişli makara','Hassas makara','Usta makara','Turbo makara','Elmas makara'],c:[0,60,250,800,2200,6000],e:i=>'Çekme hızı %'+[100,130,170,220,280,350][i]},
 line:{t:'Misina',n:['İnce misina','Örgü misina','Çelik misina','Usta misina','Kevlar misina','Efsane misina'],c:[0,60,250,800,2200,6000],e:i=>i?'Balık %'+[0,20,38,55,68,78][i]+' daha yavaş misina alır':'Standart misina'},
 bait:{t:'Yem',n:['Solucan','Karides','Parlak yem','Canlı balık','Mürekkep yemi','Efsane yem'],c:[0,100,400,1200,3500,9000],e:i=>'Büyük balık şansı: '+['düşük','biraz','orta','yüksek','çok yüksek','en yüksek'][i]}};
const NETS=[{n:'Basit Ağ',cap:12,rate:6,c:150,lv:2},{n:'Örgü Ağ',cap:30,rate:12,c:500,lv:5},{n:'Çelik Ağ',cap:60,rate:20,c:1400,lv:9},{n:'Büyük Ağ',cap:110,rate:32,c:3500,lv:14},{n:'Efsane Ağ',cap:200,rate:50,c:8000,lv:19}];
const GMAX=[3.2,4.3,5.4,6.7,8.3,10.2],LBR=[2.4,3.4,4.5,5.8,7.3,9.2],RM=[1,1.3,1.7,2.2,2.8,3.5],LM=[1,.8,.62,.45,.32,.22],UNL=[1,3,6,10,15,20];
const RC=['#b08a5a','#4fa58a','#3a3a4a','#ffd23f','#d94f4f','#b46cff'],RACC=['#7a5a30','#cfe9e0','#6ee7ff','#ffffff','#ffd0a0','#ffe6ff'],REC=['#8a8a8a','#c9d6df','#6e8bd9','#ffd23f','#d94f4f','#b46cff'],LC=['#f4ecd8','#9fe0c0','#cfd8e6','#ffd23f','#ffb3b3','#e0b3ff'];
const BOB=[['#d9534f','#ffffff'],['#ff9a3c','#ffe08a'],['#6ee7ff','#ffffff'],['#ffd23f','#fff3c4'],['#ff5fa2','#fff3c4'],['#b46cff','#6ee7ff']];
const TC=['#b08a5a','#7fd1b9','#6e8bd9','#ffd23f','#ff7b7b','#c58bff'];
const need=l=>30+20*l;
const CUR=['','','','',''];
const KEY='olta-v2';
function fresh(){return{m:0,mm:null,bb:[0,0,0,0,0],arm:false,sb:{},sba:null,bo:{xp:0,gold:0},og:null,eg:null,nick:'',tut:null,stat:{c:0,r:0,sn:0,hv:0,hn:'',b:0,e:0,bs:0,hk:0,pl:0,mc:[0,0,0,0,0]},ach:{},achN:{},dec:{own:{},eq:{a:null,b:null}},cos:{own:{genc:true,kirmizi_kep:true},eq:{skin:'genc',hat:'kirmizi_kep',face:null,rod:null}},rod:0,reel:0,line:0,bait:0,own:{rod:0,reel:0,line:0,bait:0},xp:0,lvl:1,rec:{},map:0,mapMax:0,net:{lvl:0,f:0,t:Date.now()},q:{d:{k:'',l:[]},w:{k:'',l:[]},m:{},ns:0},set:{snd:1,mus:1,vib:1,left:0},seen:Date.now()}}
let S=fresh(),toast='',toastT=0;
try{const q=JSON.parse(localStorage.getItem(KEY));if(q){S=Object.assign(fresh(),q);S.set=Object.assign(fresh().set,q.set||{});S.net=Object.assign(fresh().net,q.net||{});S.q=Object.assign(fresh().q,q.q||{});S.cos=Object.assign(fresh().cos,q.cos||{});S.cos.own=Object.assign({genc:true,kirmizi_kep:true},S.cos.own);S.cos.eq=Object.assign({skin:'genc',hat:'kirmizi_kep',face:null,rod:null},S.cos.eq);S.stat=Object.assign(fresh().stat,q.stat||{});if(!Array.isArray(S.stat.mc))S.stat.mc=[0,0,0,0,0];S.dec=Object.assign(fresh().dec,q.dec||{});S.dec.eq=Object.assign({a:null,b:null},S.dec.eq);S.dec.own=S.dec.own||{};S.ach=q.ach||{};S.achN=q.achN||{};S.sb=q.sb||{};S.bo=Object.assign({xp:0,gold:0},q.bo||{})}}catch(e){}
if(!S.own)S.own={};['rod','reel','line','bait'].forEach(k=>{S.own[k]=Math.max(S.own[k]||0,S[k]||0)});
S.mapMax=Math.min(4,S.mapMax||0);if((S.map||0)>S.mapMax)S.map=S.mapMax;S.map=S.map||0;
if(Array.isArray(S.mm)){S.m=S.mm.reduce((a,b)=>a+(b||0),0)}S.mm=null;if(!Array.isArray(S.bb))S.bb=[0,0,0,0,0];
if(S.tut==null)S.tut=(S.lvl>1||Object.keys(S.rec||{}).length||S.stat.c)?5:0;
function save(){try{S.seen=Date.now();localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
let ac;function tone(f,d,ty,g){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),n=ac.createGain();o.type=ty;o.frequency.value=f;n.gain.value=g;n.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(n);n.connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
function beep(f,d,ty){if(S.set.snd)tone(f,d,ty||'square',.04)}
function buzz(n){try{S.set.vib&&navigator.vibrate&&navigator.vibrate(n)}catch(e){}}
const NOTES=[261.6,329.6,392,440,392,329.6,293.7,349.2];let mt=null,mi=0;
const BOSSN=[220,261.6,329.6,261.6,246.9,293.7,349.2,293.7];let mb=0;
// Müzik: menüler açıkken de çalmaya devam eder. Boss mücadelesinde hızlı, minor arpej + bas + davul; gerginlik yüksekken daha da hızlanır.
function music(){if(mt)return;mt=true;(function step(){const boss=st=='fight'&&f&&f.boss;
  if(S.set.mus){
    if(boss){tone(BOSSN[mb%8],.18,'square',.03);if(mb%2==0)tone(BOSSN[0]/2,.25,'sawtooth',.035);if(mb%4==0)tone(55,.15,'sine',.09);mb++}
    else tone(NOTES[mi++%NOTES.length],1,'sine',.02);
  }
  setTimeout(step,boss?(ten>.8?150:200):650);
})()}
addEventListener('pointerdown',music,{once:true});
// ---- görevler
const DAILY=['catchAny','catchFish','streak','release','hook'],WEEKLY=['catchAny','streak','release','earn'];
function rng(seed){let a=0;for(const ch of seed)a=(a*31+ch.charCodeAt(0))|0;return()=>{a=(a+0x6D2B79F5)|0;let t=Math.imul(a^(a>>>15),1|a);t=(t+Math.imul(t^(t>>>7),61|t)^t)^(t>>>14);return((t^(t>>>14))>>>0)/4294967296}}
function mk(t,per,R){
  const W2=per=='w',q={t,p:0,done:false,cl:false};
  if(t=='catchAny'){q.n=W2?40:5+fl(R()*4);q.c=W2?300:q.n*7;q.x=W2?150:q.n*5}
  else if(t=='catchFish'){const pl=[];for(let i=0;i<=S.mapMax;i++)pl.push(...MAPS[i].pool.slice(0,2));q.a=pl[fl(R()*pl.length)];q.n=2+fl(R()*3);q.c=q.n*20;q.x=q.n*12}
  else if(t=='streak'){q.n=W2?6:3;q.c=W2?260:70;q.x=W2?130:40}
  else if(t=='release'){q.n=W2?15:3;q.c=W2?220:40;q.x=W2?200:50}
  else if(t=='hook'){q.n=8;q.c=50;q.x=30}
  else if(t=='earn'){q.n=Math.round(400*(1+S.mapMax*1.5+S.lvl*.1)/10)*10;q.c=250;q.x=120}
  const sc=1+.1*(S.lvl-1);q.c=Math.round(q.c*sc);q.x=Math.round(q.x*sc);return q;
}
function mapQ(m){const M=MAPS[m],c=100*(m+1),xp=60*(m+1);return[
  {t:'mapCatch',m,n:8+2*m,p:0,done:false,cl:false,c:c,x:xp},
  {t:'mapFish',m,a:M.pool[Math.min(1,M.pool.length-1)],n:3,p:0,done:false,cl:false,c:fl(c*1.5),x:xp},
  {t:'boss',m,n:1,p:0,done:false,cl:false,c:c*4,x:xp*3}]}
function dk(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function wk(){const d=new Date();d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
function qSync(){
  const Q=S.q,d=dk(),w=wk();
  if(Q.d.k!==d){const R=rng('d'+d),pl=[...DAILY];Q.d={k:d,l:[0,1,2].map(()=>mk(pl.splice(fl(R()*pl.length),1)[0],'d',R))}}
  if(Q.w.k!==w){const R=rng('w'+w),pl=[...WEEKLY];Q.w={k:w,l:[0,1,2].map(()=>mk(pl.splice(fl(R()*pl.length),1)[0],'w',R))}}
  for(let i=0;i<=S.mapMax;i++)if(!Q.m[i])Q.m[i]=mapQ(i);
}
function allQ(){const L=[...S.q.d.l,...S.q.w.l];for(const k in S.q.m)L.push(...S.q.m[k]);return L}
function qEv(ev,d){
  qSync();let nw=0;
  for(const q of allQ()){
    if(q.done)continue;let add=0;
    if(ev=='catch'){
      if(q.t=='catchAny')add=1;
      else if(q.t=='catchFish'&&q.a==d.i)add=1;
      else if(q.t=='mapCatch'&&q.m==S.map)add=1;
      else if(q.t=='mapFish'&&q.m==S.map&&q.a==d.i)add=1;
      else if(q.t=='boss'&&d.boss&&q.m==S.map)add=1;
      else if(q.t=='streak')q.p=Math.min(q.n,S.q.ns);
    }else if(ev=='snap'){if(q.t=='streak')q.p=0}
    else if(ev=='release'&&q.t=='release')add=1;
    else if(ev=='hook'&&q.t=='hook')add=1;
    else if(ev=='earn'&&q.t=='earn')add=d.v;
    q.p+=add;if(q.p>=q.n){q.p=q.n;q.done=true;nw++}
  }
  return nw;
}
function qLbl(q){const M=MAPS[q.m];switch(q.t){
  case'catchAny':return q.n+' balık yakala';
  case'catchFish':return q.n+' '+FISH[q.a].n+' yakala';
  case'streak':return 'Hiç misina koparmadan '+q.n+' balık çek';
  case'release':return q.n+' balığı geri bırak';
  case'hook':return q.n+' kez tasmala';
  case'earn':return q.n+' altın kazan (satışla)';
  case'mapCatch':return M.n+': '+q.n+' balık yakala';
  case'mapFish':return M.n+': '+q.n+' '+FISH[q.a].n+' yakala';
  case'boss':return M.n+' bossunu yakala';}return''}
function addXp(n){S.xp+=n;const L=[];while(S.xp>=need(S.lvl)){S.xp-=need(S.lvl);S.lvl++;L.push('SEVİYE '+S.lvl+'!');if(UNL.includes(S.lvl))L.push('Yeni ekipman açıldı!')}return L}
// ---- ağ
function netTick(){const N=S.net,now=Date.now();if(!N.lvl){N.t=now;return}const n=NETS[N.lvl-1],h=Math.max(0,(now-N.t)/3600000);N.f=Math.min(n.cap,N.f+n.rate*h);N.t=now}
function netVal(){return Math.round(6*Math.pow(1.9,S.mapMax)*(1+.12*S.net.lvl))}
function collect(){netTick();const n=fl(S.net.f);if(n<1)return;S.m+=n*netVal();S.net.f-=n;beep(880,.12,'triangle');toast='Ağdan '+n*netVal()+' altın topladın';toastT=3;save();ui()}
// ---- çizim ve oyun
let K=4;
function rs(){const dpr=window.devicePixelRatio||1,avail=$('app').clientWidth;K=Math.max(1,fl(avail*dpr/W));cv.width=W*K;cv.height=H*K;cv.style.width=(W*K/dpr)+'px';cv.style.height=(H*K/dpr)+'px'}
addEventListener('resize',rs);rs();
let st='idle',t=0,wt=0,f=null,prog=0,ten=0,thr=0,nthr=1,hold=false,msg='',clock=0,step=3,lastLbl='',hintS='',msgS='',hintFight='',pend=null,resT=1.6,snapT=0,loose=false,tilt=0,biteT=1.5,bendS=0,hT=0,bossNext=false,tf=0;
const REST={x:83,y:80};
function kgs(k){return(k<1?k.toFixed(2):k<10?k.toFixed(1):''+Math.round(k)).replace('.',',')}
function pick(){
  const M=MAPS[S.map],pool=M.pool,n=pool.length;
  const bossOK=bossNext;
  let i,pos,boss=false,r;
  if(bossOK){i=M.boss;pos=n;boss=true;r=.5+Math.random()*.5}
  else{const al=Math.round(S.bait/5*(n-1)),ws=[];let sbt=(S.sba&&SB_BY[S.sba]&&(S.sb[S.sba]||0)>0)?SB_BY[S.sba]:null;if(sbt&&!pool.slice(0,al+1).some(p=>FISH[p].tg===sbt.tg))sbt=null;for(let q=0;q<=al;q++)ws.push((q>=al-2?1:0)+((sbt&&FISH[pool[q]].tg===sbt.tg)?4:0));let rr=Math.random()*ws.reduce((a,b)=>a+b,0);pos=0;for(;pos<ws.length-1;pos++){rr-=ws[pos];if(rr<0)break}if(sbt){S.sb[sbt.id]--;if(S.sb[sbt.id]<=0)S.sba=null}i=pool[pos];r=(Math.random()+Math.random()+Math.random())/3;if(Math.random()<.05)r=.9+Math.random()*.1}
  const b=FISH[i],kg=b.lo+(b.hi-b.lo)*r;
  return Object.assign({},b,{i,r,kg,pos,boss,P:b.s*(.75+.5*r),sz:b.w*(.8+.5*r),val:Math.max(1,Math.round(kg*b.pk))});
}
function end(m,sound,rt){msg=m;st='result';t=0;resT=rt||1.6;hold=false;ten=0;thr=0;sound&&beep(sound[0],sound[1],sound[2]);save();ui()}
function update(dt){
  clock+=dt;t+=dt;if(toastT>0)toastT-=dt;S.stat.pl+=dt;if(catHT>0)catHT-=dt;if(catST>0)catST-=dt;
  const tgT=(st=='idle'||st=='choice'||st=='result')?0:(st=='fight'?1+Math.min(1.2,ten)*.8:(st=='bite'?1+Math.abs(Math.sin(clock*9))*.15:1));tilt+=(tgT-tilt)*Math.min(1,dt*8);
  const bT=st=='fight'?Math.min(1.3,ten*1.1)+(thr>0?.25:0):(st=='bite'?.2+Math.abs(Math.sin(clock*9))*.4:((st=='wait'||st=='cast')?.12:0));bendS+=(bT-bendS)*Math.min(1,dt*10);
  if(st=='cast'&&t>.55){st='wait';t=0;wt=.8+Math.random()*1.1}
  else if(st=='wait'&&t>=wt){st='bite';t=0;biteT=1.2+Math.random()*.8;hT=0;beep(780,.12);buzz(40)}
  else if(st=='bite'){hT-=dt;if(hT<=0){buzz(8);hT=.22}if(t>biteT)end('Balık yemi alıp kaçtı...',[200,.25,'sawtooth'])}
  else if(st=='fight'){
    nthr-=dt;if(nthr<=0&&thr<=0){thr=.7;nthr=1.4+Math.random()*1.4;buzz(30)}
    if(thr>0)thr-=dt;
    const grip=step/8*GMAX[S.rod]*MOD.dm,Pc=f.P*(thr>0?1.35:1)+(hold?.5:0),ratio=grip/Pc,lm=LM[S.line]*MOD.ls,rm=RM[S.reel]*MOD.rm*MOD.rs,LB=LBR[S.line]*MOD.lb;loose=ratio<1;tf+=(Math.min(Pc,grip)-tf)*Math.min(1,dt*6);ten=tf/LB;
    
    if(ten>=.97)snapT+=dt;else snapT=Math.max(0,snapT-dt*1.5);
    if(hold){if(ratio>=1)prog+=.34*rm*(1-.45*(step-1)/7)/f.sz*dt;else prog-=.24*(1-ratio)*lm*dt}
    else prog-=(.035*f.P+(ratio<1?.24*(1-ratio)*lm:0))*dt;
    hT-=dt;if(hT<=0){let d=0,iv=.3;if(loose){d=10;iv=.11}else if(ten>.9){d=45;iv=.07}else if(ten>.6){d=28;iv=.11}else if(ten>.3){d=16;iv=.18}else if(hold){d=6;iv=.28}d=Math.round(d*(.7+f.P/4)*(thr>0?1.4:1));if(d>0)buzz(d);hT=iv}
    hintFight=ten>.85?'ÇOK SIKI ↓ (misina kopar)':(ratio<1?'KALAMA ALIYOR ↑ (sıkılaştır)':(grip>Pc*2&&step>1?'Fazla sert ↓ (çekme yavaşlıyor)':'Sağ: ÇEK   Sol: KALAMA'));
    if(f.boss&&t<2.5)hintFight='BOSS BALIĞI!';
    if(snapT>.35){S.q.ns=0;S.stat.sn++;catST=1.2;qEv('snap');end('Misina koptu!',[120,.3,'sawtooth'])}
    else if(prog>=1){
      const nw=S.rec[f.i]==null,rc=!nw&&f.kg>S.rec[f.i];
      S.rec[f.i]=Math.max(S.rec[f.i]||0,f.kg);
      const xp=Math.round((6+(S.map*3+f.pos)*5+f.r*8)*(f.boss?3:1));pend={xp,val:f.val};
      S.q.ns++;const qn=qEv('catch',f);{const SS=S.stat;SS.c++;SS.mc[S.map]=(SS.mc[S.map]||0)+1;if(f.kg>SS.hv){SS.hv=f.kg;SS.hn=f.n}if(f.boss)SS.b++;SS.bs=Math.max(SS.bs,S.q.ns);catHT=f.boss?2:1.2;if((S.tut|0)<3)S.tut=3}
      const L=[];if(f.boss)L.push('BOSS BALIK!');if(nw)L.push('YENİ TÜR!');else if(rc)L.push('YENİ REKOR!');L.push(f.n,kgs(f.kg)+' kg');
      if(f.boss){if(S.mapMax==S.map&&S.map<4){S.mapMax=S.map+1;L.push('Yeni bölge açıldı:\n'+MAPS[S.map+1].n)}else if(S.map==4)L.push('Efsane tamamlandı!')}
      if(qn)L.push('Görev tamamlandı!');
      msg=L.join('\n');st='choice';hold=false;ten=0;thr=0;
      sellB.textContent='SAT\n+'+f.val+'🪙  +'+xp+' XP';relB.textContent='GERİ BIRAK\n+'+(xp*2)+' XP';
      beep(f.boss?1200:nw||rc?990:660,.2,'triangle');save();ui();
    }else if(prog<=0)end('Balık kaçtı...',[200,.25,'sawtooth']);
  }else if(st=='result'&&t>resT){st='idle';t=0}
  const l=(st=='fight'||st=='bite')?'ÇEK':st=='idle'?'AT':st=='result'?'TAMAM':'...';
  if(l!=lastLbl){reelEl.textContent=l;lastLbl=l}
}
function finish(sell){
  if(st!='choice'||!pend)return;const p=pend,gm=S.bo.gold>0?1.25:1,xm=S.bo.xp>0?1.5:1;p.val=Math.round(p.val*gm);const gain=Math.round((sell?p.xp:p.xp*2)*xm);if(S.bo.xp>0)S.bo.xp--;if(S.bo.gold>0)S.bo.gold--;
  let nq=0;if(sell){S.m+=p.val;S.stat.e+=p.val;nq=qEv('earn',{v:p.val})}else{S.stat.r++;nq=qEv('release')}if(S.tut==3)S.tut=4;
  const L=[sell?'Satıldı!':'Salındı!',(sell?'+'+p.val+'🪙  ':'')+'+'+gain+' XP'];
  const up=addXp(gain);L.push(...up);if(nq)L.push('Görev tamamlandı!');
  pend=null;end(L.join('\n'),up.length?[1100,.3,'triangle']:[sell?520:700,.12,'triangle'],up.length||nq?2.6:1.5);
}
function R(c,a,b,w,h,al){x.globalAlpha=al==null?1:al;x.fillStyle=c;x.fillRect(fl(a),fl(b),w,h);x.globalAlpha=1}
function disc(cx,cy,r,c,al){for(let j=-r;j<=r;j++){const w=fl(Math.sqrt(r*r-j*j)+.5);R(c,cx-w,cy+j,2*w+1,1,al)}}
function ell(cx,cy,rx,ry,c){for(let j=-ry;j<=ry;j++){const w=fl(rx*Math.sqrt(1-(j*j)/(ry*ry+.01))+.5);R(c,cx-w,cy+j,2*w+1,1)}}
function curveG(rc,p0,p1,p2,col,s){let px=null,py=null;for(let i=0;i<=40;i++){const u=i/40,a=(1-u)*(1-u),b=2*u*(1-u),e=u*u,qx=fl(a*p0[0]+b*p1[0]+e*p2[0]),qy=fl(a*p0[1]+b*p1[1]+e*p2[1]);if(qx!==px||qy!==py){rc(typeof col=='function'?col(i):col,qx,qy,s,s);px=qx;py=qy}}}
function bobber(rc,px,py,tier){
  const a=BOB[tier][0],b=BOB[tier][1];
  rc(a,px-1,py-3,3,1);rc(a,px-2,py-2,5,1);rc(b,px-2,py-1,5,1);rc(b,px-1,py,3,1);
  if(tier==2)rc('#fff',px,py-3,1,1);
  if(tier>=3){const fc=['#ffd23f','#ff7b7b','#c58bff'][tier-3];rc(fc,px-2,py+2,4,2);rc(fc,px+2,py+1,1,4);rc('#1a1626',px-1,py+2,1,1)}
}
function gear(rc,P){
  const bd=P.bend||0,tt=[P.t[0]+bd*3,P.t[1]+bd*9],cc=P.bend!==undefined?[P.b[0]+(P.t[0]-P.b[0])*.6,P.b[1]+(P.t[1]-P.b[1])*.6]:P.c;
  curveG(rc,P.b,cc,tt,i=>(i==10||i==20||i==30)?(RS.acc||RACC[S.rod]):(RS.base||RC[S.rod]),2);
  const r=P.reel,rcl=REC[S.reel];
  rc(rcl,r[0]-2,r[1]-1,5,3);rc(rcl,r[0]-1,r[1]-2,3,5);rc('#1a1626',r[0],r[1],1,1);
  if(S.reel>=2)rc(rcl,r[0]+3,r[1]-1,2,1);if(S.reel>=3)rc('#fff',r[0]-2,r[1]-2,1,1);
  if(P.e)curveG(rc,tt,P.m,P.e,P.lc||LC[S.line],1);
  if(P.bob)bobber(rc,P.e[0],P.e[1],S.bait);
}
function mix(a,b,u){const p=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const A=p(a),B=p(b);return'rgb('+A.map((v,i)=>fl(v+(B[i]-v)*u)).join(',')+')'}
function bang(cx,cy,c,s){R(c,cx-s,cy,2*s,5*s,1);R(c,cx-s,cy+6*s,2*s,2*s,1)}
function fishPos(){const k=Math.max(0,Math.min(1,prog));return{x:fl((84+Math.sin(clock*2.2)*8)*(1-k)+46*k+(thr>0?(Math.random()-.5)*5:0)),y:fl(126*(1-k)+54*k+(thr>0?(Math.random()-.5)*3:0))}}
function drawFish(p,fi){
  const rx=Math.min(24,fl(4+fi.sz*2.4)),ry=Math.min(10,fl(2+fi.sz*.9));
  ell(p.x,p.y,rx,ry,fi.c);for(let j=-ry;j<=ry;j++){const w=fl((ry+2)*(1-Math.abs(j)/(ry+1)));R(fi.c,p.x+rx,p.y+j,w+1,1)}
  R('rgba(0,0,0,.22)',p.x-rx+3,p.y+1,rx*2-5,1);R('#1a1626',p.x-rx+2,p.y-1,2,2);
  if(fi.boss){const cy=p.y-ry-3;R('#ffd23f',p.x-4,cy,9,2);R('#ffd23f',p.x-4,cy-2,2,2);R('#ffd23f',p.x,cy-2,2,2);R('#ffd23f',p.x+3,cy-2,2,2)}
}
function isle(cx,w,h,c){for(let j=0;j<h;j++){const ww=Math.round(w*(j+1)/h);R(c,cx-fl(ww/2),44-h+j,ww,1,.9)}}
function deco(m){
  const c='#241633';
  if(m==0){R(c,58,41,12,3,.9);R(c,63,34,1,7,.9);R(c,64,35,5,5,.9)}
  else if(m==1){isle(70,26,7,c);isle(104,34,11,c)}
  else if(m==2){isle(104,44,16,c);isle(66,16,7,c)}
  else if(m==3){R(c,100,30,6,14,.95);R(c,99,28,8,2,.95);R('#ffe08a',101,24,4,4);R(c,98,43,10,1,.95);isle(72,20,5,c)}
  else{for(let k=0;k<4;k++){const rr=10+k*12+(fl(clock*3)%2);for(let a=0;a<48;a++){const an=a/48*6.283;R('#e8b8ff',84+Math.cos(an)*rr*1.6,112+Math.sin(an)*rr*.4,1,1,.28)}}}
}
/* ====================================================================
   KARAKTER & KOZMETİK SİSTEMİ
   --------------------------------------------------------------------
   1) VERİ YAPISI
      SKINS[]  : hazır tam karakterler  {id,name,price,unlocked,px,pal,arm,hand,anchors,anim?,sheet?}
      ITEMS[]  : takılabilir eşyalar    {id,name,category,price,unlocked,spriteOffset:{x,y},px,pal,sheet?,rodPal?}
                 category: 'hat' (şapka) | 'face' (gözlük/yüz) | 'rod' (olta kaplaması)
      Oyuncu durumu (localStorage, S içinde): S.cos={own:{id:true}, eq:{skin,hat,face,rod}}
      Fiyatlar 'baz fiyat'tır; satın alırken bulunduğun haritanın parasıyla çarpanla (CMUL) ödenir.
   2) ANCHOR / OFFSET MANTIĞI
      Her karakterin anchors={head:[x,y],face:[x,y],rod:[x,y]} noktaları vardır (sprite'ın sol-üstüne göre).
      Bir eşya, kendi kategorisinin anchor'una + spriteOffset kadar kaydırılarak sol-üst köşesi çizilir.
      Animasyon karesi (idle/cast/bite/reel) üst gövdeyi dx,dy kadar kaydırır; şapka ve gözlük de onunla gider.
   3) PLACEHOLDER ↔ GERÇEK SPRITE SHEET
      px+pal      : harf matrisi + palet (test için renk blokları, görsel gerekmez)
      sheet       : gerçek görsel. Tanımlıysa ve yüklendiyse placeholder yerine bu çizilir:
        SKINS[i].sheet={src:'data:image/png;base64,...',
                        frames:{idle:[{x,y,w,h,a:{head:[..],face:[..],rod:[..]}},..],cast:[..],bite:[..],reel:[..]}}
        ITEMS[i].sheet={src:'data:image/png;base64,...',rect:{x,y,w,h}}
      Çizimde imageSmoothingEnabled=false kullanılır (piksel bozulması olmaz).
   ==================================================================== */
const CHAR_X=12,CHAR_Y=25;
const CMUL=[1,1,1,1,1];
const SKINS=[
 {id:'genc',name:'Genç Hevesli',price:0,unlocked:true,arm:'#3d5a80',hand:'#e8c9a0',
  pal:{h:'#6b4a2a',s:'#e8c9a0',e:'#1a1626',b:'#3d5a80',k:'#2c4263',p:'#2a2340',f:'#1a1626'},
  px:['............','............','............','....hhhhh...','....hsssh...','....sssse...','....sssss...','.....sss....','...bbbbbbb..','...bbbbbbb..','...bbbbbbb..','...bbbbbbb..','...bbbbbbb..','...bbbbbbb..','...kkkkkkk..','...bbbbbbb..','....pp.pp...','....pp.pp...','....ff.ff...']},
 {id:'usta',name:'Usta Balıkçı',price:500,unlocked:false,arm:'#e8b830',hand:'#e8c9a0',
  pal:{g:'#b8b8c4',s:'#e8c9a0',e:'#1a1626',w:'#f0f0f0',y:'#e8b830',k:'#7a5a10',n:'#2a3a6a',o:'#8a4a2a'},
  px:['............','............','............','....ggggg...','....gsssg...','....sssse...','....wwwww...','.....www....','...yyyyyyy..','...yyyyyyy..','...yyyyyyy..','...yyyyyyy..','...yyyyyyy..','...yyyyyyy..','...kkkkkkk..','...yyyyyyy..','....nn.nn...','....nn.nn...','...ooo.ooo..']},
 {id:'dalgic',name:'Dalgıç',price:1200,unlocked:false,arm:'#1f8a9a',hand:'#e8c9a0',
  pal:{k:'#1a1a24',s:'#e8c9a0',e:'#1a1626',t:'#1f8a9a',o:'#ff8a3c',f:'#ff8a3c'},
  px:['............','............','............','....kkkkk...','....ksssk...','....ksssek..','....ksssk...','.....kkk....','...ottttto..','...ottttto..','...ottttto..','...ottttto..','...ottttto..','...ottttto..','...kkkkkkk..','...ttttttt..','....tt.tt...','....tt.tt...','..ffff.ffff.']}
];
const ITEMS=[
 {id:'kirmizi_kep',name:'Kırmızı Kep',category:'hat',price:0,unlocked:true,spriteOffset:{x:-4,y:-3},pal:{r:'#d9534f',b:'#b83c3a'},px:['.rrrrrrr.','.rrrrrrr.','.rrrrrrr.','bbbbbbbbb']},
 {id:'hasir_sapka',name:'Hasır Şapka',category:'hat',price:120,unlocked:false,spriteOffset:{x:-5,y:-3},pal:{y:'#e8c860',r:'#d9534f'},px:['...yyyyy...','...yyyyy...','...rrrrr...','yyyyyyyyyyy']},
 {id:'kaptan_sapka',name:'Kaptan Şapkası',category:'hat',price:300,unlocked:false,spriteOffset:{x:-4,y:-3},pal:{w:'#f0f0f0',n:'#2a3a6a',g:'#ffd23f',k:'#14141c'},px:['.wwwwwww.','wwwwwwwww','nnnngnnnn','.kkkkkkk.']},
 {id:'mavi_bere',name:'Mavi Bere',category:'hat',price:150,unlocked:false,spriteOffset:{x:-3,y:-3},pal:{b:'#4a7ae0',o:'#e8e8f0'},px:['..bbb..','.bbbbb.','bbbbbbb','ooooooo']},
 {id:'altin_tac',name:'Altın Taç',category:'hat',price:800,unlocked:false,spriteOffset:{x:-4,y:-4},pal:{g:'#ffd23f',r:'#d9534f'},px:['g...g...g','gg.ggg.gg','ggggggggg','grgrgrgrg']},
 {id:'gunes_gozluk',name:'Güneş Gözlüğü',category:'face',price:100,unlocked:false,spriteOffset:{x:-3,y:0},pal:{k:'#14141c'},px:['kkkkkkk','.kk.kk.']},
 {id:'yuvarlak_gozluk',name:'Yuvarlak Gözlük',category:'face',price:80,unlocked:false,spriteOffset:{x:-3,y:-1},pal:{y:'#e8c860'},px:['.yy.yy.','y..y..y','.yy.yy.']},
 {id:'dalis_maske',name:'Dalış Maskesi',category:'face',price:250,unlocked:false,spriteOffset:{x:-3,y:-1},pal:{b:'#2a4a9a',c:'#6ee7ff'},px:['bbbbbbb','bcccccb','bbbbbbb']},
 {id:'ch_yildiz',name:'Yıldız Anahtarlık',category:'charm',map:0,price:40,unlocked:false,spriteOffset:{x:0,y:0},pal:{y:'#ffd23f'},px:['..y..','yyyyy','.yyy.','.y.y.','y...y']},
 {id:'ch_kalp',name:'Kalp Takısı',category:'charm',map:0,price:40,unlocked:false,spriteOffset:{x:0,y:0},pal:{r:'#ff6f91'},px:['.r.r.','rrrrr','.rrr.','..r..']},
 {id:'ch_balik',name:'Mini Balık',category:'charm',map:1,price:120,unlocked:false,spriteOffset:{x:0,y:0},pal:{b:'#6ee7ff',e:'#1a1626'},px:['..bbb.','bbbebb','..bb.b']},
 {id:'ch_can',name:'Çıngırak',category:'charm',map:1,price:150,unlocked:false,spriteOffset:{x:0,y:0},pal:{y:'#ffd23f',k:'#7a5a10'},px:['.yy.','yyyy','yyyy','kkkk','.kk.']},
 {id:'ch_pence',name:'Kedi Pençesi',category:'charm',map:2,price:400,unlocked:false,spriteOffset:{x:0,y:0},pal:{p:'#e8924a'},px:['p.p.p','ppppp','.ppp.','.ppp.']},
 {id:'ch_anahtar',name:'Eski Anahtar',category:'charm',map:2,price:450,unlocked:false,spriteOffset:{x:0,y:0},pal:{y:'#e8c860'},px:['.yyy.','y...y','.yyy.','..y..','..yy.']},
 {id:'ch_kabuk',name:'Deniz Kabuğu',category:'charm',map:3,price:1200,unlocked:false,spriteOffset:{x:0,y:0},pal:{s:'#f0d8c0',d:'#c9a080'},px:['.sss.','sdsds','sssss','.sss.']},
 {id:'ch_fener',name:'Mini Fener',category:'charm',map:3,price:1400,unlocked:false,spriteOffset:{x:0,y:0},pal:{k:'#3c4052',y:'#ffe08a'},px:['.kk.','kyyk','kyyk','kyyk','.kk.']},
 {id:'ch_kristal',name:'Kristal Tılsım',category:'charm',map:4,price:3000,unlocked:false,spriteOffset:{x:0,y:0},pal:{c:'#c58bff',w:'#ffffff'},px:['.c.','ccc','cwc','ccc','.c.']},


 {id:'ch_ay',name:'Ay Tılsımı',category:'charm',map:4,price:3500,unlocked:false,spriteOffset:{x:0,y:0},pal:{y:'#fff3a0'},px:['.yyy.','yy...','yy...','yy...','.yyy.']}
];
const SK_BY={},IT_BY={};
SKINS.forEach(s=>{s.anchors=s.anchors||{head:[6,3],face:[6,5],rod:[12,11]};s.legRow=16;SK_BY[s.id]=s});
ITEMS.forEach(i=>{IT_BY[i.id]=i});
// Animasyon döngüleri: dur=kare süresi(sn), loop=döngü mü, dx/dy=üst gövde kayması, ax/ay=el(olta tutuş noktası) kayması
const ANIM={
 idle:{dur:.5,loop:1,f:[{dx:0,dy:0,ax:0,ay:0},{dx:0,dy:1,ax:0,ay:1}]},
 cast:{dur:.25,loop:0,f:[{dx:-1,dy:0,ax:-2,ay:-3},{dx:1,dy:0,ax:2,ay:1}]},
 bite:{dur:.12,loop:1,f:[{dx:0,dy:0,ax:0,ay:-1},{dx:-1,dy:1,ax:-1,ay:1}]},
 reel:{dur:.18,loop:1,f:[{dx:-1,dy:0,ax:-1,ay:0},{dx:-2,dy:0,ax:-2,ay:1}]}
};
const IMG={};
function imgOf(src){if(!src)return null;let e=IMG[src];if(!e){e=IMG[src]=new Image();e.src=src}return(e.complete&&e.naturalWidth)?e:null}
let RS={};
function eqCfg(){const e=S.cos.eq;return{skin:e.skin,hat:e.hat,face:e.face,rod:e.rod,charm:e.charm}}
function rodSkinFor(cfg){const it=cfg.rod&&IT_BY[cfg.rod];return(it&&it.rodPal)||{}}
function charAnim(){return st=='cast'?'cast':st=='bite'?'bite':st=='fight'?'reel':'idle'}
function charTk(){return st=='cast'?t:clock}
// Harf matrisini piksel piksel çizer. split: bu satırdan itibaren (bacaklar) kaydırılmaz.
function drawMat(ctx,mat,pal,ox,oy,split,ux,uy){
  ux=ux||0;uy=uy||0;
  for(let j=0;j<mat.length;j++){const row=mat[j],up=(split==null||j<split);
    for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.'||ch===' ')continue;const c=pal[ch];if(!c)continue;ctx.fillStyle=c;ctx.fillRect(ox+i+(up?ux:0),oy+j+(up?uy:0),1,1)}}
}
function pxLine(ctx,c,x0,y0,x1,y1){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);ctx.fillStyle=c;for(let i=0;i<=n;i++)ctx.fillRect(Math.round(x0+(x1-x0)*i/n),Math.round(y0+(y1-y0)*i/n),2,2)}
function charFrame(SK,anim,tk,lean){
  const A=(SK.anim||ANIM)[anim]||ANIM.idle;tk=Math.max(0,tk||0);let i=Math.floor(tk/A.dur);i=A.loop?i%A.f.length:Math.min(A.f.length-1,i);
  const f=A.f[i];return{dx:f.dx-(lean||0),dy:f.dy,ax:f.ax-(lean||0),ay:f.ay,i};
}
// Eşyayı anchor noktasına (+spriteOffset) oturtup çizer
function drawItem(ctx,it,a){
  if(!it)return;const so=it.spriteOffset||{x:0,y:0},px=a[0]+so.x,py=a[1]+so.y,im=it.sheet&&imgOf(it.sheet.src);
  if(im){const r=it.sheet.rect;ctx.drawImage(im,r.x,r.y,r.w,r.h,px,py,r.w,r.h)}
  else if(it.px)drawMat(ctx,it.px,it.pal,px,py);
}
/* KATMANLI ÇİZİM: 1) temel karakter 2) kol/el 3) yüz aksesuarı 4) şapka. Döndüğü değer: olta tutuş noktası (rx,ry). */
function renderChar(ctx,cfg,anim,tk,opt){
  opt=opt||{};ctx.imageSmoothingEnabled=false;
  const SK=SK_BY[cfg.skin]||SKINS[0],fr=charFrame(SK,anim,tk,opt.lean),ox=CHAR_X,oy=CHAR_Y;
  const sh=SK.sheet&&imgOf(SK.sheet.src);let an=SK.anchors;
  if(sh){const list=SK.sheet.frames[anim]||SK.sheet.frames.idle,r=list[Math.min(fr.i,list.length-1)];an=r.a||an;ctx.drawImage(sh,r.x,r.y,r.w,r.h,ox+fr.dx,oy+fr.dy,r.w,r.h)}
  else{
    drawMat(ctx,SK.px,SK.pal,ox,oy,SK.legRow,fr.dx,fr.dy);
    pxLine(ctx,SK.arm,ox+9+fr.dx,oy+10+fr.dy,ox+an.rod[0]+fr.ax-1,oy+an.rod[1]+fr.ay);
    ctx.fillStyle=SK.hand;ctx.fillRect(ox+an.rod[0]+fr.ax-1,oy+an.rod[1]+fr.ay,2,2);
  }
  const hd=[ox+an.head[0]+fr.dx,oy+an.head[1]+fr.dy],fc=[ox+an.face[0]+fr.dx,oy+an.face[1]+fr.dy];
  drawItem(ctx,cfg.face&&IT_BY[cfg.face],fc);
  drawItem(ctx,cfg.hat&&IT_BY[cfg.hat],hd);
  const cm=cfg.charm&&IT_BY[cfg.charm];
  if(cm){const hx=ox+an.rod[0]+fr.ax,hy=oy+an.rod[1]+fr.ay,sw=Math.round(Math.sin(clock*2.2));ctx.fillStyle='#e8d9a0';ctx.fillRect(hx-1,hy+2,1,2);drawMat(ctx,cm.px,cm.pal,hx-2+sw,hy+4)}
  return{rx:ox+an.rod[0]+fr.ax,ry:oy+an.rod[1]+fr.ay};
}
/* ===== BAŞARIMLAR, SÜSLER, KEDİ ===== */
const popEl=$('pop');
function pop(m){popEl.classList.remove('on');void popEl.offsetWidth;popEl.textContent=m;popEl.classList.add('on')}
// Süsler: px/pal ile placeholder; slot: 'a' (x=1) ve 'b' (x=8). map: hangi haritanın dükkanında satılır.
const DECOR=[
 {id:'d_fener',name:'Fener',map:0,price:80,glow:'#ffe08a',pal:{k:'#2a2d3a',y:'#ffe08a'},px:['..k..','.kyk.','.kyk.','..k..','..k..','..k..','..k..','.kkk.']},
 {id:'d_saksi',name:'Çiçek Saksısı',map:0,price:60,pal:{r:'#ff6f91',g:'#4aa860',t:'#b05a3a'},px:['.r.r.','.ggg.','.ttt.','.ttt.','..t..']},
 {id:'d_fici',name:'Fıçı',map:1,price:250,pal:{b:'#8a4a3a',k:'#3a1f18'},px:['.bbb.','bbbbb','kkkkk','bbbbb','.bbb.']},
 {id:'d_mercan',name:'Mercan Süsü',map:1,price:300,pal:{p:'#ff6f91'},px:['p...p','pp.pp','.ppp.','..p..','..p..']},
 {id:'d_bayrak',name:'Kızıl Bayrak',map:2,price:800,pal:{k:'#3a2a28',r:'#d9534f'},px:['krrr.','krrrr','krrr.','k....','k....','k....','k....','kk...']},
 {id:'d_odun',name:'Odun Yığını',map:2,price:900,pal:{l:'#8a5a3a',d:'#5a3a22'},px:['.lll.','ldldl','lllll','ldldl']},
 {id:'d_halat',name:'Halat Yığını',map:3,price:2200,pal:{r:'#e8d9a0'},px:['.rrr.','rr.rr','.rrr.']},
 {id:'d_feneri',name:'Mini Deniz Feneri',map:3,price:2500,glow:'#ffe08a',pal:{y:'#ffe08a',w:'#e8e8e8',r:'#d9534f'},px:['.yy.','.ww.','.rr.','.ww.','.rr.','wwww','wwww']},
 {id:'d_kristal',name:'Kristal',map:4,price:6000,glow:'#e8b8ff',pal:{c:'#c58bff',w:'#f0d8ff'},px:['..c..','.ccc.','.cwc.','ccwcc','ccccc','.ccc.']},
 {id:'d_kure',name:'Parlayan Küre',map:4,price:7000,glow:'#6ee7ff',float:1,pal:{o:'#6ee7ff',w:'#ffffff'},px:['.ooo.','owooo','ooooo','ooooo','.ooo.']}
];
const DEC_BY={};DECOR.forEach(d=>{DEC_BY[d.id]=d});
function drawDecor(){
  ['a','b'].forEach((k,i)=>{const id=S.dec.eq[k],d=id&&DEC_BY[id];if(!d)return;
    const ox=i?8:1,oy=44-d.px.length+(d.float?Math.round(Math.sin(clock*2+i)*1):0);
    if(d.glow)R(d.glow,ox-2,oy-2,d.px[0].length+4,d.px.length+4,.12+.05*Math.sin(clock*3+i));
    drawMat(x,d.px,d.pal,ox,oy);
  });
}
// Kedi (Pamuk): yakalama sayısı arttıkça karaktere yaklaşır; yakalayınca zıplar, misina kopunca üzgün durur.
const CATX=[33,31,29,27,26],CAT_TH=[0,15,40,80,150];
const CATP={o:'#e8924a',d:'#b8642a',e:'#1a1626'};
const CATF=[['o.o...o','ooo...o','oeo..oo','ooooooo','dooodoo','oo.o.oo'],['o.o....','ooo....','oeo....','ooooooo','dooodoo','oo.o.oo']];
let catHT=0,catST=0,lastCat=-1;
function catLv(){let l=0;CAT_TH.forEach((t,i)=>{if(S.stat.c>=t)l=i});return l}
function drawCat(){
  const cx=CATX[catLv()];let cy=38,fr=fl(clock*1.6)%2;
  if(catST>0)fr=1;else if(st=='bite')cy-=fl(clock*10)%2;
  let hp=0;
  if(catHT>0){const u=1-Math.min(1,catHT/1.2);cy-=Math.round(Math.sin(u*Math.PI)*5);hp=1}
  drawMat(x,CATF[fr],CATP,cx,cy);
  if(hp){const hx=cx+1,hy=cy-6;R('#ff6f91',hx,hy,1,1);R('#ff6f91',hx+2,hy,1,1);R('#ff6f91',hx,hy+1,3,1);R('#ff6f91',hx+1,hy+2,1,1)}
  if(catST>0)R('#6ee7ff',cx+5,cy-1,1,2,.9);
}
// Başarımlar: v()=ilerleme, t=hedef, it=ödül eşya/karakter/süs id'si, xp=ödül XP
const nSp=()=>Object.keys(S.rec).length,nBoss=()=>MAPS.filter(m=>S.rec[m.boss]!=null).length;
const ACH=[
 {id:'first',n:'İlk Balık',d:'İlk balığını yakala',t:1,v:()=>S.stat.c,it:'hasir_sapka',xp:30},
 {id:'c50',n:'Balık Avcısı',d:'50 balık yakala',t:50,v:()=>S.stat.c,it:'mavi_bere',xp:80},
 {id:'c200',n:'Usta Olta',d:'200 balık yakala',t:200,v:()=>S.stat.c,it:'yuvarlak_gozluk',xp:200},
 {id:'boss1',n:'İlk Boss',d:'Bir boss balığı yakala',t:1,v:nBoss,it:'kaptan_sapka',xp:150},
 {id:'boss5',n:'Efsane Avcı',d:'5 boss balığını da yakala',t:5,v:nBoss,it:'altin_tac',xp:600},
 {id:'col10',n:'Koleksiyoncu',d:'10 farklı tür yakala',t:10,v:nSp,it:'gunes_gozluk',xp:200},
 {id:'col21',n:'Tam Koleksiyon',d:'Tüm balık türlerini yakala',t:FISH.length,v:nSp,it:'ch_kristal',xp:800},
 {id:'heavy',n:'Ağır Sıklet',d:'100 kg üstü balık yakala',t:100,v:()=>S.stat.hv,it:'dalis_maske',xp:250},
 {id:'calm',n:'Sakin El',d:'Misina koparmadan 10 balık çek',t:10,v:()=>S.stat.bs,it:'ch_fener',xp:150},
 {id:'rel25',n:'Doğa Dostu',d:'25 balığı geri bırak',t:25,v:()=>S.stat.r,it:'ch_kabuk',xp:150},
 {id:'net',n:'Ağcı',d:'İlk ağını satın al',t:1,v:()=>S.net.lvl,it:'ch_balik',xp:100},
 {id:'lvl10',n:'Deneyimli',d:'10. seviyeye ulaş',t:10,v:()=>S.lvl,it:'d_saksi',xp:200},
 {id:'world',n:'Dünya Gezgini',d:'Son bölgeyi aç',t:4,v:()=>S.mapMax,it:'dalgic',xp:500}
];
function achCheck(){
  const nw=[];ACH.forEach(a=>{if(!S.achN[a.id]&&a.v()>=a.t){S.achN[a.id]=true;nw.push(a)}});
  if(nw.length){pop(nw.length==1?'Başarım: '+nw[0].n:nw.length+' yeni başarım hazır!');beep(990,.15,'triangle')}
}
function grant(id){if(SK_BY[id]||IT_BY[id])S.cos.own[id]=true;else if(DEC_BY[id])S.dec.own[id]=true}
/* ===== ÖZEL YEMLER, GÜÇLENDİRİCİLER ===== */
const TGN={s:'Sürü balıkları',d:'Dip balıkları',y:'Yırtıcı balıklar',k:'Derin ve yumuşakçalar',n:'Nadir balıklar'};
// Her adanın dükkanı kendi özel yemlerini satar (10'luk paket). Etiketle eşleşen balıkların gelme şansı ~5 kat artar.
const SBAITS=[
 {id:'sb0a',map:0,name:'Ekmek Kırıntısı',tg:'s',price:30},{id:'sb0b',map:0,name:'Midye',tg:'d',price:35},{id:'sb0c',map:0,name:'Küçük Balık',tg:'y',price:40},
 {id:'sb1a',map:1,name:'Mercan Kurdu',tg:'s',price:90},{id:'sb1b',map:1,name:'Mürekkep Ezmesi',tg:'k',price:110},{id:'sb1c',map:1,name:'Parlak Pul',tg:'y',price:120},
 {id:'sb2a',map:2,name:'Duman Tozu',tg:'s',price:260},{id:'sb2b',map:2,name:'Kızıl Karides',tg:'d',price:300},{id:'sb2c',map:2,name:'Közlenmiş Ahtapot',tg:'k',price:340},
 {id:'sb3a',map:3,name:'Gümüş Yem',tg:'s',price:700},{id:'sb3b',map:3,name:'Derin Yem',tg:'d',price:800},{id:'sb3c',map:3,name:'Kalamar Parçası',tg:'k',price:900},{id:'sb3d',map:3,name:'Kılıç Yemi',tg:'y',price:950},
 {id:'sb4a',map:4,name:'Parıltı Tozu',tg:'s',price:1800},{id:'sb4b',map:4,name:'Kristal Yem',tg:'d',price:2100},{id:'sb4c',map:4,name:'Girdap Yemi',tg:'k',price:2400},{id:'sb4d',map:4,name:'Hayalet Yem',tg:'n',price:3000}
];
const SB_BY={};SBAITS.forEach(d=>{SB_BY[d.id]=d});
// Güçlendiriciler: 10 yakalama boyunca XP ve/veya satış bonusu
const BOOST=[
 {map:0,id:'xp',name:'Liman Çayı',d:'10 yakalama: +%50 XP',price:60},
 {map:1,id:'gold',name:'Mercan Şerbeti',d:'10 yakalama: +%25 satış gelirleri',price:200},
 {map:2,id:'xp',name:'Kor Çayı',d:'10 yakalama: +%50 XP',price:600},
 {map:3,id:'gold',name:'Okyanus Tuzu',d:'10 yakalama: +%25 satış gelirleri',price:1800},
 {map:4,id:'both',name:'Girdap İksiri',d:'10 yakalama: +%50 XP ve +%25 satış',price:5000}
];
/* ===== EKİPMAN VARYANTLARI =====
   Her adanın dükkanı (kademe = harita+1) olta, makara ve misinadan 3'er çeşit satar.
   Varyantlar kademenin temel değerlerini çarpanlarla değiştirir: dm=fren, rs=olta çekme hızı, rm=makara hızı, ls=balığın misina alma hızı, lb=kopma sınırı */
const VAR=['a','b','c'],VI={a:0,b:1,c:2};
const GV={
 rod:{n:[['Bambu Olta'],['Fiber Olta','Sert Fiber Olta','Hafif Fiber Olta'],['Karbon Olta','Çelik Çekirdek Olta','İnce Karbon Olta'],['Usta Olta','Ağır Usta Olta','Çevik Usta Olta'],['Titanyum Olta','Dev Avı Oltası','Sprint Oltası'],['Kristal Olta','Kadim Kristal Olta','Rüzgar Kristal Olta']],
  v:[{dm:1,rs:1,t:'Dengeli'},{dm:1.12,rs:.92,t:'Güçlü: +%12 fren, -%8 çekme hızı'},{dm:.92,rs:1.12,t:'Hafif: +%12 çekme hızı, -%8 fren'}]},
 reel:{n:[['Eski Makara'],['Dişli Makara','Ağır Dişli Makara','Çevik Dişli Makara'],['Hassas Makara','Fren Hassas Makara','Seri Hassas Makara'],['Usta Makara','Kilit Usta Makara','Seri Usta Makara'],['Turbo Makara','Tork Makara','Şimşek Makara'],['Elmas Makara','Kutup Makara','Fırtına Makara']],
  v:[{rm:1,ls:1,t:'Dengeli'},{rm:.9,ls:.8,t:'Frenli: balık misinayı %20 yavaş alır, -%10 hız'},{rm:1.2,ls:1.15,t:'Seri: +%20 hız, balık %15 hızlı misina alır'}]},
 line:{n:[['İnce Misina'],['Örgü Misina','Sağlam Örgü Misina','Esnek Örgü Misina'],['Çelik Misina','Kalın Çelik Misina','İnce Çelik Misina'],['Usta Misina','Zırh Usta Misina','Hassas Usta Misina'],['Kevlar Misina','Zırhlı Kevlar Misina','Narin Kevlar Misina'],['Efsane Misina','Ejder Misina','Rüzgar Misina']],
  v:[{lb:1,ls:1,t:'Dengeli'},{lb:1.15,ls:1.1,t:'Sağlam: +%15 kopma sınırı, balık %10 hızlı alır'},{lb:.95,ls:.75,t:'Esnek: balık %25 yavaş alır, -%5 kopma sınırı'}]}
};
let MOD={dm:1,rs:1,rm:1,ls:1,lb:1};
function gInfo(id){const m=/^(rod|reel|line)(\d)([abc])$/.exec(id||'');return m?{cat:m[1],t:+m[2],v:m[3]}:null}
function ownedTier(cat){let t=0;Object.keys(S.og).forEach(k=>{const g=gInfo(k);if(g&&g.cat==cat&&g.t>t)t=g.t});return t}
function applyGear(){
  const r=gInfo(S.eg.rod),e=gInfo(S.eg.reel),l=gInfo(S.eg.line);
  S.rod=r.t;S.reel=e.t;S.line=l.t;
  const vr=GV.rod.v[VI[r.v]],ve=GV.reel.v[VI[e.v]],vl=GV.line.v[VI[l.v]];
  MOD={dm:vr.dm,rs:vr.rs,rm:ve.rm,ls:ve.ls*vl.ls,lb:vl.lb};
}
// Eski kayıtları (kademe sayısı) yeni eşya sistemine taşır
function initGear(){
  if(!S.og||!S.eg){S.og={};S.eg={};['rod','reel','line'].forEach(c=>{const own=S.own[c]||0;for(let t=0;t<=own;t++)S.og[c+t+'a']=true;S.eg[c]=c+Math.min(S[c]||0,own)+'a'})}
  ['rod','reel','line'].forEach(c=>{if(!S.og[c+'0a'])S.og[c+'0a']=true;if(!S.eg[c]||!S.og[S.eg[c]])S.eg[c]=c+'0a'});
  applyGear();
}
function clouds(M){
  const sty=M.cs,col=M.cc,dk=M.cd;
  M.cl.forEach(c=>{
    const y=c[0],w=c[1],cx=((c[3]+clock*c[2])%(W+w+30))-w-5;
    if(sty==0){R(col,cx+fl(w*.25),y,fl(w*.5),1,.8);R(col,cx+fl(w*.1),y+1,fl(w*.8),1,.8);R(col,cx,y+2,w,1,.8);R(dk,cx+2,y+3,w-4,1,.5)}
    else if(sty==1){R(col,cx,y,w,1,.6);R(col,cx+4,y+2,w-6,1,.45)}
    else if(sty==2){R(dk,cx+fl(w*.2),y,fl(w*.6),2,.6);R(dk,cx,y+2,w,2,.7);R(col,cx+3,y+1,fl(w*.4),1,.35)}
    else if(sty==3){R(col,cx,y,w,2,.5);R(dk,cx+2,y+2,w-3,1,.35)}
    else{R(col,cx,y,w,1,.45);R(col,cx+3,y+1,w-8,1,.3);R(col,cx+fl(w*.5),y-1,fl(w*.3),1,.3)}
  });
}
function haze(M){R(M.hz,-3,36,W+6,8,.1);R(M.hz,-3,40,W+6,4,.12);R(M.hz,-3,44,W+6,4,.08)}
function pier(m){
  if(m==0){R('#7a5440',0,44,42,4);for(let a=6;a<42;a+=7)R('#5d3e2e',a,44,1,4);R('#5d3e2e',0,47,42,1);R('#4d3429',6,48,3,20);R('#4d3429',34,48,3,20);R('#2d1f18',6,60,3,1);R('#2d1f18',34,60,3,1)}
  else if(m==1){R('#d0a070',0,44,40,3);for(let a=5;a<40;a+=6)R('#a8794a',a,44,1,3);R('#a8794a',0,46,40,1);
    for(const bx of[2,32]){R('#8a4a3a',bx,47,6,6);R('#c06a50',bx,47,6,1);R('#5a2a22',bx,49,6,1);R('#5a2a22',bx,51,6,1)}
    R('#e8d9a0',8,48,24,1,.8);R('#5d3e2e',38,35,1,9);R('#ffe08a',37,32,3,3);R('#ffe08a',36,31,5,1,.4)}
  else if(m==2){for(let j=0;j<20;j++){const w=Math.round(46-j*1.5+((j*7)%3));R(j<2?'#a07a68':(j%4<2?'#7a5444':'#6b4a40'),0,44+j,Math.max(8,w),1)}R('#5c8a4a',4,44,8,1);R('#5c8a4a',20,44,6,1);R('#3a2a28',30,52,3,1)}
  else if(m==3){R('#6a7088',0,44,44,3);R('#8a90a8',0,44,44,1);R('#4a4f66',0,47,44,3);R('#3c4052',4,50,5,16);R('#3c4052',34,50,5,16);R('#2a2d3a',30,41,3,3);R('#e8d9a0',33,42,6,1,.8);R('#2a2d3a',41,34,1,10);R('#ffe08a',40,31,3,3);R('#ffe08a',39,30,5,1,.35)}
  else{R('#4a3a7a',0,44,40,3);R('#d9a8ff',0,44,40,1);for(let j=0;j<11;j++)R(j%3?'#33285a':'#2a2050',0,47+j,Math.max(4,(40-j*3.5)|0),1);R('#e8b8ff',8,53,2,3,.9);R('#e8b8ff',20,57,2,2,.9);R('#c06bd9',28,51,2,3,.9);disc(14,66+fl(Math.sin(clock*2)*1.2),2,'#e8b8ff',.5);disc(26,70+fl(Math.sin(clock*2.4)*1.2),1,'#e8b8ff',.5)}
}
function amb(m){
  if(m==0){for(let i=0;i<2;i++){const gx=((clock*7+i*64)%(W+30))-12,gy=14+i*9+Math.sin(clock*1.3+i)*2,wf=fl(clock*4+i)%2;R('#3a2540',gx-2,gy+wf,2,1,.85);R('#3a2540',gx,gy+1-wf,1,1,.85);R('#3a2540',gx+1,gy+wf,2,1,.85)}}
  else if(m==1){for(let i=0;i<9;i++){const px=((i*17+clock*7)%(W+10))-5,py=(i*23+clock*5)%90;R('#ffb3d1',px,py,1,1,.8)}}
  else if(m==2){for(let i=0;i<10;i++){const px=(i*13+Math.sin(clock+i)*3+W)%W,py=160-((clock*14+i*31)%110);R('#ffb347',px,py,1,1,.8)}}
  else if(m==3){const ph=(clock%7)/7;if(ph<.3){const u=ph/.3,fx=64+u*34,fy=64-Math.sin(u*Math.PI)*16;R('#d6e2ec',fx,fy,4,2);R('#d6e2ec',fx+4,fy-1,1,1);R('#1a1626',fx,fy,1,1)}}
  else{for(let i=0;i<6;i++){const ox=20+i*17+Math.sin(clock*.8+i)*4,oy=70+((i*29)%50)+Math.sin(clock*1.1+i*2)*3;disc(fl(ox),fl(oy),1,'#e8b8ff',.55)}}
}
function draw(){
  x.setTransform(K,0,0,K,0,0);x.imageSmoothingEnabled=false;
  const M=MAPS[S.map];
  const sx=(st=='fight'&&thr>0)?(Math.random()<.5?-1:1):0;x.translate(sx,0);
  for(let i=0;i<9;i++){const y0=fl(i*44/9),y1=fl((i+1)*44/9);R(M.sky[i],-3,y0,W+6,y1-y0)}
  disc(86,44,14,'#ffc879',.25);disc(86,44,9,M.sun);disc(86,44,6,'#fff3c4');clouds(M);
  if(!M.wat){M.wat=[];for(let i=0;i<12;i++)M.wat.push(mix(M.w1,M.w2,i/11))}
  for(let i=0;i<12;i++){const y0=44+fl(i*(H-44)/12),y1=44+fl((i+1)*(H-44)/12);R(M.wat[i],-3,y0,W+6,y1-y0)}
  for(let i=0;i<6;i++){const w=14-i*2+(fl(clock*3+i)%2);R('#ffe2a8',86-fl(w/2),46+i*5,w,1,.6-i*.08)}
  for(let i=0;i<12;i++){const y=52+i*9;for(let j=0;j<4;j++){const xx=((j*34+i*11+clock*(5+i%3)*2)%(W+20))-10;R('#6b9cc4',xx,y,5+i%3,1,.3)}}
  haze(M);deco(S.map);amb(S.map);
  pier(S.map);
  
  drawDecor();RS=rodSkinFor(eqCfg());const av=renderChar(x,eqCfg(),charAnim(),charTk(),{lean:(st=='fight'&&ten>.6)?1:0});drawCat();
  
  const tn=Math.min(1,ten),tl=tilt,tx=fl(tl<=1?26+12*tl:38+8*(tl-1)/.8),ty=fl(tl<=1?6+20*tl:26+8*(tl-1)/.8);
  let tgt=null;
  if(st=='cast'){const kk=Math.min(1,t/.55);tgt={x:fl(tx+(REST.x-tx)*kk),y:fl(ty+(REST.y-ty)*kk-Math.sin(kk*Math.PI)*20)}}
  else if(st=='wait'||st=='bite'){const bj=st=='bite';tgt={x:REST.x+(bj?fl(Math.sin(clock*17)*1.6):0),y:REST.y+(bj?1+fl(Math.abs(Math.sin(clock*9))*4):fl(Math.sin(clock*2)*.9))}}
  else if(st=='fight'){tgt=fishPos();drawFish(tgt,f)}
  const isF=st=='fight';
  gear(R,{b:[av.rx,av.ry],c:[fl((av.rx+tx)/2+2+2*Math.min(tl,1.5)),fl((av.ry+ty)/2-3*Math.min(tl,1)+(isF?tn*6:0))],t:[tx,ty],reel:[av.rx,av.ry+3],bend:bendS,e:tgt?[tgt.x,tgt.y]:null,
    m:tgt?[(tx+tgt.x)/2,(ty+tgt.y)/2+(isF?fl((1-Math.min(1,ten))*5):3)]:null,bob:tgt&&!isF,lc:isF&&ten>.9?'#ff9a9a':null});
  if(st=='bite'&&fl(clock*8)%2)bang(REST.x,REST.y-16,'#ffd23f',2);
  if(isF&&thr>0)bang(tx+8,ty-10,'#ff6b6b',2);
  if(isF){
    const jt=ten>.8?Math.min(1,(ten-.8)/.2):0,jx=jt?fl((Math.random()*2-1)*(1+jt*2)):0,jy=jt?fl((Math.random()*2-1)*(1+jt)):0;x.translate(jx,jy);
    R('#0e0a18',9,5,102,10);R('#2a2340',10,6,100,8);R('#7bd88f',10,6,50,8,.22);R('#f2c14e',60,6,30,8,.22);R('#ff4d4d',90,6,20,8,.22);
    const c=loose?(fl(clock*8)%2?'#f2a03c':'#ffd08a'):ten<=.5?'#7bd88f':ten<=.8?'#f2c14e':(fl(clock*12)%2?'#ff4d4d':'#ff9a9a');
    R(c,10,6,fl(100*Math.min(1,ten)),8);{const dm=Math.min(1,step/8*GMAX[S.rod]*MOD.dm/(LBR[S.line]*MOD.lb));R(dm>=1?'#ff4d4d':'#ffffff',10+fl(dm*98),4,2,12)}x.translate(-jx,-jy);
    R('#0e0a18',9,17,102,7);R('#2a2340',10,18,100,5);R(f.c,10,18,fl(100*Math.max(0,Math.min(1,prog))),5);
  }
  if(st=='choice'&&f)drawFish({x:60,y:104},f);
  setUI();
}
function setUI(){
  let h='';
  if(st=='idle')h=toastT>0?toast:MAPS[S.map].n+'\nAT düğmesine bas'+(S.arm&&(S.bb[S.map]||0)>0?'\nBOSS YEMİ HAZIR':'')+(S.sba&&(S.sb[S.sba]||0)>0?'\nYem: '+SB_BY[S.sba].name+' ('+S.sb[S.sba]+')':'')+((S.bo.xp>0||S.bo.gold>0)?'\nBoost: '+(S.bo.xp>0?'XP '+S.bo.xp+' ':'')+(S.bo.gold>0?'Altın '+S.bo.gold:''):'');
  else if(st=='wait')h='bekle...';
  else if(st=='bite')h='ÇEK düğmesine bas: tasmala!';
  else if(st=='fight')h=hintFight;
  if(h!==hintS){hintEl.textContent=h;hintS=h}
  const m=(st=='result'||st=='choice')?msg:'';
  if(m!==msgS){msgEl.style.display=m?'block':'none';msgEl.textContent=m;msgEl.classList.toggle('gold',/^(YENİ|BOSS)/.test(m)||m.includes('SEVİYE'));msgS=m}
  const c=st=='choice'?'flex':'none';if(choiceEl.style.display!==c)choiceEl.style.display=c;tutUI();
}
const shopP=$('shopP'),shopC=$('shopC'),colP=$('colP'),colC=$('colC'),setP=$('setP'),setC=$('setC'),mapP=$('mapP'),mapC=$('mapC'),qP=$('qP'),qC=$('qC'),netP=$('netP'),netC=$('netC');
const reelEl=$('reel'),sl=$('sl'),fill=$('fill'),hintEl=$('hint'),msgEl=$('msg'),sn=$('sn'),ctl=$('ctl'),choiceEl=$('choice'),sellB=$('sell'),relB=$('rel');
function paused(){return!!document.querySelector('.ov.on')}
let last=performance.now();
function loop(n){requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(n-last)/1000));last=n;try{if(!paused())update(dt);draw()}catch(e){console.error(e)}}
function hook(){S.stat.hk++;if((S.tut|0)<2)S.tut=2;bossNext=false;if(S.arm&&(S.bb[S.map]||0)>0&&S.rod>=MAPS[S.map].br&&S.line>=MAPS[S.map].br){bossNext=true;S.bb[S.map]--;if(S.bb[S.map]<=0)S.arm=false}st='fight';t=0;f=pick();bossNext=false;tf=0;if(f.boss)[220,330,440,660].forEach((fr,i)=>setTimeout(()=>beep(fr,.22,'sawtooth'),i*100));prog=.35;ten=0;thr=0;nthr=1.3;snapT=0;hold=true;hT=0;qEv('hook');beep(880,.1);buzz(60)}
function down(){
  if(paused())return;
  if(st=='idle'){st='cast';t=0;beep(330,.08);if(!S.tut)S.tut=1}
  else if(st=='fight')hold=true;
  else if(st=='bite')hook();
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
// ---- ikonlar
const SPR={rod:['.......#','......#.','.....#..','....#...','...#....','..#o....','.#.#....','#o......'],
 reel:['..####..','.#....#.','#..oo..#','#.o##o.#','#.o##o.#','#..oo..#','.#....#.','..####..'],
 line:['########','.#oooo#.','.#oooo#.','.#oooo#.','.#oooo#.','.#oooo#.','.#oooo#.','########'],
 bait:['........','..###..#','.#####.#','#o#####.','.#####.#','..###..#','........','........'],
 net:['#.#.#.#.','.#.#.#.#','#.#.#.#.','.#.#.#.#','#.#.#.#.','.#.#.#.#','#.#.#.#.','.#.#.#.#']};
function icon(cvs,cat,tier){const c=cvs.getContext('2d');c.clearRect(0,0,8,8);SPR[cat].forEach((row,y)=>[...row].forEach((ch,i)=>{if(ch=='.')return;c.fillStyle=ch=='o'?'#fff':TC[tier];c.fillRect(i,y,1,1)}))}
function icFish(cvs,col){const c=cvs.getContext('2d');c.clearRect(0,0,24,12);c.fillStyle=col;for(let j=-4;j<=4;j++){const w=Math.floor(8*Math.sqrt(1-j*j/20)+.5);c.fillRect(10-w,6+j,2*w,1)}for(let j=-3;j<=3;j++)c.fillRect(18,6+j,Math.max(1,4-Math.abs(j)),1);c.fillStyle='#1a1626';c.fillRect(5,5,1,1)}
function preview(cvs){
  const c=cvs.getContext('2d');c.imageSmoothingEnabled=false;
  c.fillStyle='#2a3d5a';c.fillRect(0,0,72,44);c.fillStyle='#3d6a94';c.fillRect(0,30,72,14);c.fillStyle='#ffc79a';c.fillRect(0,26,72,4);
  const rc=(col,a,b,w,h)=>{c.fillStyle=col;c.fillRect(fl(a),fl(b),w,h)};
  gear(rc,{b:[6,40],c:[20,10],t:[56,8],reel:[10,36],m:[58,20],e:[58,32],bob:true});
}
(function(){
  const cart=['...######...','..#......#..','..#......#..','############','#.#.#..#.#.#','.##########.','.#.#.##.#.#.','..########..','..#.#..#.#..','...######...'];
  const dr=(id,fn)=>{const c=document.querySelector('#'+id+' canvas'),g=c.getContext('2d');g.fillStyle='#0e0a18';fn(g)};
  dr('shop',g=>cart.forEach((r,y)=>[...r].forEach((ch,i)=>{if(ch=='#')g.fillRect(i,y+1,1,1)})));
  dr('colb',g=>{for(let j=-3;j<=3;j++){const w=Math.floor(4.5*Math.sqrt(1-j*j/12)+.5);g.fillRect(5-w,6+j,2*w,1)}for(let j=-2;j<=2;j++)g.fillRect(9,6+j,Math.max(1,3-Math.abs(j)),1);g.clearRect(3,5,1,1)});
  dr('menu',g=>{g.fillRect(1,2,10,2);g.fillRect(1,5,10,2);g.fillRect(1,8,10,2)});
})();
// ---- arayüz
let tab='rod';
function ui(){
  qSync();netTick();
  achCheck();lbPush(false);$('money').innerHTML='<i class="coin"></i>'+S.m+' <span style="opacity:.7;font-size:8px">'+CUR[S.map]+'</span>';$('lvt').textContent='Sv '+S.lvl;$('xpf').style.width=Math.min(100,S.xp/need(S.lvl)*100)+'%';
  const vq=[...S.q.d.l,...S.q.w.l,...(S.q.m[S.map]||[])];$('qb').classList.toggle('dot',vq.some(q=>q.done&&!q.cl));$('colb').classList.toggle('dot',ACH.some(a=>S.achN[a.id]&&!S.ach[a.id]));{const cl=catLv();if(lastCat>=0&&cl>lastCat)pop('Pamuk sana yaklaştı!');lastCat=cl}
  const N=S.net;$('nb').textContent=N.lvl?'AĞ '+fl(N.f):'AĞ';$('nb').classList.toggle('dot',N.lvl>0&&N.f>=NETS[N.lvl-1].cap*.999);
  if(shopP.classList.contains('on'))renderShop();
  if(qP.classList.contains('on'))renderQ();
  if(mapP.classList.contains('on'))renderMap();
  if(netP.classList.contains('on'))renderNet();
  if(colP.classList.contains('on'))renderCol();
}
function openOv(p,fn){hold=false;p.classList.add('on');fn()}
const BBC=[60,200,600,1800,5000];
function bossCard(){
  const M=MAPS[S.map],B=FISH[M.boss],c=BBC[S.map],stock=S.bb[S.map]||0,ok=S.rod>=M.br&&S.line>=M.br;
  const s=ok?'<button data-bb="1" '+(S.m<c?'disabled':'')+'>🪙'+c+'</button>':'<span class="dim">Gerekli:<br>'+CAT.rod.n[M.br]+'<br>+ '+CAT.line.n[M.br]+'</span>';
  const arm=stock>0?'<button data-arm="1" class="'+(S.arm?'':'alt')+'" style="margin-top:6px">'+(S.arm?'HAZIR ✓':'KULLAN')+'</button>':'';
  return'<div class="card" style="border-color:#ffd23f"><div class="ci"><b>Boss Yemi</b><small>'+B.n+' için tek kullanımlık. Takınca boss kesin gelir.<br>Elinde: '+stock+'</small></div><div style="display:flex;flex-direction:column;align-items:stretch">'+s+arm+'</div></div>';
}
function renderShop(){
  const T=['rod','reel','line','bait','net','dec'],TN={rod:'Olta',reel:'Makara',line:'Misina',bait:'Yem',net:'Ağ',dec:'Süs'};
  let h='<h2><span>Dükkan</span><span>🪙 '+S.m+' '+CUR[S.map]+'</span></h2><canvas class="gp" id="gp" width="72" height="44"></canvas><div class="dim" style="text-align:center;margin-bottom:10px">'+MAPS[S.map].n+'  ·  Seviye '+S.lvl+'</div><div id="tabs">'+T.map(k=>'<button data-t="'+k+'" class="'+(tab==k?'on':'')+'">'+TN[k]+'</button>').join('')+'</div>';
  if(tab=='dec'){h+=decHTML()}else if(tab=='net'){
    const lv=S.net.lvl;
    NETS.forEach((n,i)=>{
      let s;if(i<lv)s=i==lv-1?'<span class="tag">Takılı</span>':'<span class="dim">Sahip</span>';
      else if(i!=S.map)s='<span class="dim">Satış:<br>'+MAPS[i].n+'</span>';
      else if(S.lvl>=n.lv)s='<button data-n="'+i+'" '+((i!=lv||S.m<n.c)?'disabled':'')+'>🪙'+n.c+'</button>';
      else s='<span class="dim">Seviye '+n.lv+'<br>gerekli</span>';
      h+='<div class="card" style="'+(i>lv&&S.lvl<n.lv?'opacity:.6':'')+'"><canvas class="ic" data-i="'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+n.n+'</b><small>Kapasite '+n.cap+' balık · '+n.rate+' balık/saat<br>Gerekli seviye: '+n.lv+'</small></div><div>'+s+'</div></div>';
    });
  }else{
    const C=CAT[tab],cur=S[tab],own=S.own[tab];
    if(tab=='bait')h+=bossCard();
    C.n.forEach((nm,i)=>{
      let s;if(i<=own){s=i==cur?'<span class="tag">Takılı</span>':'<button data-e="'+i+'" class="alt">TAK</button>'}
      else if(i!=S.map+1)s='<span class="dim">Satış:<br>'+MAPS[i-1].n+'</span>';
      else if(S.lvl>=UNL[i])s='<button data-b="'+i+'" '+((i!=own+1||S.m<C.c[i])?'disabled':'')+'>🪙'+C.c[i]+'</button>';
      else s='<span class="dim">Seviye '+UNL[i]+'<br>gerekli</span>';
      h+='<div class="card" style="'+(i>own&&S.lvl<UNL[i]?'opacity:.6':'')+'"><canvas class="ic" data-i="'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+nm+'</b><small>'+C.e(i)+'<br>Gerekli seviye: '+UNL[i]+'</small></div><div>'+s+'</div></div>';
    });
  }
  h+='<button class="close alt" id="sc">Oltaya dön</button>';
  shopC.innerHTML=h;
  shopC.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderShop()});
  shopC.querySelectorAll('canvas.ic').forEach(c=>icon(c,tab,+c.dataset.i));
  preview($('gp'));if(tab=='dec')decBind();
  shopC.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b,c=CAT[tab].c[i];if(S.own[tab]==i-1&&S.m>=c&&S.lvl>=UNL[i]){S.m-=c;S.own[tab]=i;S[tab]=i;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{S[tab]=+b.dataset.e;beep(660,.08,'triangle');save();ui()});
  shopC.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const i=+b.dataset.n,n=NETS[i];if(S.net.lvl==i&&S.m>=n.c&&S.lvl>=n.lv){netTick();S.m-=n.c;S.net.lvl=i+1;S.net.t=Date.now();beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-bb]').forEach(b=>b.onclick=()=>{const c=BBC[S.map],M=MAPS[S.map];if(S.m>=c&&S.rod>=M.br&&S.line>=M.br){S.m-=c;S.bb[S.map]=(S.bb[S.map]||0)+1;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-arm]').forEach(b=>b.onclick=()=>{S.arm=!S.arm;beep(660,.08,'triangle');save();ui()});
  $('sc').onclick=()=>shopP.classList.remove('on');
}
function renderCol(){
  const n=Object.keys(S.rec).length;
  let h='<h2><span>Koleksiyon</span><span>'+n+'/'+FISH.length+'</span></h2>';
  MAPS.forEach((M,mi)=>{
    h+='<h3>'+(mi<=S.mapMax?M.n:'???')+'</h3>';
    [...M.pool,M.boss].forEach(i=>{const r=S.rec[i];h+='<div class="card"><canvas class="icf" data-f="'+i+'" width="24" height="12"></canvas><div class="ci"><b>'+(r!=null?FISH[i].n:'???')+(i==M.boss?' ★ BOSS':'')+'</b><small>'+(r!=null?'Rekor: '+kgs(r)+' kg':'Henüz yakalanmadı')+'</small></div></div>'});
  });
  h+='<button class="close alt" id="cc">Oltaya dön</button>';
  colC.innerHTML=h;
  colC.querySelectorAll('canvas.icf').forEach(c=>{const i=+c.dataset.f;icFish(c,S.rec[i]!=null?FISH[i].c:'#3a3150')});
  $('cc').onclick=()=>colP.classList.remove('on');
}
function renderMap(){
  let h='<h2><span>Harita</span></h2>';
  MAPS.forEach((M,i)=>{
    const un=i<=S.mapMax,cur=S.map==i,bd=S.rec[M.boss]!=null;
    const s=cur?'<span class="tag">Buradasın</span>':un?'<button data-m="'+i+'">GİT</button>':'<span class="dim">Kilitli</span>';
    h+='<div class="card" style="'+(un?'':'opacity:.6')+'"><div class="ci"><b>'+(un?M.n:'???')+'</b><small>'+(un?'Balıklar: '+M.pool.map(p=>FISH[p].n).join(', ')+'<br>Boss: '+FISH[M.boss].n+(bd?' ✓':'')+'<br>Para: '+CUR[i]+'<br>Boss için: '+CAT.rod.n[M.br]+' + '+CAT.line.n[M.br]+' + Boss Yemi':'Önceki bölgenin boss balığını yakala')+'</small></div><div>'+s+'</div></div>';
  });
  h+='<button class="close alt" id="mc">Oltaya dön</button>';
  mapC.innerHTML=h;
  mapC.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{S.mm[S.map]=S.m;S.map=+b.dataset.m;S.m=S.mm[S.map]||0;S.arm=false;if(st=='fight'||st=='bite'||st=='wait'||st=='cast'){st='idle';hold=false}save();beep(660,.1,'triangle');mapP.classList.remove('on');ui()});
  $('mc').onclick=()=>mapP.classList.remove('on');
}
function qCard(q){
  const s=q.cl?'<span class="tag">Alındı</span>':q.done?'<button data-q="'+allQ().indexOf(q)+'">AL</button>':'<span class="dim">'+q.p+'/'+q.n+'</span>';
  return'<div class="card"><div class="ci"><b>'+qLbl(q)+'</b><div class="qb"><i style="width:'+Math.min(100,q.p/q.n*100)+'%"></i></div><small>Ödül: 🪙'+q.c+'  +'+q.x+' XP</small></div><div>'+s+'</div></div>';
}
function renderQ(){
  qSync();
  let h='<h2><span>Görevler</span></h2><h3>Günlük</h3>'+S.q.d.l.map(qCard).join('')+'<h3>Haftalık</h3>'+S.q.w.l.map(qCard).join('');
  h+='<h3>'+MAPS[S.map].n+'</h3>'+S.q.m[S.map].map(qCard).join('');
  h+='<button class="close alt" id="qx">Oltaya dön</button>';
  qC.innerHTML=h;
  qC.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{const q=allQ()[+b.dataset.q];if(q&&q.done&&!q.cl){q.cl=true;S.m+=q.c;const up=addXp(q.x);beep(990,.15,'triangle');if(up.length){toast=up[0];toastT=3}save();ui()}});
  $('qx').onclick=()=>qP.classList.remove('on');
}
function renderNet(){
  netTick();const N=S.net;
  let h='<h2><span>Ağ</span><span>🪙 '+S.m+' '+CUR[S.map]+'</span></h2>';
  if(!N.lvl){
    h+='<div class="card"><div class="ci">Henüz bir ağın yok.<small>Ağ, sen oyunda değilken bile kapasitesi dolana kadar kendi kendine balık toplar. Dükkandan satın alabilirsin.</small></div></div><button id="ng">Dükkana git</button>';
  }else{
    const n=NETS[N.lvl-1],c=fl(N.f),v=netVal();
    h+='<div class="card"><div class="ci"><b>'+n.n+'</b> · Sv '+N.lvl+'/5<small>Hız: '+n.rate+' balık/saat · Kapasite: '+n.cap+'<br>Balık başı: '+v+'🪙</small><div class="qb"><i style="width:'+(N.f/n.cap*100)+'%"></i></div><small>'+c+' / '+n.cap+' balık'+(c>=n.cap?' · DOLU':'')+'</small></div></div><button id="nc" '+(c<1?'disabled':'')+'>TOPLA +'+(c*v)+'🪙</button><button class="alt" id="ng" style="margin-top:10px">'+(N.lvl<5?'Ağı yükselt (Dükkan)':'Dükkan')+'</button>';
  }
  h+='<button class="close alt" id="nx">Oltaya dön</button>';
  netC.innerHTML=h;
  if($('nc'))$('nc').onclick=collect;
  $('ng').onclick=()=>{netP.classList.remove('on');tab='net';openOv(shopP,renderShop)};
  $('nx').onclick=()=>netP.classList.remove('on');
}
let selMap=0,mapCv=null;
const WP=[[22,76],[52,58],[34,32],[80,44],[100,18]];
function drawWorld(cvs){
  const g=cvs.getContext('2d'),k=cvs.width/120;g.setTransform(k,0,0,k,0,0);g.imageSmoothingEnabled=false;
  const r=(c,a,b,w,h,al)=>{g.globalAlpha=al==null?1:al;g.fillStyle=c;g.fillRect(Math.floor(a),Math.floor(b),w,h);g.globalAlpha=1};
  const el=(cx,cy,rx,ry,c,al)=>{for(let j=-ry;j<=ry;j++){const w=Math.floor(rx*Math.sqrt(1-(j*j)/(ry*ry+.01))+.5);r(c,cx-w,cy+j,2*w+1,1,al)}};
  const T=Date.now();
  for(let i=0;i<10;i++)r(mix('#3b78a8','#1c3a60',i/9),0,i*10,120,10);
  r('#ffc879',92,0,24,3,.35);r('#ffc879',96,3,16,2,.25);r('#ffc879',100,5,8,2,.2);
  for(let i=0;i<9;i++)for(let j=0;j<3;j++){const xx=((j*47+i*19+T/500)%130)-5;r('#7fb2d8',xx,8+i*11,4+i%3,1,.35)}
  for(let i=0;i<4;i++){const a=WP[i],b=WP[i+1],open=i<S.mapMax,n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1]));for(let s=0;s<=n;s+=3){const u=s/n;r('#ffe9d6',a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,1,1,open?.85:.3)}}
  const isl=[
    ()=>{el(22,78,17,8,'#e8c98a');el(22,77,14,6,'#6a9a52');r('#a0522d',17,71,6,4);r('#7a3a22',16,70,8,1);r('#e8d9a0',26,72,2,4);r('#5d3e2e',8,79,10,2)},
    ()=>{el(52,60,15,7,'#f0d8a8');el(52,59,12,5,'#4aa88a');for(let q=0;q<7;q++)r('#ff9acb',40+q*4,66+(q%2),2,2);r('#ffd1e6',50,54,3,3)},
    ()=>{el(34,34,16,9,'#a8543a');el(34,32,12,6,'#c4663f');r('#5a2a22',30,28,4,6);r('#5a2a22',38,30,3,5);r('#ffb347',33,26,2,2)},
    ()=>{el(80,46,13,7,'#c8c4b0');el(80,45,10,5,'#7a9a6a');r('#e8e8e8',79,32,3,10);r('#d9534f',79,32,3,2);r('#e8e8e8',78,31,5,1);r('#ffe08a',80,29,1,2)},
    ()=>{for(let q=0;q<3;q++)el(100,20,8+q*5,3+q*2,'#c58bff',.25-q*.05);el(100,19,5,3,'#5a3a9a');r('#e8b8ff',98,15,2,5);r('#e8b8ff',101,16,2,4)}];
  isl.forEach((fn,i)=>{fn();if(i>S.mapMax)el(WP[i][0],WP[i][1],18,10,'#0b1830',.6)});
  WP.forEach((p,i)=>{
    const un=i<=S.mapMax,cur=S.map==i,sel=selMap==i,nx=p[0],ny=p[1];
    r('#0e0a18',nx-3,ny-3,7,7);r(un?MAPS[i].acc:'#6b6b80',nx-2,ny-2,5,5);
    if(!un){r('#0e0a18',nx-1,ny-1,3,2);r('#0e0a18',nx,ny-2,1,1)}else r('#ffffff',nx,ny,1,1);
    if(cur&&(Math.floor(T/500)%2)){r('#ffffff',nx-4,ny-4,9,1);r('#ffffff',nx-4,ny+4,9,1);r('#ffffff',nx-4,ny-3,1,7);r('#ffffff',nx+4,ny-3,1,7)}
    if(sel){for(const sx of[-6,4])for(const sy of[-6,4]){r('#ffd23f',nx+sx,ny+sy,3,1);r('#ffd23f',nx+sx+(sx<0?0:2),ny+sy,1,3)}}
  });
  r('#ffe9d6',108,86,1,9,.6);r('#ffe9d6',104,90,9,1,.6);r('#ffd23f',108,84,1,2);
  r('#0e0a18',0,0,120,1);r('#0e0a18',0,99,120,1);r('#0e0a18',0,0,1,100);r('#0e0a18',119,0,1,100);
}
function goMap(i){
  S.map=i;S.arm=false;selMap=i;
  if(st=='fight'||st=='bite'||st=='wait'||st=='cast'){st='idle';hold=false}
  save();beep(660,.1,'triangle');mapP.classList.remove('on');ui();
}
function renderMap(){
  if(selMap>S.mapMax)selMap=S.map;
  const M=MAPS[selMap],un=selMap<=S.mapMax,cur=S.map==selMap,bdn=S.rec[M.boss]!=null;
  let h='<h2><span>Harita</span><span>🪙 '+S.m+'</span></h2><canvas id="wc" style="align-self:center;border:3px solid #0e0a18;touch-action:none"></canvas>';
  h+='<div class="card" style="margin-top:12px"><div class="ci"><b>'+(un?M.n:'???')+'</b><small>'+(un?'Balıklar: '+M.pool.map(p=>FISH[p].n).join(', ')+'<br>Boss: '+FISH[M.boss].n+(bdn?' ✓':'')+'<br>Boss için: '+CAT.rod.n[M.br]+' + '+CAT.line.n[M.br]+' + Boss Yemi':'Önceki bölgenin boss balığını yakala, yolu aç')+'</small></div><div>'+(cur?'<span class="tag">Buradasın</span>':un?'<button id="go">GİT</button>':'<span class="dim">Kilitli</span>')+'</div></div><button class="close alt" id="mc">Oltaya dön</button>';
  mapC.innerHTML=h;
  const c=$('wc'),dpr=window.devicePixelRatio||1,av=Math.min(mapC.clientWidth||330,432),kk=Math.max(1,fl((av-6)*dpr/120));
  c.width=120*kk;c.height=100*kk;c.style.width=(120*kk/dpr)+'px';c.style.height=(100*kk/dpr)+'px';mapCv=c;drawWorld(c);
  c.addEventListener('pointerdown',e=>{const rc=c.getBoundingClientRect(),px=(e.clientX-rc.left)/rc.width*120,py=(e.clientY-rc.top)/rc.height*100;let b=-1,bd2=14;WP.forEach((p,i)=>{const d=Math.hypot(p[0]-px,p[1]-py);if(d<bd2){bd2=d;b=i}});if(b>=0){selMap=b;renderMap()}});
  if($('go'))$('go').onclick=()=>goMap(selMap);
  $('mc').onclick=()=>mapP.classList.remove('on');
}
const avP=$('avP'),avC=$('avC');
let avTab='skin',avCat='hat',avAnim='idle',pv=null,avT=0;
const CATN={hat:'Şapkalar',face:'Gözlük / Yüz',charm:'Olta Eklentileri'};
/* DURUM YÖNETİCİSİ: satın alma, kuaşanma, çıkarma. Veri S.cos içinde, para S.m/S.mm içinde; save() hepsini localStorage'a yazar. */
const COS={
  get(id){return SK_BY[id]||IT_BY[id]},
  owned(id){const o=this.get(id);return!!(o&&(o.unlocked||S.cos.own[id]))},
  price(o){return o.price?Math.round(o.price*CMUL[S.map]):0},
  buy(id){const o=this.get(id);if(!o||this.owned(id))return false;const p=this.price(o);if(S.m<p)return false;S.m-=p;S.cos.own[id]=true;save();return true},
  equip(id){const o=this.get(id);if(!o||!this.owned(id))return false;if(SK_BY[id])S.cos.eq.skin=id;else S.cos.eq[o.category]=id;save();return true},
  unequip(cat){if(cat!=='skin'){S.cos.eq[cat]=null;save()}},
  load(){try{const q=JSON.parse(localStorage.getItem(KEY));if(q&&q.cos){S.cos.own=Object.assign({genc:true,kirmizi_kep:true},q.cos.own);S.cos.eq=Object.assign({skin:'genc',hat:'kirmizi_kep',face:null,rod:null},q.cos.eq)}}catch(e){}},
  save(){save()}
};
function openAv(){pv=eqCfg();openOv(avP,renderAv)}
function drawAvPrev(){
  const c=$('avp');if(!c||!avP.classList.contains('on'))return;
  const g=c.getContext('2d');g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;
  ['#6a3f82','#964b84','#c2587f','#e46b79','#f58472','#ffbf8c'].forEach((b,i)=>{g.fillStyle=b;g.fillRect(0,Math.floor(i*39/6),48,7)});
  g.fillStyle='#2f5f8f';g.fillRect(0,39,48,5);g.fillStyle='#7a5440';g.fillRect(0,39,34,3);g.fillStyle='#5d3e2e';g.fillRect(0,42,34,1);
  g.save();g.translate(-8,-5);
  const tk=avAnim=='cast'?(avT%.8):avT,fr=renderChar(g,pv,avAnim,tk,{lean:avAnim=='reel'?1:0});
  const tl=avAnim=='idle'?0:avAnim=='reel'?1.6:1,tx=Math.floor(tl<=1?26+12*tl:38+8*(tl-1)/.8),ty=Math.floor(tl<=1?6+20*tl:26+8*(tl-1)/.8);
  const rcP=(col,a,b,w,h)=>{g.fillStyle=col;g.fillRect(Math.floor(a),Math.floor(b),w,h)};
  const sv=RS;RS=rodSkinFor(pv);
  gear(rcP,{b:[fr.rx,fr.ry],c:[0,0],t:[tx,ty],reel:[fr.rx,fr.ry+3],bend:avAnim=='reel'?.8:0,e:null});
  RS=sv;g.restore();
}
function renderAv(){
  if(!pv)pv=eqCfg();
  const cur=S.cos.eq;
  let h='<h2><span>Avatar</span><span>🪙 '+S.m+' '+CUR[S.map]+'</span></h2><canvas id="avp" class="gp" width="48" height="44" style="width:192px;height:176px"></canvas>';
  h+='<div class="tabs2">'+[['idle','Boşta'],['cast','Atış'],['bite','Kapma'],['reel','Çekiş']].map(a=>'<button data-an="'+a[0]+'" class="'+(avAnim==a[0]?'on':'')+'">'+a[1]+'</button>').join('')+'</div>';
  h+='<div class="tabs2"><button data-tb="skin" class="'+(avTab=='skin'?'on':'')+'">Karakterler</button><button data-tb="acc" class="'+(avTab=='acc'?'on':'')+'">Aksesuarlar</button><button data-tb="inv" class="'+(avTab=='inv'?'on':'')+'">Envanter</button></div>';
  if(avTab=='inv'){h+=invHTML()}else if(avTab=='skin'){
    SKINS.forEach(s=>{
      const own=COS.owned(s.id),eq=cur.skin==s.id,p=COS.price(s);
      const sb=eq?'<span class="tag">Kuaşanıldı</span>':own?'<button data-eq="'+s.id+'">KUAŞAN</button>':'<button data-buy="'+s.id+'" '+(S.m<p?'disabled':'')+'>🪙'+p+'</button>';
      h+='<div class="card" data-sel="'+s.id+'" style="'+(pv.skin==s.id?'border-color:#ffd23f':'')+'"><canvas class="icb" data-sk="'+s.id+'" width="12" height="19"></canvas><div class="ci"><b>'+s.name+'</b><small>'+(own?'Sahipsin':'Fiyat: '+p+' '+CUR[S.map])+'</small></div><div>'+sb+'</div></div>';
    });
  }else{
    h+='<div class="tabs2">'+Object.keys(CATN).map(k=>'<button data-ct="'+k+'" class="'+(avCat==k?'on':'')+'">'+CATN[k]+'</button>').join('')+'</div>';
    ITEMS.filter(i=>i.category==avCat).forEach(i=>{
      const own=COS.owned(i.id),eq=cur[i.category]==i.id,p=COS.price(i);
      const sb=eq?'<button data-un="'+i.category+'" class="alt">ÇIKAR</button>':own?'<button data-eq="'+i.id+'">TAK</button>':(i.map!=null?'<span class="dim">Satış:<br>'+MAPS[i.map].n+'</span>':'<button data-buy="'+i.id+'" '+(S.m<p?'disabled':'')+'>🪙'+p+'</button>');
      h+='<div class="card" data-sel="'+i.id+'" style="'+(pv[i.category]==i.id?'border-color:#ffd23f':'')+'"><canvas class="icb" data-it="'+i.id+'"></canvas><div class="ci"><b>'+i.name+'</b><small>'+(own?(eq?'Takılı':'Sahipsin'):'Fiyat: '+p+' '+CUR[S.map])+'</small></div><div>'+sb+'</div></div>';
    });
  }
  h+='<button class="close alt" id="avx">Oltaya dön</button>';
  avC.innerHTML=h;invBind();
  avC.querySelectorAll('canvas[data-sk]').forEach(c=>{const s=SK_BY[c.dataset.sk],g=c.getContext('2d');g.clearRect(0,0,12,19);drawMat(g,s.px,s.pal,0,0)});
  avC.querySelectorAll('canvas[data-it]').forEach(c=>{
    const it=IT_BY[c.dataset.it];
    if(it.px){c.width=it.px[0].length;c.height=it.px.length;drawMat(c.getContext('2d'),it.px,it.pal,0,0)}
    else{c.width=8;c.height=8;const g=c.getContext('2d');g.fillStyle=it.rodPal.base;for(let k=0;k<8;k++)g.fillRect(k,7-k,2,2);g.fillStyle=it.rodPal.acc;g.fillRect(3,4,2,2)}
    c.style.width=c.width*4+'px';c.style.height=c.height*4+'px';
  });
  avC.querySelectorAll('[data-an]').forEach(b=>b.onclick=()=>{avAnim=b.dataset.an;avT=0;renderAv()});
  avC.querySelectorAll('[data-tb]').forEach(b=>b.onclick=()=>{avTab=b.dataset.tb;renderAv()});
  avC.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>{avCat=b.dataset.ct;renderAv()});
  avC.querySelectorAll('[data-eq]').forEach(b=>b.onclick=()=>{if(COS.equip(b.dataset.eq)){pv=eqCfg();beep(660,.08,'triangle');ui();renderAv()}});
  avC.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const id=b.dataset.buy;if(COS.buy(id)){COS.equip(id);pv=eqCfg();beep(880,.12,'triangle');ui();renderAv()}});
  avC.querySelectorAll('[data-un]').forEach(b=>b.onclick=()=>{COS.unequip(b.dataset.un);pv=eqCfg();ui();renderAv()});
  avC.querySelectorAll('.card[data-sel]').forEach(cd=>cd.onclick=e=>{if(e.target.closest('button'))return;const o=COS.get(cd.dataset.sel);if(SK_BY[o.id])pv.skin=o.id;else pv[o.category]=o.id;renderAv()});
  $('avx').onclick=()=>avP.classList.remove('on');
  drawAvPrev();
}
$('avb').onclick=openAv;
setInterval(()=>{if(avP.classList.contains('on')){avT+=.12;drawAvPrev()}},120);
// ---- Günlük: Koleksiyon / Başarımlar / İstatistik
let colTab='col';
function fmtT(s){const m=Math.floor(s/60);return m>=60?Math.floor(m/60)+' sa '+(m%60)+' dk':m+' dk'}
function renderCol(){
  let h='<h2><span>Günlük</span><span>'+nSp()+'/'+FISH.length+'</span></h2>';
  h+='<div class="tabs2">'+[['col','Koleksiyon'],['ach','Başarımlar'],['stat','İstatistik'],['lb','Sıralama']].map(a=>'<button data-ct2="'+a[0]+'" class="'+(colTab==a[0]?'on':'')+'">'+a[1]+'</button>').join('')+'</div>';
  if(colTab=='lb'){h+=lbHTML()}else if(colTab=='col'){
    MAPS.forEach((M,mi)=>{h+='<h3>'+(mi<=S.mapMax?M.n:'???')+'</h3>';[...M.pool,M.boss].forEach(i=>{const r=S.rec[i];h+='<div class="card"><canvas class="icf" data-f="'+i+'" width="24" height="12"></canvas><div class="ci"><b>'+(r!=null?FISH[i].n:'???')+(i==M.boss?' ★ BOSS':'')+'</b><small>'+(r!=null?'Rekor: '+kgs(r)+' kg':'Henüz yakalanmadı')+'</small></div></div>'})});
  }else if(colTab=='ach'){
    ACH.forEach(a=>{
      const v=Math.min(a.t,a.v()),done=S.achN[a.id],cl=S.ach[a.id],o=SK_BY[a.it]||IT_BY[a.it]||DEC_BY[a.it];
      const sb=cl?'<span class="tag">Alındı</span>':done?'<button data-ac="'+a.id+'">AL</button>':'<span class="dim">'+Math.floor(v)+'/'+a.t+'</span>';
      h+='<div class="card"><div class="ci"><b>'+a.n+'</b><small>'+a.d+'<br>Ödül: '+o.name+' + '+a.xp+' XP</small><div class="qb"><i style="width:'+(v/a.t*100)+'%"></i></div></div><div>'+sb+'</div></div>';
    });
  }else{
    const T=S.stat,rows=[['Toplam yakalanan',T.c],['Geri bırakılan',T.r],['Tasmalama',T.hk],['Misina kopması',T.sn],['En uzun seri',T.bs],['En ağır balık',T.hn?T.hn+' '+kgs(T.hv)+' kg':'-'],['Boss yakalanan',nBoss()+'/5'],['Satıştan kazanç',T.e],['Oynama süresi',fmtT(T.pl)],['Kedi Pamuk',['Çekingen','Meraklı','Yakın','Dost','En iyi dost'][catLv()]]];
    MAPS.forEach((M,i)=>rows.push([M.n,(T.mc[i]||0)+' balık']));
    rows.forEach(r=>{h+='<div class="card" style="justify-content:space-between;padding:8px 10px"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>'});h+='<button id="shr" style="margin-top:10px">PAYLAŞ</button>';
  }
  h+='<button class="close alt" id="cc">Oltaya dön</button>';
  colC.innerHTML=h;
  colC.querySelectorAll('canvas.icf').forEach(c=>{const i=+c.dataset.f;icFish(c,S.rec[i]!=null?FISH[i].c:'#3a3150')});
  if(colTab=='lb')lbBind();colC.querySelectorAll('[data-ct2]').forEach(b=>b.onclick=()=>{colTab=b.dataset.ct2;renderCol()});
  colC.querySelectorAll('[data-ac]').forEach(b=>b.onclick=()=>{const a=ACH.find(q=>q.id==b.dataset.ac);if(a&&S.achN[a.id]&&!S.ach[a.id]){S.ach[a.id]=true;grant(a.it);const up=addXp(a.xp);beep(990,.15,'triangle');pop('Ödül: '+(SK_BY[a.it]||IT_BY[a.it]||DEC_BY[a.it]).name+(up.length?' · '+up[0]:''));save();ui()}});
  $('cc').onclick=()=>colP.classList.remove('on');
}
// ---- Süs sekmesi (dükkan)
function decHTML(){
  let h='<div class="dim" style="text-align:left;margin-bottom:6px">İskelede iki yer var: SOL ve SAĞ. Süsler tüm haritalarda görünür.</div>';
  DECOR.forEach(d=>{
    const own=S.dec.own[d.id],ea=S.dec.eq.a==d.id,eb=S.dec.eq.b==d.id;let s;
    if(own)s='<div style="display:flex;flex-direction:column;gap:6px"><button data-ds="'+d.id+':a" class="'+(ea?'':'alt')+'">'+(ea?'SOL ✓':'SOL')+'</button><button data-ds="'+d.id+':b" class="'+(eb?'':'alt')+'">'+(eb?'SAĞ ✓':'SAĞ')+'</button></div>';
    else if(d.map==S.map)s='<button data-db="'+d.id+'" '+(S.m<d.price?'disabled':'')+'>🪙'+d.price+'</button>';
    else s='<span class="dim">Satış:<br>'+MAPS[d.map].n+'</span>';
    h+='<div class="card" style="'+(own||d.map==S.map?'':'opacity:.6')+'"><canvas class="icb" data-dc="'+d.id+'"></canvas><div class="ci"><b>'+d.name+'</b><small>'+(own?'Sahipsin':'Fiyat: '+d.price+' '+CUR[d.map])+'</small></div><div>'+s+'</div></div>';
  });
  return h;
}
function decBind(){
  shopC.querySelectorAll('canvas[data-dc]').forEach(c=>{const d=DEC_BY[c.dataset.dc];c.width=d.px[0].length;c.height=d.px.length;drawMat(c.getContext('2d'),d.px,d.pal,0,0);c.style.width=c.width*5+'px';c.style.height=c.height*5+'px'});
  shopC.querySelectorAll('[data-db]').forEach(b=>b.onclick=()=>{const d=DEC_BY[b.dataset.db];if(S.m>=d.price&&d.map==S.map&&!S.dec.own[d.id]){S.m-=d.price;S.dec.own[d.id]=true;const sl2=!S.dec.eq.a?'a':!S.dec.eq.b?'b':null;if(sl2)S.dec.eq[sl2]=d.id;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-ds]').forEach(b=>b.onclick=()=>{const p=b.dataset.ds.split(':'),id=p[0],sl2=p[1],o=sl2=='a'?'b':'a';S.dec.eq[sl2]=(S.dec.eq[sl2]==id)?null:id;if(S.dec.eq[o]==id)S.dec.eq[o]=null;beep(660,.08,'triangle');save();ui()});
}
// ---- Öğretici
const tutEl=$('tut'),tutT=$('tutt'),tutS=$('tuts');
function tutUI(){
  const k=S.tut==null?0:S.tut,hls=[reelEl,sl,sellB,relB,$('tb'),$('mid')];
  if(k>=5||paused()){tutEl.style.display='none';hls.forEach(e=>e.classList.remove('hl'));return}
  let txt='',on=[];
  if(k==0){txt='Oltayı atmak için AT düğmesine bas.';on=[reelEl]}
  else if(k==1){txt=st=='bite'?'MANTAR OYNUYOR! ÇEK düğmesine hemen bas: tasmala!':'Mantar suya düştü. Oynamaya başlayınca ÇEK düğmesine bas!';on=[reelEl]}
  else if(k==2){txt='ÇEK düğmesini basılı tut: balık gelir. Sol kaydırıcı kalama: balık misina alıyorsa YUKARI, bar kırmızıya yaklaşırsa AŞAĞI.';on=[sl,reelEl]}
  else if(k==3){txt='Yakaladın! SAT altın verir, GERİ BIRAK iki kat XP verir.';on=[sellB,relB]}
  else{txt='Üstteki menüler: Dükkan, Harita, Görevler, Ağ ve Avatar. İyi avlar!';on=[$('tb'),$('mid')]}
  if(tutT.textContent!==txt)tutT.textContent=txt;
  const lab=k==4?'BAŞLA':'ATLA';if(tutS.textContent!==lab)tutS.textContent=lab;
  tutEl.style.display='block';
  hls.forEach(e=>e.classList.toggle('hl',on.includes(e)));
}
tutS.onclick=()=>{S.tut=5;save();tutUI()};
document.querySelectorAll('.ov').forEach(o=>{const b=document.createElement('button');b.className='ovx';b.textContent='✕';b.onclick=()=>{o.classList.remove('on');rst=false};o.appendChild(b)});
// ---- DÜKKAN: tek para birimi; hangi adadaysan sadece o adanın ürünleri satılır (kademe = harita+1)
function renderShop(){
  const mi=S.map,M=MAPS[mi],T=['rod','reel','line','bait','net','dec','bo'],TN={rod:'Olta',reel:'Makara',line:'Misina',bait:'Yem',net:'Ağ',dec:'Süs',bo:'Boost'};
  let h='<h2><span>Dükkan</span><span>🪙 '+S.m+'</span></h2><canvas class="gp" id="gp" width="72" height="44"></canvas><div class="dim" style="text-align:center;margin-bottom:10px">'+M.n+'  ·  Seviye '+S.lvl+'<br>Sadece bu adanın ürünleri satılır</div><div id="tabs">'+T.map(k=>'<button data-t="'+k+'" class="'+(tab==k?'on':'')+'">'+TN[k]+'</button>').join('')+'</div>';
  if(tab=='dec')h+=decHTML();else if(tab=='bo')h+=boHTML();
  else if(tab=='net'){
    const n=NETS[mi],lv=S.net.lvl;let s;
    if(mi<lv)s='<span class="tag">Sahipsin</span>';
    else if(S.lvl<n.lv)s='<span class="dim">Seviye '+n.lv+'<br>gerekli</span>';
    else if(mi>lv)s='<span class="dim">Önce: '+MAPS[lv].n+'<br>ağını al</span>';
    else s='<button data-n="'+mi+'" '+(S.m<n.c?'disabled':'')+'>🪙'+n.c+'</button>';
    h+='<div class="card"><canvas class="ic" data-i="'+mi+'" width="8" height="8"></canvas><div class="ci"><b>'+n.n+'</b><small>Kapasite '+n.cap+' balık · '+n.rate+' balık/saat<br>Gerekli seviye: '+n.lv+'</small></div><div>'+s+'</div></div>';
  }else{
    const C=CAT[tab],i=mi+1,own=S.own[tab];
    if(tab=='bait')h+=bossCard()+sbHTML();
    let s;
    if(i<=own)s='<span class="tag">Sahipsin</span>';
    else if(S.lvl<UNL[i])s='<span class="dim">Seviye '+UNL[i]+'<br>gerekli</span>';
    else if(i>own+1)s='<span class="dim">Önce: '+MAPS[own].n+'<br>dükkanından</span>';
    else s='<button data-b="'+i+'" '+(S.m<C.c[i]?'disabled':'')+'>🪙'+C.c[i]+'</button>';
    h+='<div class="card"><canvas class="ic" data-i="'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+C.n[i]+'</b><small>'+C.e(i)+'<br>Gerekli seviye: '+UNL[i]+'</small></div><div>'+s+'</div></div>';
    h+='<div class="dim" style="text-align:left;margin-top:8px">Sahip olduğun takdımı AVATAR → Envanter bölümünden takıyorsun.</div>';
  }
  h+='<button class="close alt" id="sc">Oltaya dön</button>';
  shopC.innerHTML=h;
  shopC.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderShop()});
  shopC.querySelectorAll('canvas.ic').forEach(c=>icon(c,tab,+c.dataset.i));
  preview($('gp'));if(tab=='dec')decBind();
  shopC.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b,c=CAT[tab].c[i];if(S.own[tab]==i-1&&S.m>=c&&S.lvl>=UNL[i]){S.m-=c;S.own[tab]=i;S[tab]=i;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const i=+b.dataset.n,n=NETS[i];if(S.net.lvl==i&&S.m>=n.c&&S.lvl>=n.lv){netTick();S.m-=n.c;S.net.lvl=i+1;S.net.t=Date.now();beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-bb]').forEach(b=>b.onclick=()=>{const c=BBC[S.map],BM=MAPS[S.map];if(S.m>=c&&S.rod>=BM.br&&S.line>=BM.br){S.m-=c;S.bb[S.map]=(S.bb[S.map]||0)+1;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-arm]').forEach(b=>b.onclick=()=>{S.arm=!S.arm;beep(660,.08,'triangle');save();ui()});
  $('sc').onclick=()=>shopP.classList.remove('on');
}
function decHTML(){
  let h='';
  DECOR.filter(d=>d.map==S.map).forEach(d=>{
    const own=S.dec.own[d.id];
    const s=own?'<span class="tag">Sahipsin</span>':'<button data-db="'+d.id+'" '+(S.m<d.price?'disabled':'')+'>🪙'+d.price+'</button>';
    h+='<div class="card"><canvas class="icb" data-dc="'+d.id+'"></canvas><div class="ci"><b>'+d.name+'</b><small>İskeleye konur</small></div><div>'+s+'</div></div>';
  });
  h+='<div class="dim" style="text-align:left;margin-top:8px">Süsleri AVATAR → Envanter bölümünden yerleştiriyorsun.</div>';
  return h;
}
function decBind(){
  shopC.querySelectorAll('canvas[data-dc]').forEach(c=>{const d=DEC_BY[c.dataset.dc];c.width=d.px[0].length;c.height=d.px.length;drawMat(c.getContext('2d'),d.px,d.pal,0,0);c.style.width=c.width*5+'px';c.style.height=c.height*5+'px'});
  shopC.querySelectorAll('[data-db]').forEach(b=>b.onclick=()=>{const d=DEC_BY[b.dataset.db];if(S.m>=d.price&&d.map==S.map&&!S.dec.own[d.id]){S.m-=d.price;S.dec.own[d.id]=true;const sl2=!S.dec.eq.a?'a':!S.dec.eq.b?'b':null;if(sl2)S.dec.eq[sl2]=d.id;beep(880,.12,'triangle');save();ui()}});
}
// ---- ENVANTER (Avatar penceresi): sahip olunan takdımı tak, süsleri iskeleye yerleştir
function invHTML(){
  let h='';
  ['rod','reel','line','bait'].forEach(cat=>{
    h+='<h3>'+CAT[cat].t+'</h3>';
    CAT[cat].n.forEach((nm,i)=>{
      if(i>S.own[cat])return;const eq=S[cat]==i;
      h+='<div class="card"><canvas class="ic" data-gc="'+cat+':'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+nm+'</b><small>'+CAT[cat].e(i)+'</small></div><div>'+(eq?'<span class="tag">Takılı</span>':'<button data-ge="'+cat+':'+i+'">TAK</button>')+'</div></div>';
    });
  });
  h+='<h3>İskele Süsleri</h3>';
  const own=DECOR.filter(d=>S.dec.own[d.id]);
  if(!own.length)h+='<div class="dim" style="text-align:left">Henüz süsün yok. Her adanın dükkanından alabilirsin.</div>';
  own.forEach(d=>{
    const ea=S.dec.eq.a==d.id,eb=S.dec.eq.b==d.id;
    h+='<div class="card"><canvas class="icb" data-dc2="'+d.id+'"></canvas><div class="ci"><b>'+d.name+'</b></div><div style="display:flex;flex-direction:column;gap:6px"><button data-ds2="'+d.id+':a" class="'+(ea?'':'alt')+'">'+(ea?'SOL ✓':'SOL')+'</button><button data-ds2="'+d.id+':b" class="'+(eb?'':'alt')+'">'+(eb?'SAĞ ✓':'SAĞ')+'</button></div></div>';
  });
  return h;
}
function invBind(){
  avC.querySelectorAll('canvas[data-gc]').forEach(c=>{const p=c.dataset.gc.split(':');icon(c,p[0],+p[1])});
  avC.querySelectorAll('canvas[data-dc2]').forEach(c=>{const d=DEC_BY[c.dataset.dc2];c.width=d.px[0].length;c.height=d.px.length;drawMat(c.getContext('2d'),d.px,d.pal,0,0);c.style.width=c.width*5+'px';c.style.height=c.height*5+'px'});
  avC.querySelectorAll('[data-ge]').forEach(b=>b.onclick=()=>{const p=b.dataset.ge.split(':');S[p[0]]=+p[1];beep(660,.08,'triangle');save();ui();renderAv()});
  avC.querySelectorAll('[data-ds2]').forEach(b=>b.onclick=()=>{const p=b.dataset.ds2.split(':'),id=p[0],sl2=p[1],o=sl2=='a'?'b':'a';S.dec.eq[sl2]=(S.dec.eq[sl2]==id)?null:id;if(S.dec.eq[o]==id)S.dec.eq[o]=null;beep(660,.08,'triangle');save();ui();renderAv()});
}
function sbHTML(){
  let h='<h3>Özel Yemler (10 adetlik paket)</h3>';
  SBAITS.filter(d=>d.map==S.map).forEach(d=>{
    const n=S.sb[d.id]||0,act=S.sba==d.id&&n>0;
    h+='<div class="card"><div class="ci"><b>'+d.name+'</b><small>Hedef: '+TGN[d.tg]+'<br>Elinde: '+n+'</small></div><div style="display:flex;flex-direction:column;gap:6px;align-items:stretch"><button data-sbb="'+d.id+'" '+(S.m<d.price?'disabled':'')+'>🪙'+d.price+'</button>'+(n>0?'<button data-sbu="'+d.id+'" class="'+(act?'':'alt')+'">'+(act?'HAZIR ✓':'KULLAN')+'</button>':'')+'</div></div>';
  });
  return h;
}
function boHTML(){
  const b=BOOST.find(q=>q.map==S.map);
  return'<div class="card"><div class="ci"><b>'+b.name+'</b><small>'+b.d+'<br>Kalan: XP '+S.bo.xp+' · Satış '+S.bo.gold+'</small></div><button data-bo="1" '+(S.m<b.price?'disabled':'')+'>🪙'+b.price+'</button></div><div class="dim" style="text-align:left;margin-top:8px">Güçlendiriciler her yakalamada bir hak harcar.</div>';
}
// Olay yönlendirme: dükkan kartları her yenilenince yeniden bağlamaya gerek kalmaz
shopC.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sbb){const d=SB_BY[b.dataset.sbb];if(d&&d.map==S.map&&S.m>=d.price){S.m-=d.price;S.sb[d.id]=(S.sb[d.id]||0)+10;if(!S.sba)S.sba=d.id;beep(880,.12,'triangle');save();ui()}}
  else if(b.dataset.sbu){S.sba=(S.sba==b.dataset.sbu)?null:b.dataset.sbu;beep(660,.08,'triangle');save();ui()}
  else if(b.dataset.bo){const o=BOOST.find(q=>q.map==S.map);if(o&&S.m>=o.price){S.m-=o.price;if(o.id!='gold')S.bo.xp+=10;if(o.id!='xp')S.bo.gold+=10;beep(880,.12,'triangle');save();ui()}}
});
function shareStats(){
  const T=S.stat,txt='Gün Batımı Oltası 🎣\nSeviye '+S.lvl+' · '+T.c+' balık · '+nSp()+'/'+FISH.length+' tür'+(T.hn?'\nEn ağır: '+T.hn+' '+kgs(T.hv)+' kg':'')+'\nSen de dene!';
  if(navigator.share){navigator.share({title:'Gün Batımı Oltası',text:txt,url:location.href}).catch(()=>{})}
  else if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt+'\n'+location.href).then(()=>pop('Panoya kopyalandı!')).catch(()=>pop('Kopyalanamadı'))}
  else pop('Paylaşım bu cihazda desteklenmiyor');
}
colC.addEventListener('click',e=>{if(e.target.id==='shr')shareStats()});
// ---- DÜKKAN v3: her ada olta/makara/misinadan 3 çeşit, yem, eklenti, ağ, süs, boost satar
function chmHTML(){
  let h='';
  ITEMS.filter(i=>i.category=='charm'&&i.map==S.map).forEach(i=>{
    const own=COS.owned(i.id);
    const s=own?'<span class="tag">Sahipsin</span>':'<button data-cb="'+i.id+'" '+(S.m<i.price?'disabled':'')+'>🪙'+i.price+'</button>';
    h+='<div class="card"><canvas class="icb" data-ci="'+i.id+'"></canvas><div class="ci"><b>'+i.name+'</b><small>Oltaya takılan küçük eklenti</small></div><div>'+s+'</div></div>';
  });
  h+='<div class="dim" style="text-align:left;margin-top:8px">Eklentiyi AVATAR → Aksesuarlar → Olta Eklentileri bölümünden takıyorsun.</div>';
  return h;
}
shopC.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&b.dataset.cb){const it=IT_BY[b.dataset.cb];if(it&&it.map==S.map&&!COS.owned(it.id)&&COS.buy(it.id)){COS.equip(it.id);beep(880,.12,'triangle');ui()}}});
function renderShop(){
  const mi=S.map,M=MAPS[mi],t=mi+1,T=['rod','reel','line','bait','chm','net','dec','bo'],TN={rod:'Olta',reel:'Makara',line:'Misina',bait:'Yem',chm:'Eklenti',net:'Ağ',dec:'Süs',bo:'Boost'};
  let h='<h2><span>Dükkan</span><span>🪙 '+S.m+'</span></h2><canvas class="gp" id="gp" width="72" height="44"></canvas><div class="dim" style="text-align:center;margin-bottom:10px">'+M.n+'  ·  Seviye '+S.lvl+'<br>Sadece bu adanın ürünleri satılır</div><div id="tabs">'+T.map(k=>'<button data-t="'+k+'" class="'+(tab==k?'on':'')+'">'+TN[k]+'</button>').join('')+'</div>';
  if(tab=='dec')h+=decHTML();
  else if(tab=='bo')h+=boHTML();
  else if(tab=='chm')h+=chmHTML();
  else if(tab=='net'){
    const n=NETS[mi],lv=S.net.lvl;let s;
    if(mi<lv)s='<span class="tag">Sahipsin</span>';
    else if(S.lvl<n.lv)s='<span class="dim">Seviye '+n.lv+'<br>gerekli</span>';
    else if(mi>lv)s='<span class="dim">Önce: '+MAPS[lv].n+'<br>ağını al</span>';
    else s='<button data-n="'+mi+'" '+(S.m<n.c?'disabled':'')+'>🪙'+n.c+'</button>';
    h+='<div class="card"><canvas class="ic" data-i="'+mi+'" width="8" height="8"></canvas><div class="ci"><b>'+n.n+'</b><small>Kapasite '+n.cap+' balık · '+n.rate+' balık/saat<br>Gerekli seviye: '+n.lv+'</small></div><div>'+s+'</div></div>';
  }else if(tab=='bait'){
    const C=CAT.bait,i=t,own=S.own.bait;
    h+=bossCard()+sbHTML();
    let s;
    if(i<=own)s='<span class="tag">Sahipsin</span>';
    else if(S.lvl<UNL[i])s='<span class="dim">Seviye '+UNL[i]+'<br>gerekli</span>';
    else if(i>own+1)s='<span class="dim">Önce: '+MAPS[own].n+'<br>dükkanından</span>';
    else s='<button data-b="'+i+'" '+(S.m<C.c[i]?'disabled':'')+'>🪙'+C.c[i]+'</button>';
    h+='<h3>Yem Kademesi</h3><div class="card"><canvas class="ic" data-i="'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+C.n[i]+'</b><small>'+C.e(i)+'<br>Gerekli seviye: '+UNL[i]+'</small></div><div>'+s+'</div></div>';
  }else{
    GV[tab].n[t].forEach((nm,vi)=>{
      const id=tab+t+VAR[vi],own=!!S.og[id],price=Math.round(CAT[tab].c[t]*(vi?1.25:1)),v=GV[tab].v[vi];let s;
      if(own)s='<span class="tag">Sahipsin</span>';
      else if(S.lvl<UNL[t])s='<span class="dim">Seviye '+UNL[t]+'<br>gerekli</span>';
      else if(ownedTier(tab)<t-1)s='<span class="dim">Önce: '+MAPS[ownedTier(tab)].n+'<br>dükkanından</span>';
      else s='<button data-g="'+id+'" '+(S.m<price?'disabled':'')+'>🪙'+price+'</button>';
      h+='<div class="card"><canvas class="ic" data-i="'+t+'" width="8" height="8"></canvas><div class="ci"><b>'+nm+'</b><small>'+CAT[tab].e(t)+'<br>'+v.t+'<br>Gerekli seviye: '+UNL[t]+'</small></div><div>'+s+'</div></div>';
    });
    h+='<div class="dim" style="text-align:left;margin-top:8px">Sahip olduğun takdımı AVATAR → Envanter bölümünden takıyorsun.</div>';
  }
  h+='<button class="close alt" id="sc">Oltaya dön</button>';
  shopC.innerHTML=h;
  shopC.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;renderShop()});
  shopC.querySelectorAll('canvas.ic').forEach(c=>icon(c,tab,+c.dataset.i));
  shopC.querySelectorAll('canvas[data-ci]').forEach(c=>{const d=IT_BY[c.dataset.ci];c.width=d.px[0].length;c.height=d.px.length;drawMat(c.getContext('2d'),d.px,d.pal,0,0);c.style.width=c.width*6+'px';c.style.height=c.height*6+'px'});
  preview($('gp'));if(tab=='dec')decBind();
  shopC.querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const i=+b.dataset.b,c=CAT.bait.c[i];if(S.own.bait==i-1&&S.m>=c&&S.lvl>=UNL[i]){S.m-=c;S.own.bait=i;S.bait=i;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{
    const id=b.dataset.g,g=gInfo(id);if(!g)return;const price=Math.round(CAT[g.cat].c[g.t]*(g.v=='a'?1:1.25));
    if(!S.og[id]&&S.m>=price&&S.lvl>=UNL[g.t]&&ownedTier(g.cat)>=g.t-1){S.m-=price;S.og[id]=true;S.eg[g.cat]=id;S.own[g.cat]=Math.max(S.own[g.cat]||0,g.t);applyGear();beep(880,.12,'triangle');save();ui()}
  });
  shopC.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{const i=+b.dataset.n,n=NETS[i];if(S.net.lvl==i&&S.m>=n.c&&S.lvl>=n.lv){netTick();S.m-=n.c;S.net.lvl=i+1;S.net.t=Date.now();beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-bb]').forEach(b=>b.onclick=()=>{const c=BBC[S.map],BM=MAPS[S.map];if(S.m>=c&&S.rod>=BM.br&&S.line>=BM.br){S.m-=c;S.bb[S.map]=(S.bb[S.map]||0)+1;beep(880,.12,'triangle');save();ui()}});
  shopC.querySelectorAll('[data-arm]').forEach(b=>b.onclick=()=>{S.arm=!S.arm;beep(660,.08,'triangle');save();ui()});
  $('sc').onclick=()=>shopP.classList.remove('on');
}
// ---- ENVANTER v2: sürüm varyantları dahil sahip olunan olta/makara/misina, yem kademeleri, süsler
function invHTML(){
  let h='';
  ['rod','reel','line'].forEach(cat=>{
    h+='<h3>'+CAT[cat].t+'</h3>';
    Object.keys(S.og).map(k=>gInfo(k)).filter(g=>g&&g.cat==cat).sort((a,b)=>a.t-b.t||a.v.localeCompare(b.v)).forEach(g=>{
      const id=cat+g.t+g.v,nm=GV[cat].n[g.t][VI[g.v]],eq=S.eg[cat]==id;
      h+='<div class="card"><canvas class="ic" data-gc="'+cat+':'+g.t+'" width="8" height="8"></canvas><div class="ci"><b>'+nm+'</b><small>'+CAT[cat].e(g.t)+'<br>'+GV[cat].v[VI[g.v]].t+'</small></div><div>'+(eq?'<span class="tag">Takılı</span>':'<button data-ge2="'+id+'">TAK</button>')+'</div></div>';
    });
  });
  h+='<h3>Yem</h3>';
  CAT.bait.n.forEach((nm,i)=>{if(i>S.own.bait)return;const eq=S.bait==i;h+='<div class="card"><canvas class="ic" data-gc="bait:'+i+'" width="8" height="8"></canvas><div class="ci"><b>'+nm+'</b><small>'+CAT.bait.e(i)+'</small></div><div>'+(eq?'<span class="tag">Takılı</span>':'<button data-ge="bait:'+i+'">TAK</button>')+'</div></div>'});
  h+='<h3>İskele Süsleri</h3>';
  const own=DECOR.filter(d=>S.dec.own[d.id]);
  if(!own.length)h+='<div class="dim" style="text-align:left">Henüz süsün yok. Her adanın dükkanından alabilirsin.</div>';
  own.forEach(d=>{
    const ea=S.dec.eq.a==d.id,eb=S.dec.eq.b==d.id;
    h+='<div class="card"><canvas class="icb" data-dc2="'+d.id+'"></canvas><div class="ci"><b>'+d.name+'</b></div><div style="display:flex;flex-direction:column;gap:6px"><button data-ds2="'+d.id+':a" class="'+(ea?'':'alt')+'">'+(ea?'SOL ✓':'SOL')+'</button><button data-ds2="'+d.id+':b" class="'+(eb?'':'alt')+'">'+(eb?'SAĞ ✓':'SAĞ')+'</button></div></div>';
  });
  return h;
}
function invBind(){
  avC.querySelectorAll('canvas[data-gc]').forEach(c=>{const p=c.dataset.gc.split(':');icon(c,p[0],+p[1])});
  avC.querySelectorAll('canvas[data-dc2]').forEach(c=>{const d=DEC_BY[c.dataset.dc2];c.width=d.px[0].length;c.height=d.px.length;drawMat(c.getContext('2d'),d.px,d.pal,0,0);c.style.width=c.width*5+'px';c.style.height=c.height*5+'px'});
  avC.querySelectorAll('[data-ge]').forEach(b=>b.onclick=()=>{const p=b.dataset.ge.split(':');S[p[0]]=+p[1];beep(660,.08,'triangle');save();ui();renderAv()});
  avC.querySelectorAll('[data-ge2]').forEach(b=>b.onclick=()=>{const id=b.dataset.ge2,g=gInfo(id);if(g&&S.og[id]){S.eg[g.cat]=id;applyGear();beep(660,.08,'triangle');save();ui();renderAv()}});
  avC.querySelectorAll('[data-ds2]').forEach(b=>b.onclick=()=>{const p=b.dataset.ds2.split(':'),id=p[0],sl2=p[1],o=sl2=='a'?'b':'a';S.dec.eq[sl2]=(S.dec.eq[sl2]==id)?null:id;if(S.dec.eq[o]==id)S.dec.eq[o]=null;beep(660,.08,'triangle');save();ui();renderAv()});
}
// ---- LİDERLİK TABLOSU (db: paylaşılan kayıtlar; her oyuncu yalnızca kendi satırını yazar)
let lbDb=null,lbUid=null,lbMetric='hv',lbRows=null,lbMsg='',lbLast=0,lbKey='',lbCan=true,lbFetchedAt=0;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function lbKeyId(){return lbUid?String(lbUid):null}
async function lbInit(){
  try{if(!window.claude||!claude.use)return;const r=await Promise.all([claude.use('db'),claude.use('user')]);lbDb=r[0];if(r[1])lbUid=await r[1].id()}catch(e){}
}
async function lbPush(force){
  if(!lbDb||!lbUid||!lbCan)return;const now=Date.now();if(!force&&now-lbLast<45000)return;
  const T=S.stat,rec={n:(S.nick||'Balıkçı').slice(0,14),lv:S.lvl,c:T.c,hv:Math.round(T.hv*100)/100,hn:T.hn||'',col:nSp(),b:nBoss(),t:now};
  const key=JSON.stringify([rec.n,rec.lv,rec.c,rec.hv,rec.col]);if(!force&&key===lbKey)return;
  lbLast=now;try{await lbDb.doc('lb/'+lbKeyId()).set(rec);lbKey=key}catch(e){if(e&&e.code==='invalid_argument')lbCan=false}
}
function renderIfLb(){if(colP.classList.contains('on')&&colTab=='lb')renderCol()}
async function lbFetch(){
  lbFetchedAt=Date.now();
  if(!lbDb){lbRows=[];lbMsg='Online sıralama bu görünümde kullanılamıyor.';renderIfLb();return}
  try{await lbPush(true);const snap=await lbDb.collection('lb').orderBy(lbMetric,'desc').limit(25).get();lbRows=snap.docs.map(d=>Object.assign({id:d.id},d.data()));lbMsg=lbCan?'':'Skorunu göndermek için Katkıcı yetkisi gerekir.'}
  catch(e){lbMsg='Sıralama yüklenemedi.'}
  renderIfLb();
}
function lbVal(r){return lbMetric=='hv'?kgs(r.hv||0)+' kg':lbMetric=='lv'?'Sv '+(r.lv||0):lbMetric=='c'?(r.c||0):(r.col||0)+'/'+FISH.length}
function lbHTML(){
  let h='<div class="tabs2">'+[['hv','En ağır'],['lv','Seviye'],['c','Yakalama'],['col','Koleksiyon']].map(a=>'<button data-lbm="'+a[0]+'" class="'+(lbMetric==a[0]?'on':'')+'">'+a[1]+'</button>').join('')+'</div>';
  h+='<div class="card"><div class="ci">Takma adın<small><input id="nick" maxlength="14" value="'+esc(S.nick||'')+'" placeholder="Balıkçı" style="width:100%;font:inherit;font-size:9px;background:#0e0a18;color:#ffe9d6;border:2px solid #4b3f72;padding:6px;box-sizing:border-box;margin-top:4px"></small></div><button data-lbn="1">KAYDET</button></div>';
  if(lbMsg)h+='<div class="dim" style="text-align:left;margin:6px 0">'+lbMsg+'</div>';
  if(lbRows==null)h+='<div class="dim" style="text-align:left">Yükleniyor...</div>';
  else if(!lbRows.length&&!lbMsg)h+='<div class="dim" style="text-align:left">Henüz kimse yok. İlk sen ol!</div>';
  (lbRows||[]).forEach((r,i)=>{
    const me=lbUid&&r.id==lbKeyId();
    h+='<div class="card" style="'+(me?'border-color:#ffd23f':'')+'"><b style="width:26px">'+(i+1)+'</b><div class="ci"><b>'+esc(r.n||'?')+'</b><small>Sv '+(r.lv||0)+' · '+(r.c||0)+' balık · '+(r.col||0)+' tür'+(r.hn?'<br>En ağır: '+esc(r.hn)+' '+kgs(r.hv||0)+' kg':'')+'</small></div><b>'+lbVal(r)+'</b></div>';
  });
  h+='<button class="alt" data-lbr="1" style="margin-top:8px">YENİLE</button>';
  return h;
}
function lbBind(){
  colC.querySelectorAll('[data-lbm]').forEach(b=>b.onclick=()=>{lbMetric=b.dataset.lbm;lbRows=null;lbFetchedAt=0;renderCol()});
  colC.querySelectorAll('[data-lbn]').forEach(b=>b.onclick=()=>{const v=($('nick').value||'').trim().slice(0,14);S.nick=v;save();lbKey='';lbPush(true).then(()=>{lbFetchedAt=0;lbFetch()});pop('Takma ad kaydedildi')});
  colC.querySelectorAll('[data-lbr]').forEach(b=>b.onclick=()=>{lbFetchedAt=0;lbFetch()});
  if(Date.now()-lbFetchedAt>15000)lbFetch();
}
lbInit();
let rst=false;
function renderSet(){
  const o=(k,l)=>'<div class="card"><div class="ci">'+l+'</div><button data-k="'+k+'" class="'+(S.set[k]?'':'alt')+'">'+(S.set[k]?'Açık':'Kapalı')+'</button></div>';
  setC.innerHTML='<h2><span>Ayarlar</span></h2>'+o('snd','Ses efektleri')+o('mus','Müzik')+o('vib','Titreşim')+o('left','Sol elli mod')+'<div class="card"><div class="ci">Öğretici</div><button data-tut="1" class="alt">Göster</button></div>'+'<div class="card"><div class="ci">Hakkında<small>Gün Batımı Oltası · v1.0<br>Pikselli, sakin bir balık tutma oyunu. Haritalar, boss balıklar, ağ, avatar ve görevler seni bekliyor. İyi avlar!</small></div></div>'+
   '<div class="card"><div class="ci">İlerlemeyi sıfırla</div><button class="alt" id="rs">'+(rst?'Emin misin?':'Sıfırla')+'</button></div><button class="close alt" id="sc2">Oyuna dön</button>';
  setC.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;S.set[k]=S.set[k]?0:1;ctl.classList.toggle('left',!!S.set.left);save();renderSet()});
  $('rs').onclick=()=>{if(!rst){rst=true;renderSet();return}try{localStorage.removeItem(KEY)}catch(e){}S=fresh();initGear();rst=false;st='idle';pend=null;ctl.classList.remove('left');ui();renderSet()};
  setC.querySelectorAll('[data-tut]').forEach(b=>b.onclick=()=>{S.tut=0;save();setP.classList.remove('on')});
  $('sc2').onclick=()=>{rst=false;setP.classList.remove('on')};
}
$('shop').onclick=()=>openOv(shopP,renderShop);
$('colb').onclick=()=>openOv(colP,renderCol);
$('menu').onclick=()=>openOv(setP,renderSet);
$('mapb').onclick=()=>{selMap=S.map;openOv(mapP,renderMap)};
$('qb').onclick=()=>openOv(qP,renderQ);
$('nb').onclick=()=>openOv(netP,renderNet);
ctl.classList.toggle('left',!!S.set.left);
if(S.net.lvl){netTick();if(S.net.f>=1){toast='Ağında '+fl(S.net.f)+' balık birikti';toastT=6}}
setInterval(()=>{if(!paused()||netP.classList.contains('on'))ui()},5000);
setInterval(()=>{if(mapP.classList.contains('on')&&mapCv&&mapCv.isConnected)drawWorld(mapCv)},500);
initGear();paint();ui();requestAnimationFrame(loop);