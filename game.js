const canvas=document.getElementById('gameCanvas'),ctx=canvas.getContext('2d');
function resizeCanvas(){canvas.width=canvas.parentElement.clientWidth;canvas.height=canvas.parentElement.clientHeight}
addEventListener('resize',resizeCanvas);resizeCanvas();

// Equipes (c = cor do nome, b = cor do carro, a = detalhes) e pilotos 2026 [sigla, nome, número, equipe, capacete]
const TEAMS={mer:{n:'Mercedes',c:'#27f4d2',b:'#1b1d22',a:'#27f4d2',p:1},fer:{n:'Ferrari',c:'#e8002d',b:'#e8002d',a:'#fff200',p:.985},mcl:{n:'McLaren',c:'#ff8000',b:'#ff8000',a:'#1c2f5e',p:.98},rbr:{n:'Red Bull',c:'#3671c6',b:'#1e2a5a',a:'#e8002d',p:.975},rb:{n:'Racing Bulls',c:'#6692ff',b:'#2b4ea2',a:'#ffffff',p:.94},alp:{n:'Alpine',c:'#ff87bc',b:'#0a5bd8',a:'#ff87bc',p:.935},wil:{n:'Williams',c:'#64c4ff',b:'#0b2a6b',a:'#64c4ff',p:.935},ast:{n:'Aston Martin',c:'#229971',b:'#0b5e47',a:'#cedc00',p:.93},haa:{n:'Haas',c:'#b6babd',b:'#e6e8ea',a:'#e10600',p:.93},aud:{n:'Audi',c:'#f50537',b:'#c3c7cc',a:'#f50537',p:.925},cad:{n:'Cadillac',c:'#c9c9cf',b:'#15161a',a:'#c9c9cf',p:.915}};
const DRIVERS=[['ANT','Antonelli',12,'mer','#3ad6c9'],['HAM','Hamilton',44,'fer','#ffe600'],['RUS','Russell',63,'mer','#f5f5f5'],['LEC','Leclerc',16,'fer','#e8002d'],['NOR','Norris',1,'mcl','#c6ff00'],['PIA','Piastri',81,'mcl','#ff8c1a'],['VER','Verstappen',3,'rbr','#1b3fa8',{b:'#10163a',a:'#ff1e1e',y:'#ffc400'}],['HAD','Hadjar',6,'rbr','#2f66d9'],['GAS','Gasly',10,'alp','#ff4fa3'],['LAW','Lawson',30,'rb','#e8e8e8'],['LIN','Lindblad',41,'rb','#2a62c9'],['COL','Colapinto',43,'alp','#35a9ff'],['BEA','Bearman',87,'haa','#e10600'],['BOR','Bortoleto',5,'aud','#2fb34a'],['SAI','Sainz',55,'wil','#d6001c'],['ALB','Albon',23,'wil','#f0f0f0'],['OCO','Ocon',31,'haa','#1a4fe0'],['ALO','Alonso',14,'ast','#0aa06a'],['HUL','Hülkenberg',27,'aud','#222222'],['BOT','Bottas',77,'cad','#9fe3ff'],['PER','Pérez',11,'cad','#14a14a'],['STR','Stroll',18,'ast','#ffd400']];

// Câmeras: horizonte, largura da pista e posição/tamanho do carro
const CAMS=[{n:'TV',hor:.4,rw:1,cy:70},{n:'COCKPIT',hor:.45,rw:1.2,cy:0},{n:'HELICÓPTERO',hor:.22,rw:.6,cy:90}];

// Pistas (traçados simplificados): s = céu, g = grama, r = [comprimento, curvatura]; curvatura > 0 = direita
const SEG=200;
const TRACKS=[
{n:'Albert Park',el:[7,3,3,8],pr:[1,6,7,1],c:'Austrália',fl:['#00247d','#ffffff','#cf142b'],laps:10,s:['#1f4e8c','#6aa6e0','#f4c98a'],g:['#2f7d32','#296f2c'],r:[[150,0],[30,4],[40,0],[30,-4],[60,0],[25,5],[25,-5],[80,0],[40,3],[40,-3],[90,0],[30,5],[100,0],[40,4],[60,0],[20,-4],[160,0]]},
{n:'Mônaco',el:[30,4,14,10],pr:[5,5,6,7],c:'Mônaco',fl:['#ce1126','#ffffff'],laps:12,s:['#10294d','#3c78b8','#f2b980'],g:['#59606b','#515862'],r:[[110,0],[25,6],[15,0],[20,-5],[30,0],[40,7],[20,-4],[20,4],[30,0],[25,-6],[25,6],[20,0],[50,-3],[20,6],[20,-6],[60,0],[30,5],[110,0]]},
{n:'Interlagos',el:[32,3,14,7],pr:[2,1,6,2],c:'Brasil',fl:['#009c3b','#ffdf00','#002776'],laps:10,s:['#2a2d6b','#d97a5b','#f7b267'],g:['#2c7a3a','#256d33'],r:[[170,0],[30,-5],[30,5],[60,-2],[80,0],[40,4],[50,-3],[90,0],[25,-6],[30,0],[30,5],[100,0],[40,-3],[60,3],[170,0]]},
{n:'Spa-Francorchamps',el:[40,3,18,8],pr:[0,0,0,6],c:'Bélgica',fl:['#111111','#fdda24','#ef3340'],laps:10,s:['#1d2a3a','#5a6f86','#aab7c4'],g:['#1c5d2b','#17502a'],r:[[180,0],[25,6],[40,0],[50,-3],[70,0],[30,4],[60,-2],[120,0],[45,3],[30,-4],[90,0],[40,-2],[60,3],[40,0],[20,6],[20,-6],[170,0]]},
{n:'Monza',el:[6,3,3,9],pr:[3,1,6,3],c:'Itália',fl:['#009246','#ffffff','#ce2b37'],laps:10,s:['#16203f','#5e86c6','#f0d2a0'],g:['#3a7d32','#33702c'],r:[[200,0],[20,5],[20,-5],[120,0],[40,3],[130,0],[30,-3],[20,-5],[20,5],[110,0],[50,4],[100,0],[30,-5],[30,5],[200,0]]},
{n:'Suzuka',el:[26,4,12,9],pr:[4,6,7,4],c:'Japão',fl:['#bc002d','#ffffff'],laps:10,s:['#1d2b53','#7b6fa8','#f2a07b'],g:['#2a6e3c','#245f34'],r:[[140,0],[25,5],[25,-5],[25,5],[25,-5],[25,5],[40,0],[50,-4],[60,0],[20,6],[25,0],[60,-2],[80,0],[40,5],[60,0],[25,-6],[160,0]]}
];
const SPON=['#e10600','#ffffff','#1e41ff','#ffffff'],CROWD=['#7a2d3a','#2f5d9b','#cfd2da','#d9a13a','#3b3f4d'];
let TR=0,segments=[],TOTAL=1,L=1,mapPts=[];
const wrap=d=>((d%L)+L)%L;
const MW=150,MH=110;
function buildMap(){
  let hd=0,x=0,y=0;const p=segments.map(q=>{hd+=q.curve*.015;x+=Math.cos(hd);y+=Math.sin(hd);return[x,y]});
  p.forEach((q,i)=>{q[0]-=x*(i+1)/TOTAL;q[1]-=y*(i+1)/TOTAL});
  const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]),x0=Math.min(...xs),y0=Math.min(...ys),rx=(Math.max(...xs)-x0)||1,ry=(Math.max(...ys)-y0)||1,k=Math.min((MW-20)/rx,(MH-20)/ry);
  return p.map(q=>[10+(MW-20-rx*k)/2+(q[0]-x0)*k,10+(MH-20-ry*k)/2+(q[1]-y0)*k]);
}
function loadTrack(i){
  TR=i;const t=TRACKS[i];segments=[];
  const K=1.6;t.r.forEach(([n,c])=>{const m=Math.round(n*K);for(let j=0;j<m;j++)segments.push({curve:c/K,st:false,drs:false})});
  TOTAL=segments.length;L=TOTAL*SEG;
  for(let j=0,k;j<TOTAL;j=k){k=j;while(k<TOTAL&&segments[k].curve===0)k++;if(k===j){k=j+1;continue}
    for(let q=j;q<k;q++){segments[q].st=k-j>=60;segments[q].drs=k-j>=100&&q>j+8}}
  segments.forEach((q,i)=>{q.hgt=t.el[0]*Math.sin(2*Math.PI*t.el[1]*i/TOTAL)+t.el[2]*Math.sin(2*Math.PI*t.el[3]*i/TOTAL+1)});
  PITB=Math.min(130,t.r[0][0]-10);for(let q=12;q<PITB;q++)segments[q].pit=true;PB=boxOf(DRIVERS[selected][3]);boxMap={};Object.keys(TEAMS).forEach(k=>{boxMap[boxOf(k)]=TEAMS[k].c});
  mapPts=buildMap();player.totalLaps=Math.round(t.laps*RL[rl].m);
}

// Estado
const COMPOUNDS=[{n:'MACIO',l:'S',c:'#e10600',sp:1,wr:1.9,st:1.08,ac:1.1,d:'Mais rápido e aderente, desgasta rápido'},{n:'MÉDIO',l:'M',c:'#ffd400',sp:.985,wr:1,st:1,ac:1,d:'Equilíbrio entre ritmo e durabilidade'},{n:'DURO',l:'H',c:'#f2f2f2',sp:.965,wr:.55,st:.94,ac:.93,d:'Dura bem mais, mas é mais lento'}];
function boxOf(k){return 36+Math.floor(Object.keys(TEAMS).indexOf(k)*(PITB-44)/11)}
const SETUPS=[{n:'ALTA ADERÊNCIA',d:'Estável nas curvas (Mônaco, Interlagos). Menos velocidade final.',sp:.97,st:1.1,cf:.7},{n:'EQUILIBRADO',d:'Meio-termo para qualquer pista.',sp:1,st:1,cf:1},{n:'ALTA VELOCIDADE',d:'Mais velocidade final (Monza, Spa). Menos aderência.',sp:1.03,st:.92,cf:1.2}];
const vol={eng:.5,sfx:.8};
const RL=[{n:'CURTA',d:'Metade das voltas da pista, ideal para uma partida rápida',m:.5},{n:'NORMAL',d:'O número padrão de voltas de cada pista',m:1},{n:'LONGA',d:'Cerca de 50 voltas, como num GP de verdade',m:5}];
let rl=1,sc=0,scDone=false,scPlan=false,scLap=2,dmg=0,dmgWarn=false,eng2=null,paused=false,slip=0,zPrev=false,prevGear=1,lastOn=0,goT=260,lapIdx=-1,lapStartF=0,bestLap=Infinity,cmpStart=1,engGain=null,fx=[],drops=[],setup=1,weather=0;
let radio=false,usedCmp=new Set([1]),boxMap={},pitReq=false,pitNext=1,msgT=0,PB=70,PITB=120,cmp=1,phase='menu',frame=0,gridT=0,acc=0,last=0,bg=0,steer=0,cameraMode=0,selected=1,rivals=[];
const player={pit:0,pitT:0,x:0,D:0,speed:0,maxSpeed:310,accel:.9,tyre:100,drs:false,pos:1,lap:1,totalLaps:3};

function setupRace(){
  const t=TEAMS[DRIVERS[selected][3]];
  player.maxSpeed=335+(t.p-.92)*170;player.accel=1.5+(t.p-.92)*3;
  player.tyre=100;player.speed=0;player.lap=1;dmg=0;dmgWarn=false;sc=0;player.pit=0;pitReq=false;pitNext=cmp;PB=boxOf(DRIVERS[selected][3]);rivals=[];
  DRIVERS.forEach((d,i)=>{
    const D=-(Math.floor(i/2)+1)*500,gx=i%2?.38:-.38,T=TEAMS[d[3]];
    if(i===selected){player.D=D;player.x=gx;return}
    rivals.push({cmp:(i*5)%3,pitLap:2+(i*5)%3,team:d[3],pit:0,pitT:0,age:0,done:false,di:i,code:d[0],color:T.c,D,v:0,x:gx,lane:((i*37)%10)/10-.5,pace:T.p*(1+((i*37)%7-3)*.002),seed:i});
  });
}
function selectDriver(i){
  selected=i;
  document.querySelectorAll('#driver-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===i));
  setupRace();
}
const MAX_IMG='data:image/webp;base64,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';
document.getElementById('driver-list').innerHTML=DRIVERS.map((d,i)=>{const T=TEAMS[d[3]],V=d[5]||T;return `<div class="driver-card" style="border-left:5px solid ${T.c}" onclick="selectDriver(${i})"><h3><span class="sw" style="background:linear-gradient(90deg,${V.b} 60%,${V.a} 60%)"></span>#${d[2]} ${d[1]}</h3><p>${T.n}</p>${d[5]?'<img src="'+MAX_IMG+'" style="display:block;width:100%;margin-top:6px;border-radius:4px">':''}</div>`}).join('');
function showMsg(t,n){const m=document.getElementById('msg');m.innerText=t;m.style.display='block';msgT=n||150}
function callPit(i){if(phase!=='race')return;pitNext=i;pitReq=true;say('Box, box, box');showMsg('BOX BOX! Próximo pneu: '+COMPOUNDS[i].n)}
function togglePit(){if(phase!=='race')return;pitReq=!pitReq;if(pitReq)say('Box, box, box');showMsg(pitReq?'BOX BOX! Próximo pneu: '+COMPOUNDS[pitNext].n:'Pit stop cancelado')}
// Piloto automático no pit lane: limite de 80 km/h, para no box, troca os pneus e volta à pista
function pitDrive(base,seg){
  const p=player;
  if(p.pit===1){showMsg('PIT LANE - LIMITE 80 KM/H',5);if(base>=PB-5){p.speed*=.93;if(p.speed<2){p.speed=0;p.pit=2;p.pitT=0;p.stopLen=120+Math.floor(Math.random()*45)+(Math.random()<.12?60:0)}}else p.speed=Math.max(80,p.speed*.95)}
  else if(p.pit===2){p.speed=0;p.pitT++;showMsg('TROCANDO PNEUS... '+Math.max(0,(p.stopLen-p.pitT)/60).toFixed(1)+'s',5);
    if(p.pitT===Math.floor(p.stopLen*.6)){cmp=pitNext;p.tyre=100;dmg=0;dmgWarn=false;usedCmp.add(cmp)}
    if(p.pitT>=p.stopLen){pitReq=false;p.pit=3;showMsg('PIT STOP: '+(p.stopLen/60).toFixed(1)+'s',200)}}
  else{p.speed=Math.min(80,p.speed+2);if(!seg.pit)p.pit=0}
  p.x+=((p.pit===3&&base>PITB-30?-.5:-2.13)-p.x)*.06;
  p.D+=p.speed*.75;
  document.querySelectorAll('#tyre-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===cmp));
}
function selectSetup(i){setup=i;document.querySelectorAll('#setup-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===i))}
function selectWeather(i){weather=i;document.querySelectorAll('#weather-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===i))}
function selectTyre(i){cmp=cmpStart=i;player.tyre=100;document.querySelectorAll('#tyre-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===i))}
function selectRaceLen(i){rl=i;player.totalLaps=Math.round(TRACKS[TR].laps*RL[i].m);document.querySelectorAll('#race-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===i))}
function selectTrack(i){loadTrack(i);player.totalLaps=Math.round(TRACKS[i].laps*RL[rl].m);document.querySelectorAll('#track-list .driver-card').forEach((c,j)=>c.classList.toggle('selected',j===i))}
document.getElementById('track-list').innerHTML=TRACKS.map((t,i)=>`<div class="driver-card" onclick="selectTrack(${i})"><h3>🏁 ${t.n}</h3><p>${t.c} · ${t.laps} voltas</p></div>`).join('');
function changeCamera(){cameraMode=(cameraMode+1)%CAMS.length;document.getElementById('cam-btn').innerText='CÂMERA: '+CAMS[cameraMode].n}

// Áudio
let audioCtx=null,engineOsc=null;
function startAudioEngine(){try{const A=window.AudioContext||window.webkitAudioContext;audioCtx=audioCtx||new A();engineOsc=audioCtx.createOscillator();const g=engGain=audioCtx.createGain();engineOsc.type='sawtooth';engineOsc.frequency.value=60;g.gain.value=.04;engineOsc.connect(g);g.connect(audioCtx.destination);engineOsc.start();eng2=audioCtx.createOscillator();eng2.type='square';eng2.frequency.value=120;const g2=audioCtx.createGain();g2.gain.value=.25;eng2.connect(g2);g2.connect(g);eng2.start()}catch(e){}}
function updateAudioPitch(){if(engineOsc&&audioCtx){engineOsc.frequency.setTargetAtTime(50+(player.speed/player.maxSpeed)*320,audioCtx.currentTime,.05);eng2.frequency.setTargetAtTime(2.02*(50+(player.speed/player.maxSpeed)*320),audioCtx.currentTime,.05);engGain.gain.setTargetAtTime(.08*vol.eng*(keys['arrowup']||keys['w']?1:.6),audioCtx.currentTime,.05)}}
function beep(f,d,type,v){if(!audioCtx||vol.sfx<=0)return;const t=audioCtx.currentTime,o=audioCtx.createOscillator(),g=audioCtx.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.setValueAtTime((v||.2)*vol.sfx,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(audioCtx.destination);o.start();o.stop(t+d)}
function pop(){beep(130,.09,'square',.35);beep(70,.12,'sawtooth',.25)}
function say(t,lang){try{if(!window.speechSynthesis||vol.sfx<=0)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang=lang||'pt-BR';u.rate=1.1;u.volume=Math.min(1,vol.sfx);speechSynthesis.speak(u)}catch(e){}}
function radioMsg(t,sp){showMsg('📻 '+t,220);say(sp||t)}
function togglePause(){if(phase!=='grid'&&phase!=='race')return;paused=!paused;document.getElementById('pause-modal').style.display=paused?'flex':'none';if(engGain)engGain.gain.value=paused?0:.08*vol.eng;if(paused&&window.speechSynthesis)speechSynthesis.cancel()}
function restartRace(){paused=false;['pause-modal','finish-modal'].forEach(i=>document.getElementById(i).style.display='none');cmp=cmpStart;setupRace();radio=false;lapIdx=-1;bestLap=Infinity;lastOn=0;fx=[];drops=[];slip=0;zPrev=false;prevGear=1;usedCmp=new Set([cmp]);gridT=0;goT=260+Math.floor(Math.random()*80);phase='grid';document.getElementById('lights').style.display='flex';document.getElementById('msg').style.display='none';if(engineOsc){try{engineOsc.stop();eng2.stop()}catch(e){}}startAudioEngine()}

const keys={};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(e.key.toLowerCase()==='c')changeCamera();if(e.key.length===1&&'123'.includes(e.key))callPit(+e.key-1);if(e.key.toLowerCase()==='p')togglePit();if(e.key==='Escape')togglePause();if(e.key===' '||e.key.startsWith('Arrow'))e.preventDefault()});
addEventListener('keyup',e=>{keys[e.key.toLowerCase()]=false});

function initGame(){
  document.getElementById('start-modal').style.display='none';
  document.getElementById('lights').style.display='flex';
  startAudioEngine();gridT=0;phase='grid';usedCmp=new Set([cmp]);lastOn=0;goT=260+Math.floor(Math.random()*80);lapIdx=-1;bestLap=Infinity;
}
function finishRace(){
  phase='done';if(engineOsc){try{engineOsc.stop();eng2.stop()}catch(e){}}
  let pos=player.pos,extra='';if(usedCmp.size<2){pos=Math.min(22,pos+3);extra=' Penalidade de 20 s (-3 posições): é obrigatório usar dois compostos diferentes.'}
  document.getElementById('finish-text').innerText=`Você terminou em ${pos}º lugar de 22 pilotos.${extra}`;
  say(pos===1?'P1! Vitória incrível!':'P'+pos+'. Bom trabalho!');
  document.getElementById('finish-modal').style.display='flex';
}

function updateHud(){
  const dv=document.getElementById('val-dmg');dv.innerText=Math.floor(dmg)+'%';dv.style.color=dmg>40?'#e10600':dmg>15?'#ffd400':'#00d2be';
  if(dmg>40&&!dmgWarn){dmgWarn=true;radioMsg('Danos no carro! Considere o box (P)','Danos no carro. Box, box, box?')}
  if(phase==='race'){if(player.tyre<40&&!radio){radio=true;radioMsg('Pneus no fim! Chame o box (P)','Pneus no fim. Box, box, box')}if(player.tyre>90)radio=false}
  let p=1;rivals.forEach(r=>{if(r.D>player.D)p++});player.pos=p;
  player.lap=Math.min(player.totalLaps,Math.max(1,Math.floor(player.D/L)+1));
  document.getElementById('val-speed').innerText=Math.floor(player.speed);
  document.getElementById('val-gear').innerText=Math.max(1,Math.min(8,Math.floor(player.speed/40)+1));
  document.getElementById('val-pos').innerText=`${p} / 22`;
  document.getElementById('val-lap').innerText=`${player.lap} / ${player.totalLaps}`;
  const ty=document.getElementById('val-tyre');ty.innerText=Math.floor(player.tyre)+'%';ty.style.color=player.tyre<30?'#e10600':COMPOUNDS[cmp].c;ty.nextElementSibling.innerText='PNEUS '+COMPOUNDS[cmp].l;
  const base=Math.floor(wrap(player.D)/SEG)%TOTAL,d=document.getElementById('drs-indicator');
  d.classList.toggle('active',player.drs);document.getElementById('pit-btn').classList.toggle('on',pitReq||player.pit>0);document.getElementById('pit-btn').innerText=player.pit>0?'NO BOX':pitReq?'BOX CONFIRMADO ✓':'BOX (P)';d.classList.toggle('ready',!player.drs&&segments[base].drs&&phase==='race');
}

function step(){
  if(phase==='menu'||phase==='done'||paused)return;
  frame++;if(msgT>0&&--msgT===0)document.getElementById('msg').style.display='none';
  if(phase==='grid'){
    gridT++;
    const on=Math.max(0,Math.min(5,Math.floor((gridT-30)/40)+1)),li=document.querySelectorAll('#lights i');
    li.forEach((el,i)=>el.classList.toggle('on',i<on));if(on>lastOn){beep(520,.2,'sine',.3);lastOn=on}
    if(gridT>=goT){phase='race';scPlan=Math.random()<.6;scLap=2+Math.floor(Math.random()*2);scDone=false;sc=0;lapIdx=-1;beep(880,.6,'square',.25);say('Lights out and away we go!','en-GB');showMsg('LIGHTS OUT AND AWAY WE GO! Regra: use 2 compostos.',300);li.forEach(el=>el.classList.remove('on'));setTimeout(()=>{document.getElementById('lights').style.display='none'},1200)}
    updateHud();return;
  }
  const base=Math.floor(wrap(player.D)/SEG)%TOTAL,seg=segments[base],sp=player.speed/340;
  player.drs=!!(keys[' ']||keys['space'])&&segments[base].drs&&sc===0;
  let sl=0;if(Math.abs(seg.curve)<.5&&player.pit===0)rivals.forEach(r=>{const rel=wrap(r.D-player.D);if(rel>180&&rel<1100&&Math.abs(r.x-player.x)<.3)sl=Math.max(sl,1-(rel-180)/920)});slip+=(sl-slip)*.08;
  const zin=seg.drs&&player.pit===0;if(zin&&!zPrev)radioMsg('DRS disponível');zPrev=zin;
  const CP=COMPOUNDS[cmp],top=Math.min(sc>0?150:999,player.maxSpeed*CP.sp*SETUPS[setup].sp*(weather?.95:1)*(.85+.15*player.tyre/100)*(1-dmg*.003)+(player.drs?15:0)+slip*14);
  if(pitReq&&player.pit===0&&seg.pit&&base<PB-12)player.pit=1;
  if(player.pit>0)pitDrive(base,seg);else{
  if(keys['arrowup']||keys['w'])player.speed+=player.accel*CP.ac;
  else if(keys['arrowdown']||keys['s'])player.speed-=player.accel*2.5;
  else player.speed*=.99;
  player.speed=Math.max(0,Math.min(top,player.speed));
  let st=0;if(keys['arrowleft']||keys['a'])st--;if(keys['arrowright']||keys['d'])st++;
  steer+=(st-steer)*.2;
  if(player.speed>5)player.x+=steer*.034*CP.st*SETUPS[setup].st*(weather?.88:1)*(1-dmg*.002)*(.65+.35*player.tyre/100)*Math.max(.25,sp);
  player.x-=seg.curve*.0018*sp*sp*SETUPS[setup].cf*(weather?1.25:1); // força centrífuga
  if(player.speed>100)player.tyre=Math.max(10,player.tyre-(.007+Math.abs(steer)*sp*.006)*CP.wr);
  if(Math.abs(player.x)>1.0)player.speed*=.985;
  if(Math.abs(player.x)>1.55){player.x=Math.sign(player.x)*1.55;player.speed*=.9;dmg=Math.min(100,dmg+.5)}
  player.D+=player.speed*.75}
  bg+=seg.curve*sp*4;
  const li2=Math.floor(player.D/L);if(li2>lapIdx){if(li2>=1){const lt=(frame-lapStartF)/60;if(lt<bestLap){bestLap=lt;radioMsg('Melhor volta! '+lt.toFixed(1)+'s','Melhor volta')}}lapStartF=frame;lapIdx=li2}
  const gr=Math.max(1,Math.min(8,Math.floor(player.speed/40)+1));if(gr<prevGear&&player.speed>60){fx.push({k:'f',t:14});pop()}prevGear=gr;
  const ak=Math.abs(player.x);
  if(sc>0){if(--sc===0)radioMsg('Green flag! Corrida liberada','Green, green, green')}else if(scPlan&&!scDone&&player.lap===scLap&&wrap(player.D)>L*.3){sc=1100;scDone=true;radioMsg('SAFETY CAR! Limite de 150 km/h','Safety car, safety car')}
  if(((ak>.93&&ak<1.12&&Math.abs(seg.curve)>.5)||ak>1.5)&&player.speed>120){for(let i=0;i<3;i++)fx.push({k:'s',x:Math.sign(player.x)*(70+Math.random()*30)*CAMS[cameraMode].rw,y:0,vx:Math.sign(player.x)*(1+Math.random()*3),vy:-(2+Math.random()*4),t:18+Math.random()*10});if(frame%6===0)beep(900,.03,'sawtooth',.04)}
  fx.forEach(q=>{q.t--;if(q.k==='s'){q.x+=q.vx;q.y+=q.vy;q.vy+=.5}});fx=fx.filter(q=>q.t>0);
  if(weather){if(drops.length<70&&Math.random()<.5)drops.push({x:Math.random(),y:Math.random()*.7,r:2+Math.random()*5,t:200+Math.random()*200,v:0});drops.forEach(d=>{d.t--;d.v+=.00002+player.speed*.0000008;d.y+=d.v*(d.r/4)});drops=drops.filter(d=>d.t>0&&d.y<1.05)}
  rivals.forEach(r=>{
    const rb=Math.floor(wrap(r.D)/SEG)%TOTAL,rs=segments[rb],bx=boxOf(r.team);
    if(r.pit===0&&!r.done&&Math.floor(r.D/L)+1===r.pitLap&&rs.pit&&rb<bx-10)r.pit=1;
    if(r.pit>0){
      if(r.pit===1){if(rb>=bx-5){r.v*=.93;if(r.v<2){r.v=0;r.pit=2;r.pitT=0;r.stopLen=120+rnd(r.seed+frame)*45}}else r.v=Math.max(80,r.v*.95)}
      else if(r.pit===2){r.v=0;r.pitT++;if(r.pitT===Math.floor(r.stopLen*.6)){r.cmp=(r.cmp+1+(r.seed&1))%3;r.age=0}if(r.pitT>=r.stopLen){r.pit=3;r.done=true}}
      else{r.v=Math.min(80,r.v+2);if(!rs.pit)r.pit=0}
      r.x+=((r.pit===3&&rb>PITB-30?-.5:-2.13)-r.x)*.06;r.D+=r.v*.75;return;
    }
    const c=Math.abs(segments[Math.floor(wrap(r.D)/SEG)%TOTAL].curve);
    r.age++;const tgt=340*r.pace*COMPOUNDS[r.cmp].sp*(weather?.96:1)*(1-r.age*COMPOUNDS[r.cmp].wr*4.5e-6)*(1-Math.min(.28,c*.035))*(1+.012*Math.sin(frame*.01+r.seed));
    r.v+=((sc>0?Math.min(tgt,150):tgt)-r.v)*(sc>0?.05:.012);r.D+=r.v*.75;r.x+=(r.lane-r.x)*.004;
    let rel=wrap(r.D-player.D);if(rel>L/2)rel-=L;
    if(Math.abs(rel)<220&&Math.abs(r.x-player.x)<.18&&rel>0){player.speed=Math.min(player.speed,r.v*.98);dmg=Math.min(100,dmg+.6);player.x+=(player.x>=r.x?1:-1)*.012}
  });
  updateAudioPitch();updateHud();
  if(player.D>=player.totalLaps*L)finishRace();
}

// ---------- Renderização ----------
function quad(a,b,c,d,e,f,g,h,col){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(a,b);ctx.lineTo(c,d);ctx.lineTo(e,f);ctx.lineTo(g,h);ctx.fill()}
function strip(a,b,u1,u2,col){quad(a.cx+u1*a.w/2,a.y,a.cx+u2*a.w/2,a.y,b.cx+u2*b.w/2,b.y,b.cx+u1*b.w/2,b.y,col)}
function hills(w,hor,h0,amp,col,par){ctx.fillStyle=col;ctx.beginPath();ctx.moveTo(0,hor);for(let x=0;x<=w+20;x+=20){const xx=x+bg*par;ctx.lineTo(x,hor-h0-amp*(Math.sin(xx*.004)+.6*Math.sin(xx*.011+2)))}ctx.lineTo(w,hor);ctx.fill()}

// Paisagem de cada país (ordem das pistas): Melbourne, Mônaco, São Paulo, Ardenas, Alpes, Monte Fuji
const rnd=n=>{const v=Math.sin(n*127.1+311.7)*43758.5;return v-Math.floor(v)};
function scenery(id,w,hor){
  const T=(P,par,fn)=>{const q=bg*par,m=((q%P)+P)%P,o=Math.floor(q/P);for(let k=0;k*P-m<w+P;k++)fn(k*P-m,k+o)};
  const rect=(x,y,ww,hh,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,ww,hh)};
  const tri=(x,y,ww,hh,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+ww/2,y-hh);ctx.lineTo(x+ww,y);ctx.fill()};
  const circ=(x,y,r,c)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill()};
  const win=(x,top,ww,q)=>{for(let yy=top+4;yy<hor-4;yy+=8)for(let xx=x+3;xx<x+ww-3;xx+=7)if(rnd(q*31+yy*.7+xx)>.5)rect(xx,yy,3,4,'#f2d27a')};
  T(240,.06,(x,q)=>{const y=hor*(.25+rnd(q)*.4);ctx.fillStyle=weather?'rgba(60,70,90,.5)':'rgba(255,255,255,.13)';for(let k=0;k<4;k++){ctx.beginPath();ctx.ellipse(x+k*28,y+(k%2)*6,40,13,0,0,7);ctx.fill()}});
  if(id===0){ // Melbourne: arranha-céus e eucaliptos
    rect(0,hor-7,w,7,'#4a8fb5');
    T(34,.5,(x,q)=>{const hh=25+rnd(q)*70;rect(x,hor-hh,30,hh,'#34415f');win(x,hor-hh,30,q);if(rnd(q+9)>.6)rect(x+12,hor-hh-14,4,14,'#34415f')});
    T(90,.9,(x,q)=>{rect(x+8,hor-16,4,16,'#2b1d14');circ(x+10,hor-24,13,'#2e6b3a')});
  }else if(id===1){ // Mônaco: mar, prédios na encosta e iates
    rect(0,hor-6,w,6,'#2d78b5');
    T(46,.4,(x,q)=>{const hh=30+rnd(q)*55;rect(x,hor-hh,42,hh,['#e8c9a0','#f0dcc0','#d9a679','#efe2cf'][Math.floor(rnd(q+3)*4)]);rect(x-2,hor-hh-5,46,5,'#b5462f');win(x,hor-hh,42,q)});
    T(150,.9,(x,q)=>{rect(x,hor-6,46,6,'#f4f4f4');rect(x+22,hor-26,2,20,'#ddd');tri(x+24,hor-8,16,20,'#fff')});
  }else if(id===2){ // São Paulo: skyline e palmeiras
    T(30,.5,(x,q)=>{const hh=40+rnd(q)*90;rect(x,hor-hh,26,hh,'#2e3350');win(x,hor-hh,26,q)});
    T(120,.9,(x,q)=>{rect(x+9,hor-46,3,46,'#4a3322');ctx.strokeStyle='#1f7a3a';ctx.lineWidth=3;[-2.8,-2.2,-1.57,-.9,-.3].forEach(a=>{ctx.beginPath();ctx.moveTo(x+10,hor-46);ctx.lineTo(x+10+Math.cos(a)*24,hor-38+Math.sin(a)*14);ctx.stroke()})});
  }else if(id===3){ // Ardenas: floresta de pinheiros com neblina
    T(26,.4,(x,q)=>tri(x,hor,28,40+rnd(q)*30,'#173d27'));
    T(20,.8,(x,q)=>tri(x,hor,20,26+rnd(q+5)*22,'#0f2e1c'));
    rect(0,hor-14,w,14,'rgba(200,210,220,.18)');
  }else if(id===4){ // Alpes italianos com picos nevados
    T(w*.9,.15,(x,q)=>{const hh=90+rnd(q)*70,cx=x+w*.4;tri(x,hor,w*.8,hh,'#5d6f94');ctx.fillStyle='#f2f5fb';ctx.beginPath();ctx.moveTo(cx,hor-hh);ctx.lineTo(cx+w*.12,hor-hh*.7);ctx.lineTo(cx-w*.12,hor-hh*.7);ctx.fill()});
    T(40,.8,(x)=>{rect(x+9,hor-8,3,8,'#3a2a1c');circ(x+10,hor-16,10,'#2f6b2f')});
  }else{ // Japão: Monte Fuji, pagodes e cerejeiras
    T(w*1.7,.12,x=>{const cx=x+w*.7;ctx.fillStyle='#4b5d8a';ctx.beginPath();ctx.moveTo(cx-w*.32,hor);ctx.lineTo(cx-w*.05,hor-120);ctx.lineTo(cx+w*.05,hor-120);ctx.lineTo(cx+w*.32,hor);ctx.fill();
      ctx.fillStyle='#f4f6fb';ctx.beginPath();ctx.moveTo(cx-w*.05,hor-120);ctx.lineTo(cx+w*.05,hor-120);ctx.lineTo(cx+w*.085,hor-85);ctx.lineTo(cx+w*.04,hor-95);ctx.lineTo(cx,hor-82);ctx.lineTo(cx-w*.04,hor-95);ctx.lineTo(cx-w*.085,hor-85);ctx.fill()});
    T(w*1.3,.6,x=>{rect(x,hor-12,20,12,'#2a2235');rect(x-4,hor-15,28,3,'#2a2235');rect(x+3,hor-28,14,13,'#2a2235');rect(x-1,hor-31,22,3,'#2a2235');rect(x+8,hor-40,4,9,'#2a2235')});
    T(70,.9,x=>{rect(x+8,hor-18,4,18,'#3b2a22');circ(x+10,hor-26,13,'#f3a6c0');circ(x+4,hor-22,9,'#f7bcd0');circ(x+17,hor-22,9,'#f7bcd0')});
    T(w*1.6,.35,x=>{const cx=x+w*.3,cy=hor-70,r=45;ctx.strokeStyle='#d8dbe6';ctx.lineWidth=2;ctx.beginPath();ctx.arc(cx,cy,r,0,7);ctx.stroke();for(let k=0;k<8;k++){const a=k*Math.PI/4+bg*.002;ctx.beginPath();ctx.moveTo(cx,cy);ctx.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);ctx.stroke();circ(cx+Math.cos(a)*r,cy+Math.sin(a)*r,3.5,k%2?'#e8505b':'#ffd400')}ctx.beginPath();ctx.moveTo(cx-18,hor);ctx.lineTo(cx,cy);ctx.lineTo(cx+18,hor);ctx.stroke()});
  }
  // Monumento famoso de cada país
  const LM=[
    x=>{rect(x,hor-150,12,150,'#2b3652');rect(x-2,hor-170,16,22,'#d4a93a');rect(x+5,hor-186,2,16,'#d4a93a')},
    x=>{ctx.fillStyle='#b8a58a';ctx.beginPath();ctx.moveTo(x,hor);ctx.lineTo(x+20,hor-60);ctx.lineTo(x+90,hor-70);ctx.lineTo(x+120,hor);ctx.fill();rect(x+30,hor-95,50,35,'#efe2cf');rect(x+28,hor-100,54,6,'#b5462f');rect(x+52,hor-125,8,30,'#efe2cf');tri(x+48,hor-125,16,14,'#b5462f')},
    x=>{ctx.strokeStyle='#8b97b3';ctx.lineWidth=3;[[-22,-160,22,-40],[22,-160,-22,-40]].forEach(l=>{ctx.beginPath();ctx.moveTo(x+l[0],hor+l[1]);ctx.lineTo(x+l[2],hor+l[3]);ctx.stroke()});ctx.lineWidth=1;for(let i=1;i<=6;i++){ctx.beginPath();ctx.moveTo(x,hor-100);ctx.lineTo(x-i*28,hor-30);ctx.moveTo(x,hor-100);ctx.lineTo(x+i*28,hor-30);ctx.stroke()}rect(x-190,hor-32,380,5,'#8b97b3')},
    x=>{const P=[[0,-140],[-36,-100],[36,-100],[0,-70],[-36,-40],[36,-40],[0,-5]];ctx.strokeStyle='#9aa5b8';ctx.lineWidth=3;P.forEach(q=>{ctx.beginPath();ctx.moveTo(x,hor-70);ctx.lineTo(x+q[0],hor+q[1]);ctx.stroke()});P.forEach(q=>circ(x+q[0],hor+q[1],12,'#c6ccd6'))},
    x=>{ctx.save();ctx.translate(x,hor);ctx.rotate(.07);rect(-9,-100,18,100,'#ece6d6');for(let i=0;i<7;i++)rect(-10,-i*14-8,20,2,'#b8b09a');rect(-7,-112,14,12,'#d9d2bf');ctx.restore()},
    x=>{rect(x,hor-70,8,70,'#c1272d');rect(x+52,hor-70,8,70,'#c1272d');rect(x-10,hor-80,80,8,'#c1272d');rect(x-4,hor-64,68,5,'#c1272d')}
  ];
  T(w*1.4,.3,x=>LM[id](x+w*.5));
  // Bandeira do país
  const fl=TRACKS[id].fl;
  const flag=x=>{rect(x,hor-36,2,36,'#ddd');const X=x+2,Y=hor-36,W=30,H=20;
    if(id===0){rect(X,Y,W,H,'#00247d');rect(X,Y+4,12,2,'#cf142b');rect(X+5,Y,2,10,'#cf142b');circ(X+22,Y+13,2,'#fff');circ(X+22,Y+5,1.5,'#fff')}
    else if(id===1){rect(X,Y,W,H/2,'#ce1126');rect(X,Y+H/2,W,H/2,'#fff')}
    else if(id===2){rect(X,Y,W,H,'#009c3b');ctx.fillStyle='#ffdf00';ctx.beginPath();ctx.moveTo(X+15,Y+2);ctx.lineTo(X+27,Y+10);ctx.lineTo(X+15,Y+18);ctx.lineTo(X+3,Y+10);ctx.fill();circ(X+15,Y+10,4,'#002776')}
    else if(id===5){rect(X,Y,W,H,'#fff');circ(X+15,Y+10,5.5,'#bc002d')}
    else fl.forEach((c,i)=>rect(X+i*W/3,Y,W/3,H,c))};
  T(330,.95,x=>flag(x));
}

// Objetos de beira de pista: 0 pinheiro, 1 árvore, 2 palmeira, 3 cipreste, 4 cerejeira, 5 prédio, 6 outdoor, 7 refletor
function drawProp(x,y,aw,t,i){
  const u=aw*.05;if(u<1.2)return;
  const R=(a,b,c,d,k)=>{ctx.fillStyle=k;ctx.fillRect(a,b,c,d)},C=(a,b,r,k)=>{ctx.fillStyle=k;ctx.beginPath();ctx.arc(a,b,r,0,7);ctx.fill()};
  if(t===0){R(x-u*.15,y-u,u*.3,u,'#3b2a1c');for(let k=0;k<3;k++){ctx.fillStyle=k%2?'#245a35':'#1c4a2c';ctx.beginPath();ctx.moveTo(x-u*(1.2-k*.3),y-u*(.7+k*.9));ctx.lineTo(x,y-u*(2.3+k*.9));ctx.lineTo(x+u*(1.2-k*.3),y-u*(.7+k*.9));ctx.fill()}}
  else if(t===1){R(x-u*.18,y-u*1.6,u*.36,u*1.6,'#4a3322');C(x,y-u*2.6,u*1.5,'#2e6b3a');C(x-u*.5,y-u*2.9,u*.8,'#3d8a4a')}
  else if(t===2){R(x-u*.12,y-u*3.4,u*.24,u*3.4,'#6b4f35');ctx.strokeStyle='#2a8a3e';ctx.lineWidth=Math.max(1,u*.25);[-2.8,-2.2,-1.57,-.9,-.3].forEach(a=>{ctx.beginPath();ctx.moveTo(x,y-u*3.4);ctx.lineTo(x+Math.cos(a)*u*1.6,y-u*3.2+Math.sin(a)*u*.9);ctx.stroke()})}
  else if(t===3){R(x-u*.1,y-u*.5,u*.2,u*.5,'#3a2a1c');ctx.fillStyle='#1f4d2a';ctx.beginPath();ctx.ellipse(x,y-u*2.4,u*.6,u*2.2,0,0,7);ctx.fill()}
  else if(t===4){R(x-u*.15,y-u*1.4,u*.3,u*1.4,'#3b2a22');C(x,y-u*2.2,u*1.3,'#f3a6c0');C(x-u*.8,y-u*1.9,u*.8,'#f7bcd0');C(x+u*.8,y-u*1.9,u*.8,'#f7bcd0')}
  else if(t===5){const hh=u*(3+(i%3)),ww=u*2.4;R(x-ww/2,y-hh,ww,hh,['#e8c9a0','#efe2cf','#d9a679'][i%3]);R(x-ww/2-u*.1,y-hh-u*.25,ww+u*.2,u*.25,'#b5462f');for(let yy=y-hh+u*.4;yy<y-u*.5;yy+=u*.7)for(let xx=x-ww/2+u*.3;xx<x+ww/2-u*.3;xx+=u*.6)R(xx,yy,u*.3,u*.4,'#4a5a70')}
  else if(t===6){R(x-u*1.4,y-u*1.6,u*.2,u*1.6,'#666');R(x+u*1.2,y-u*1.6,u*.2,u*1.6,'#666');R(x-u*1.6,y-u*3,u*3.4,u*1.5,['#e10600','#0b3d91','#00a859','#f2b705','#6b2fa0'][i%5]);R(x-u*1.3,y-u*2.6,u*2.8,u*.35,'#fff');R(x-u*1.3,y-u*2,u*1.8,u*.25,'rgba(255,255,255,.8)')}
  else{R(x-u*.12,y-u*6,u*.24,u*6,'#555');R(x-u*.9,y-u*6.5,u*1.8,u*.5,'#222');for(let k=0;k<4;k++)C(x-u*.6+k*u*.4,y-u*6.25,u*.14,'#fff6c8')}
}

function render(){
  const w=canvas.width,h=canvas.height,cam=CAMS[cameraMode],hor=h*cam.hor,th=TRACKS[TR];
  ctx.clearRect(0,0,w,h);
  const g=ctx.createLinearGradient(0,0,0,hor);g.addColorStop(0,th.s[0]);g.addColorStop(.65,th.s[1]);g.addColorStop(1,th.s[2]);
  ctx.fillStyle=g;ctx.fillRect(0,0,w,hor);
  const sg=ctx.createRadialGradient(w*.7,hor,5,w*.7,hor,h*.55);sg.addColorStop(0,weather?'rgba(200,210,230,.25)':'rgba(255,225,170,.55)');sg.addColorStop(1,'rgba(255,225,170,0)');ctx.fillStyle=sg;ctx.fillRect(0,0,w,hor);
  hills(w,hor,30,22,'#2a2f4a',.3);hills(w,hor,10,14,'#171b2e',.6);scenery(TR,w,hor);if(weather){ctx.fillStyle='rgba(25,32,48,.45)';ctx.fillRect(0,0,w,hor)}
  ctx.fillStyle=th.g[0];ctx.fillRect(0,hor,w,h-hor);

  const zz=wrap(player.D),base=Math.floor(zz/SEG)%TOTAL,frac=(zz%SEG)/SEG;
  const baseW=w*1.2,rw=baseW*cam.rw,N=110,P=[];
  const H0=segments[base].hgt*(1-frac)+segments[(base+1)%TOTAL].hgt*frac,ky=h*.006;
  let xo=0,dxx=-segments[base].curve*frac/2000;
  for(let n=0;n<=N;n++){const s=1/(1+(n-frac)*.1);P.push({y:hor+(h-hor)*s-(segments[(base+n)%TOTAL].hgt-H0)*ky*s,w:rw*s,cx:w/2+(xo-player.x*.5)*rw*s});xo+=dxx;dxx+=segments[(base+n)%TOTAL].curve/2000}

  const buckets={};
  rivals.forEach(r=>{const rel=wrap(r.D-player.D);if(rel>150&&rel<(N-1)*SEG){const n=Math.floor(frac+rel/SEG);(buckets[n]=buckets[n]||[]).push(r)}});

  for(let n=N-1;n>=0;n--){
    const a=P[n],b=P[n+1],idx=(base+n)%TOTAL,seg=segments[idx],alt=Math.floor(idx/3)%2,cv=Math.abs(seg.curve)>.5;
    if(b.y>=a.y-.5)continue;
    ctx.fillStyle=alt?th.g[0]:th.g[1];ctx.fillRect(0,b.y,w,a.y-b.y+1);
    const ro=alt?'#4a4f5d':'#434856';strip(a,b,-1.6,-1.08,ro);strip(a,b,1.08,1.6,ro);   // escape de asfalto
    strip(a,b,-1,1,alt?'#323643':'#2d313d');if(rnd(idx>>3)>.65)strip(a,b,-1,1,'rgba(255,255,255,.04)');                                              // asfalto
    strip(a,b,-.45,.45,'rgba(0,0,0,.14)');                                                // linha de borracha
    if(cv){const kc=Math.floor(idx/2)%2?'#e10600':'#ffffff';strip(a,b,-1.08,-1,kc);strip(a,b,1,1.08,kc)} // zebras
    const lc=seg.drs?'#00d2be':'#ffffff';strip(a,b,-.97,-.93,lc);strip(a,b,.93,.97,lc); // linhas laterais
    if(idx<2)for(let k=0;k<10;k++)strip(a,b,-1+.2*k,-1+.2*(k+1),(k+idx)%2?'#fff':'#111');  // linha de chegada
    [-1,1].forEach(sd=>{
      const xa=a.cx+sd*1.62*a.w/2,xb=b.cx+sd*1.62*b.w/2,ha=a.w*.04,hb=b.w*.04;
      if(!(seg.pit&&sd<0))quad(xa,a.y,xa,a.y-ha,xb,b.y-hb,xb,b.y,th.fl[Math.floor(idx/5)%th.fl.length]);                  // mureta com patrocinadores
      if(seg.pit&&sd<0){strip(a,b,-2.6,-1.66,'#3b3f4c');strip(a,b,-1.72,-1.66,'#fff');const bc=boxMap[idx]||boxMap[idx-1];if(bc){ctx.globalAlpha=.6;strip(a,b,-2.5,-1.8,bc);ctx.globalAlpha=1}
        if(idx===14){const sx=a.cx-1.75*a.w/2,sy=a.y-a.w*.1,sr=a.w*.045;ctx.fillStyle='#ddd';ctx.fillRect(sx-1,sy,2,a.w*.1);ctx.fillStyle='#e10600';ctx.beginPath();ctx.arc(sx,sy,sr,0,7);ctx.fill();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(sx,sy,sr*.75,0,7);ctx.fill();ctx.fillStyle='#000';ctx.font='bold '+Math.round(sr)+'px sans-serif';ctx.textAlign='center';ctx.fillText('80',sx,sy+sr*.35);ctx.textAlign='left'}const x2=a.cx-2.7*a.w/2,x3=b.cx-2.7*b.w/2;quad(x2,a.y,x2,a.y-a.w*.1,x3,b.y-b.w*.1,x3,b.y,idx%6<4?'#d5d9e2':'#20242e')}
      if(seg.st&&!(seg.pit&&sd<0)){const sa=a.w*.22,sb=b.w*.22;quad(xa,a.y-ha,xa,a.y-ha-sa,xb,b.y-hb-sb,xb,b.y-hb,CROWD[(idx*7)%5])} // arquibancada
    });
    if(rnd(idx*3.1)>.5){const sd=rnd(idx+3)>.5?1:-1;if(!(seg.pit&&sd<0))drawProp(a.cx+sd*(2.3+rnd(idx+5)*1.6)*a.w/2,a.y,a.w,th.pr[Math.floor(rnd(idx+7)*th.pr.length)],idx)}
    if(idx===3){const xl=a.cx-1.62*a.w/2,xr=a.cx+1.62*a.w/2,t=a.w*.3;ctx.fillStyle='#1a1d26';ctx.fillRect(xl-a.w*.02,a.y-t,xr-xl+a.w*.04,a.w*.06);ctx.fillRect(xl-a.w*.02,a.y-t,a.w*.03,t);ctx.fillRect(xr-a.w*.01,a.y-t,a.w*.03,t);ctx.fillStyle='#e10600';ctx.fillRect(xl,a.y-t+a.w*.06,xr-xl,a.w*.012)}
    (buckets[n]||[]).forEach(r=>drawCar(a.cx+r.x*a.w/2,a.y,2*a.w/baseW,r.di,r.code,0,COMPOUNDS[r.cmp].c,r.pit===2&&r.pitT>25&&r.pitT<r.stopLen*.6+18));
  }

  for(let i=0;i<10;i++){ctx.globalAlpha=.35*(1-i/10);ctx.fillStyle=th.s[2];ctx.fillRect(0,hor-8+i*((h-hor)*.03),w,(h-hor)*.03+1)}ctx.globalAlpha=1;
  if(weather){ctx.fillStyle='rgba(20,28,40,.2)';ctx.fillRect(0,hor,w,h-hor)}
  if(slip>.08){ctx.strokeStyle='rgba(255,255,255,'+(.3*slip).toFixed(2)+')';ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<18;i++){const t=((frame*.035+i*.137)%1),sd=i%2?1:-1,x=w/2+sd*(70+(i*53)%240)*(.3+t*1.3),y=hor+(h-hor)*(.12+t*.8);ctx.moveTo(x,y);ctx.lineTo(x+sd*t*14,y+20+t*70)}ctx.stroke()}
  if(cameraMode===1)drawCockpit(w,h,DRIVERS[selected][5]||TEAMS[DRIVERS[selected][3]],COMPOUNDS[cmp].c);
  else drawCar(w/2,h-cam.cy,2*cam.rw,selected,'',steer*.05,COMPOUNDS[cmp].c,player.pit===2&&player.pitT>25&&player.pitT<Math.floor(player.stopLen*.6)+18);
  if(player.pit===2&&cameraMode!==1){const cx=w/2,cy=h-cam.cy,wk=Math.max(0,25-player.pitT)*4,tc2=TEAMS[DRIVERS[selected][3]].c;
    [[-1,-18],[1,-18],[-1,-50],[1,-50]].forEach(([k,yy])=>{const X=cx+k*(80*cam.rw+wk),Y=cy+yy*cam.rw*2;ctx.fillStyle=tc2;ctx.fillRect(X-6,Y-16,12,22);ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(X,Y-21,6,0,7);ctx.fill()});
    ctx.fillStyle=tc2;ctx.fillRect(cx-6,cy+4,12,20)};
  if(sc>0){ctx.fillStyle=(frame>>4)%2?'#ffd400':'#333';ctx.fillRect(w/2-95,12,190,26);ctx.fillStyle=(frame>>4)%2?'#000':'#ffd400';ctx.font='bold 15px sans-serif';ctx.textAlign='center';ctx.fillText('SAFETY CAR',w/2,31);ctx.textAlign='left'}
  if(w>760){const rows=rivals.map(r=>({c:r.code,D:r.D,col:r.color,pit:r.pit>0})).concat([{c:DRIVERS[selected][0],D:player.D,col:TEAMS[DRIVERS[selected][3]].c,me:1,pit:player.pit>0}]).sort((a,b)=>b.D-a.D);
    const mi=rows.findIndex(r=>r.me),list=rows.slice(0,10);if(mi>=10)list[9]=rows[mi];
    const X=15,Y=62,RH=19,ld=rows[0].D;ctx.font='bold 11px sans-serif';
    list.forEach((r,i)=>{const pos=r.me&&mi>=10?mi+1:i+1,y=Y+i*RH;ctx.fillStyle=r.me?'rgba(225,6,0,.85)':'rgba(15,20,30,.85)';ctx.fillRect(X,y,128,RH-2);ctx.fillStyle=r.col;ctx.fillRect(X+22,y,3,RH-2);ctx.fillStyle='#fff';ctx.fillText(pos,X+6,y+13);ctx.fillText(r.c,X+30,y+13);ctx.fillStyle=r.pit?'#ffd400':'#aab';ctx.textAlign='right';ctx.fillText(r.pit?'PIT':(pos===1?'LÍDER':'+'+((ld-r.D)/13500).toFixed(1)),X+124,y+13);ctx.textAlign='left'})}
  const X0=w/2,Y0=h-cam.cy;
  fx.forEach(p=>{if(p.k==='s'){ctx.strokeStyle='rgba(255,210,70,'+Math.min(1,p.t/10)+')';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(X0+p.x,Y0+p.y);ctx.lineTo(X0+p.x-p.vx*2,Y0+p.y-p.vy*2);ctx.stroke()}else if(cameraMode!==1){const q=p.t/14,ey=Y0-64*cam.rw,r=(1-q)*16*cam.rw+4;ctx.fillStyle='rgba(255,120,0,'+(q*.8).toFixed(2)+')';ctx.beginPath();ctx.arc(X0,ey,r,0,7);ctx.fill();ctx.fillStyle='rgba(255,235,120,'+q.toFixed(2)+')';ctx.beginPath();ctx.arc(X0,ey,r*.5,0,7);ctx.fill()}});
  if(weather){ctx.strokeStyle='rgba(190,210,235,.35)';ctx.lineWidth=1;ctx.beginPath();for(let i=0;i<90;i++){const x=(i*173+frame*9)%(w+80)-40,y=(i*97+frame*28)%h;ctx.moveTo(x,y);ctx.lineTo(x-6,y+22)}ctx.stroke();
    drops.forEach(d=>{const X=d.x*w,Y=d.y*h;ctx.fillStyle='rgba(180,205,235,.22)';ctx.beginPath();ctx.ellipse(X,Y,d.r,d.r*1.3,0,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.arc(X-d.r*.3,Y-d.r*.4,d.r*.28,0,7);ctx.fill();ctx.strokeStyle='rgba(180,205,235,.15)';ctx.beginPath();ctx.moveTo(X,Y);ctx.lineTo(X,Y-d.v*h*10);ctx.stroke()})}
  drawMap(w);
}

function drawCar(x,y,s,di,tag,rot,tc,nw){
  const d=DRIVERS[di],T=TEAMS[d[3]],V=d[5]||T,b=V.b,a=V.a;
  ctx.save();ctx.translate(x,y);ctx.scale(s,s);if(rot)ctx.rotate(rot);
  ctx.fillStyle='rgba(0,0,0,.35)';ctx.beginPath();ctx.ellipse(0,0,55,9,0,0,7);ctx.fill();
  drawRB(d,V,tc,nw);
  ctx.restore();
  if(tag&&s>.45){const fs=Math.round(11*s);ctx.font=`bold ${fs}px sans-serif`;const tw=ctx.measureText(tag).width+8;ctx.fillStyle=T.c;ctx.fillRect(x-tw/2,y-100*s-fs,tw,fs+4);ctx.fillStyle='#000';ctx.textAlign='center';ctx.fillText(tag,x,y-100*s-2);ctx.textAlign='left'}
}

// Carro de F1 visto por trás, com a estrutura do carro da foto (pneus, suspensão, difusor, laterais, airbox, halo e asa traseira)
const sh=(hx,a)=>{const n=parseInt(hx.slice(1),16),f=v=>Math.max(0,Math.min(255,v+a));return`rgb(${f(n>>16&255)},${f(n>>8&255)},${f(n&255)})`};
function drawRB(d,V,tc,nw){
  const T=TEAMS[d[3]],b=V.b,a=V.a,y=V.y||V.a,lm=h=>{const n=parseInt(h.slice(1),16);return((n>>16)&255)*.3+((n>>8)&255)*.59+(n&255)*.11};
  const gr=(x0,x1,c0,c1,c2)=>{const g=ctx.createLinearGradient(x0,0,x1,0);g.addColorStop(0,c0);g.addColorStop(.5,c1);g.addColorStop(1,c2);return g};
  const rr=(x,yy,ww,hh,r)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,yy,ww,hh,r);else ctx.rect(x,yy,ww,hh)};
  const C=(x,yy,r,k)=>{ctx.fillStyle=k;ctx.beginPath();ctx.arc(x,yy,r,0,7);ctx.fill()};
  // suspensão traseira
  ctx.strokeStyle='#2b2f36';ctx.lineWidth=2.5;ctx.beginPath();[-1,1].forEach(k=>{ctx.moveTo(k*14,-14);ctx.lineTo(k*50,-12);ctx.moveTo(k*14,-26);ctx.lineTo(k*50,-30);ctx.moveTo(k*10,-30);ctx.lineTo(k*48,-20)});ctx.stroke();
  // pneus traseiros com faixa do composto, sulcos e reflexo
  if(!nw)[-1,1].forEach(k=>{const x0=k<0?-62:32;ctx.fillStyle=gr(x0,x0+30,'#050505','#24262b','#050505');rr(x0,-48,30,48,5);ctx.fill();
    ctx.strokeStyle='#0b0b0d';ctx.lineWidth=1;for(let i=1;i<5;i++){ctx.beginPath();ctx.moveTo(x0+2,-48+i*9.5);ctx.lineTo(x0+28,-48+i*9.5);ctx.stroke()}
    ctx.fillStyle=tc||'#e9e9e9';ctx.fillRect(k<0?x0:x0+27,-44,3,40);ctx.fillStyle='rgba(255,255,255,.1)';ctx.fillRect(x0+4,-47,22,3);
    ctx.fillStyle='#3a3f48';ctx.fillRect(k<0?x0+25:x0,-30,5,10)});
  // assoalho e difusor com aletas
  ctx.fillStyle='#0a0b0d';ctx.beginPath();ctx.moveTo(-36,-5);ctx.lineTo(36,-5);ctx.lineTo(44,0);ctx.lineTo(-44,0);ctx.fill();
  ctx.strokeStyle='#2a2d33';ctx.lineWidth=1;for(let i=-4;i<=4;i++){ctx.beginPath();ctx.moveTo(i*8,-5);ctx.lineTo(i*10.5,0);ctx.stroke()}
  ctx.fillStyle=a;ctx.fillRect(-44,-1.5,88,1.5);
  // caixa de câmbio e escapamento
  ctx.fillStyle=gr(-12,12,'#0b0c0f','#2c3038','#0b0c0f');ctx.fillRect(-12,-22,24,17);C(0,-24,4.5,'#0b0b0b');ctx.strokeStyle='#666';ctx.lineWidth=1;ctx.beginPath();ctx.arc(0,-24,4.5,0,7);ctx.stroke();
  // laterais (sidepods) com degradê e rebaixo
  [-1,1].forEach(k=>{ctx.fillStyle=gr(k*10,k*32,sh(b,-45),sh(b,14),sh(b,-45));ctx.beginPath();ctx.moveTo(k*32,-6);ctx.lineTo(k*12,-6);ctx.lineTo(k*10,-44);ctx.lineTo(k*24,-36);ctx.closePath();ctx.fill();
    ctx.fillStyle=a;ctx.fillRect(k<0?-32:12,-15,20,2);ctx.fillStyle='rgba(0,0,0,.3)';ctx.fillRect(k<0?-32:12,-9,20,3)});
  // cobertura do motor
  ctx.fillStyle=gr(-13,13,sh(b,-40),sh(b,18),sh(b,-40));ctx.beginPath();ctx.moveTo(-13,-6);ctx.lineTo(13,-6);ctx.lineTo(11,-50);ctx.lineTo(-11,-50);ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,.35)';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,-8);ctx.lineTo(0,-48);ctx.stroke();
  // capacete e halo
  C(0,-62,8,d[4]);ctx.fillStyle='#fff';ctx.fillRect(-1.5,-70,3,8);C(-2.5,-65,2,'rgba(255,255,255,.35)');
  ctx.strokeStyle='#15171c';ctx.lineWidth=4;ctx.beginPath();ctx.arc(0,-62,14,Math.PI,0);ctx.moveTo(-14,-62);ctx.lineTo(-12,-48);ctx.moveTo(14,-62);ctx.lineTo(12,-48);ctx.stroke();
  // airbox com número e câmera T-cam
  ctx.fillStyle=gr(-11,11,sh(y,-40),y,sh(y,-40));ctx.beginPath();ctx.moveTo(-11,-46);ctx.lineTo(11,-46);ctx.lineTo(8,-67);ctx.lineTo(-8,-67);ctx.fill();
  ctx.fillStyle='#111';ctx.fillRect(-1.5,-73,3,6);ctx.fillRect(-4,-76,8,4);
  ctx.font='bold 11px sans-serif';ctx.textAlign='center';ctx.strokeStyle='rgba(0,0,0,.45)';ctx.lineWidth=2;ctx.strokeText(d[2],0,-51);ctx.fillStyle=V.y?'#e8002d':(lm(y)>140?'#111':'#fff');ctx.fillText(d[2],0,-51);
  // asa traseira: asa-viga, pilones, plano principal, flap do DRS e placas laterais
  ctx.fillStyle='#101114';ctx.fillRect(-36,-32,72,3);ctx.fillRect(-3,-69,6,14);
  ctx.fillStyle=gr(-46,46,'#0c0d10','#2a2d33','#0c0d10');ctx.fillRect(-46,-78,92,9);
  ctx.fillStyle='#1a1c21';ctx.fillRect(-44,-83,88,5);ctx.fillStyle=a;ctx.fillRect(-44,-84,88,1.5);
  ctx.fillStyle='#fff';ctx.font='bold 7px sans-serif';ctx.fillText(d[5]?'HONDA':T.n.toUpperCase(),0,-71);
  [-1,1].forEach(k=>{const x0=k<0?-49:44;ctx.fillStyle=b;ctx.fillRect(x0,-88,5,44);ctx.fillStyle=a;ctx.fillRect(x0,-88,5,7);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fillRect(k<0?x0+1:x0+1,-72,3,14)});
  ctx.textAlign='left';
  // luz de chuva traseira com brilho
  C(0,-30,8,'rgba(255,40,40,.22)');ctx.fillStyle='#ff1a1a';ctx.fillRect(-4,-32.5,8,5);
}

function drawCockpit(w,h,T,tc){
  const rr=(x,y,ww,hh,r)=>{ctx.beginPath();if(ctx.roundRect)ctx.roundRect(x,y,ww,hh,r);else ctx.rect(x,y,ww,hh)};
  // pneus dianteiros com faixa do composto e suspensão
  [.1,.78].forEach((fx,i)=>{const x=w*fx,ww=w*.12,g=ctx.createLinearGradient(x,0,x+ww,0);g.addColorStop(0,'#050505');g.addColorStop(.5,'#26262a');g.addColorStop(1,'#050505');
    ctx.fillStyle=g;rr(x,h*.72,ww,h*.2,10);ctx.fill();ctx.fillStyle=tc||'#e9e9e9';ctx.fillRect(i?x+ww-4:x,h*.74,4,h*.16);
    ctx.strokeStyle='#2b2f36';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(i?x:x+ww,h*.78);ctx.lineTo(w/2+(i?60:-60),h*.8);ctx.moveTo(i?x:x+ww,h*.85);ctx.lineTo(w/2+(i?50:-50),h*.86);ctx.stroke()});
  // asa dianteira com vários elementos e placas laterais
  ctx.fillStyle='#17191e';ctx.fillRect(w*.2,h*.915,w*.6,h*.03);ctx.fillRect(w*.22,h*.89,w*.56,h*.02);ctx.fillRect(w*.24,h*.87,w*.52,h*.015);
  ctx.fillStyle=T.b;ctx.fillRect(w*.2,h*.86,w*.012,h*.09);ctx.fillRect(w*.788,h*.86,w*.012,h*.09);ctx.fillStyle=T.a;ctx.fillRect(w*.2,h*.86,w*.012,h*.02);ctx.fillRect(w*.788,h*.86,w*.012,h*.02);
  // nariz com degradê
  const ng=ctx.createLinearGradient(w/2-70,0,w/2+70,0);ng.addColorStop(0,'#000');ng.addColorStop(.5,T.b);ng.addColorStop(1,'#000');
  ctx.fillStyle=ng;ctx.beginPath();ctx.moveTo(w/2-70,h);ctx.lineTo(w/2+70,h);ctx.lineTo(w/2+14,h*.66);ctx.lineTo(w/2-14,h*.66);ctx.fill();
  ctx.fillStyle=T.a;ctx.fillRect(w/2-5,h*.7,10,h*.3);
  // retrovisores
  [-1,1].forEach(k=>{const mx=w/2+k*w*.2;ctx.fillStyle='#111';rr(mx-18,h*.52,36,16,4);ctx.fill();ctx.fillStyle=T.a;ctx.fillRect(mx-18,h*.52,36,3);ctx.strokeStyle='#111';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(mx,h*.68);ctx.lineTo(mx,h*.57);ctx.stroke()});
  // halo
  ctx.fillStyle='#151515';ctx.fillRect(w/2-10,h*.3,20,h*.4);
  ctx.strokeStyle='#151515';ctx.lineWidth=30;ctx.beginPath();ctx.arc(w/2,h*.26,w*.38,Math.PI,0,false);ctx.stroke();
  // volante com botões e painel
  ctx.save();ctx.translate(w/2,h-58);ctx.rotate(steer*.6);
  ctx.fillStyle='#22222b';rr(-120,-48,240,100,15);ctx.fill();
  ctx.fillStyle=T.a;ctx.fillRect(-105,-30,22,12);ctx.fillRect(83,-30,22,12);ctx.fillStyle='#e10600';ctx.fillRect(-105,0,14,14);ctx.fillStyle='#00a859';ctx.fillRect(91,0,14,14);
  ctx.fillStyle='#000';ctx.fillRect(-50,-36,100,45);ctx.fillStyle='#00d2be';ctx.font='bold 16px monospace';ctx.fillText(Math.floor(player.speed)+' KM/H',-40,-8);
  ctx.restore();
}

function drawMap(w){
  const x0=w-MW-12,y0=12;
  ctx.fillStyle='rgba(15,20,30,.8)';ctx.fillRect(x0,y0,MW,MH);
  ctx.save();ctx.translate(x0,y0);
  ctx.strokeStyle='#cfd4e2';ctx.lineWidth=3;ctx.beginPath();mapPts.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.stroke();
  const dot=(D,c,r)=>{const p=mapPts[Math.floor(wrap(D)/SEG)%TOTAL];ctx.fillStyle=c;ctx.beginPath();ctx.arc(p[0],p[1],r,0,7);ctx.fill()};
  rivals.forEach(r=>dot(r.D,r.color,2.5));
  dot(player.D,'#fff',6);dot(player.D,TEAMS[DRIVERS[selected][3]].c,3.5);
  ctx.restore();
}

function gameLoop(t){
  if(!last)last=t;acc+=Math.min(100,t-last);last=t;
  while(acc>=1000/60){step();acc-=1000/60}
  render();requestAnimationFrame(gameLoop);
}
document.getElementById('tyre-list').innerHTML=COMPOUNDS.map((c,i)=>`<div class="driver-card" style="border-left:5px solid ${c.c}" onclick="selectTyre(${i})"><h3><span class="sw" style="background:${c.c}"></span>${c.l} · ${c.n}</h3><p>${c.d}</p></div>`).join('');
document.getElementById('setup-list').innerHTML=SETUPS.map((c,i)=>`<div class="driver-card" onclick="selectSetup(${i})"><h3>🛠️ ${c.n}</h3><p>${c.d}</p></div>`).join('');
document.getElementById('weather-list').innerHTML=[['☀️ SECO','Pista seca, aderência total'],['🌧️ CHUVA','Pista molhada: menos aderência e gotas no visor']].map((c,i)=>`<div class="driver-card" onclick="selectWeather(${i})"><h3>${c[0]}</h3><p>${c[1]}</p></div>`).join('');
document.getElementById('race-list').innerHTML=RL.map((c,i)=>`<div class="driver-card" onclick="selectRaceLen(${i})"><h3>${c.n}</h3><p>${c.d}</p></div>`).join('');
selectDriver(1);selectTrack(0);selectTyre(1);selectSetup(1);selectWeather(0);selectRaceLen(1);
requestAnimationFrame(gameLoop);
