// Escritório em pixel art do topo do site (versão pública, sem dados internos).
/* Escritório em pixel art: cada agente cuida de um app. Desenhado em 320x176 e ampliado sem suavizar. */
(function(){
"use strict";
const cv=document.getElementById('office');if(!cv||!cv.getContext)return;
const x=cv.getContext('2d');x.imageSmoothingEnabled=false;
const W=320,H=176,RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const K='#0a0b0a',LIME='#A2CA44';
function R(c,a,b,w,h){x.fillStyle=c;x.fillRect(a|0,b|0,w,h)}

/* ---------- fundo fixo (estilo RPG 16-bit, visão 3/4) ---------- */
const bg=document.createElement('canvas');bg.width=W;bg.height=H;
(function(){const g=bg.getContext('2d');const r=(c,a,b,w,h)=>{g.fillStyle=c;g.fillRect(a,b,w,h)};
  const ob=(a,b,w,h,c)=>{r(K,a,b,w,h);r(c,a+1,b+1,w-2,h-2)};
  const sombra=(a,b,w,h)=>{g.globalAlpha=.28;r('#000',a,b,w,h);g.globalAlpha=1};
  // piso de madeira
  const tons=['#9a6440','#8d5b3a','#a36b45'];
  for(let k=0,y=50;y<H;y+=8,k++){const o=(k%2)*16;for(let i=-32;i<W+32;i+=32){const c=tons[((i/32|0)+k*2+99)%3];r(c,i+o,y,32,8);r('#b07a50',i+o,y,32,1);r('#5e3b25',i+o,y+7,32,1);r('#5e3b25',i+o+31,y,1,8);if((i+k*7)%96===0)r('#7a4c30',i+o+10,y+3,2,2)}}
  // parede
  r('#e6dcc0',0,0,W,40);for(let i=0;i<W;i+=20)r('#ddd1b2',i,3,1,37);
  r('#3b261a',0,0,W,3);r('#b98d62',0,38,W,10);r('#c99d70',0,38,W,1);r('#8a6040',0,40,W,1);for(let i=6;i<W;i+=24)r('#a87d55',i,42,12,4);
  r('#4a2f20',0,48,W,2);sombra(0,50,W,3);
  // janelas
  [[30,6],[240,6]].forEach(([a,b])=>{r(K,a-2,b-2,52,28);r('#f4efe2',a-1,b-1,50,26);r('#5e3b25',a-2,b+24,52,3);r('#7a4c30',a-2,b+24,52,1)});
  // quadros: claquete e REC
  ob(96,10,20,18,'#f4f1ea');r(K,99,16,14,9);r('#f4f1ea',99,13,14,3);for(let i=99;i<113;i+=4)r(K,i,13,2,3);r('#f4f1ea',101,19,6,1);r('#f4f1ea',101,21,8,1);
  ob(204,10,20,18,'#1b1e23');r('#e0443a',208,15,5,5);r('#ff7a70',209,15,2,1);r(LIME,215,16,6,1);r(LIME,215,18,4,1);r(LIME,206,25,16,1);
  // estante de livros (esquerda)
  sombra(3,62,20,3);ob(2,8,20,56,'#7a4a2c');r('#5e3a22',4,10,16,52);
  const cores=['#c0392b','#2e86c1','#d4ac0d','#239b56','#8e44ad','#e67e22','#ecf0f1',LIME,'#1f618d','#a04000'];
  [10,24,38,52].forEach((y,k)=>{r('#9a643c',3,y+11,18,2);let a=4,n=k*3;while(a<19){const w=(n%3===0)?3:2,h=8+(n%3);r(K,a,y+11-h,w,h);r(cores[n%cores.length],a,y+12-h,w-1,h-1);r('#ffffff22',a,y+12-h,1,h-1);a+=w;n+=7}});
  // vitrine de equipamentos (direita)
  sombra(296,62,22,3);ob(296,8,22,56,'#5a5f66');r('#8fc9d6',298,10,18,52);r('#c7eef5',299,11,2,20);r('#c7eef5',302,11,1,12);
  [24,38,52].forEach(y=>r('#3a3f47',298,y,18,2));
  r(K,300,17,10,6);r('#2b2f36',301,18,8,4);r('#6fa8dc',308,19,3,2);r('#d9d9d9',302,16,3,1); // câmera
  r(K,300,31,6,6);r('#3a3f47',301,32,4,4);r(K,308,30,6,7);r('#3a3f47',309,31,4,5);r('#6fa8dc',310,33,2,2); // lentes
  r(K,300,45,14,6);r('#2b2f36',301,46,12,4);r(LIME,302,47,2,1);r('#d9d9d9',306,47,6,1); // gimbal/case
  // plantas no chão entre as mesas
  const planta=(a,b)=>{sombra(a+1,b+18,14,2);r(K,a+2,b+10,12,9);r('#b5562a',a+3,b+11,10,7);r('#d06a36',a+3,b+11,10,2);
    [[1,3],[5,0],[9,2],[3,6],[10,6],[6,4],[0,7]].forEach(([dx,dy],i)=>{r(K,a+dx,b+dy,6,6);r(i%2?'#3f7d2b':'#4e9a34',a+dx+1,b+dy+1,4,4);r('#7cc95a',a+dx+1,b+dy+1,2,1)})};
  planta(94,44);planta(206,44);
  // mesas (tampo + frente)
  const mesa=(a,w)=>{sombra(a+2,67,w,3);r(K,a,45,w,23);r('#c48d5d',a+1,46,w-2,2);r('#b07a4e',a+1,48,w-2,8);r('#7a4c30',a+1,56,w-2,1);r('#8a5a36',a+1,57,w-2,10);
    r('#6a4329',a+4,59,(w>>1)-6,6);r('#d0a070',a+(w>>2)-1,61,4,1);r(K,a+2,67,3,3);r(K,a+w-5,67,3,3)};
  mesa(24,62);mesa(124,74);mesa(230,64);
  r(K,28,48,11,7);r('#f4f1ea',29,49,9,5);r('#c9c3b5',30,51,6,1);r('#e74c3c',78,50,4,4);r('#ffffff',79,50,2,1);
  r(K,186,48,6,6);r('#f4f1ea',187,49,4,4);r('#5b3a22',187,49,4,1);
  r(K,236,46,6,9);r('#b5562a',237,51,4,3);r('#4e9a34',237,47,4,4);r('#7cc95a',238,47,1,1);
  // tapete
  r(K,90,84,140,32);r('#86ad2c',91,85,138,30);r('#2f4a1a',94,88,132,24);
  for(let i=98;i<224;i+=10){r('#3d5a22',i+3,92,4,4);r('#3d5a22',i,96,10,2);r('#3d5a22',i+3,98,4,4);r('#557a2b',i+4,97,2,1)}
  r('#3d5a22',94,104,132,1);for(let i=94;i<226;i+=3)r('#a2ca44',i,114,1,2);for(let i=94;i<226;i+=3)r('#a2ca44',i,82,1,2);
  // balcão do café
  sombra(4,151,44,3);r(K,3,122,44,30);r('#e8e2d6',4,123,42,3);r('#d0c9bb',4,126,42,3);r('#8a5a36',4,129,42,22);r('#7a4c30',4,129,42,1);
  r('#6a4329',7,132,16,16);r('#6a4329',26,132,17,16);r('#d0a070',20,139,2,3);r('#d0a070',28,139,2,3);
  // canecas empilhadas
  [[34,116],[40,116],[37,111]].forEach(([a,b])=>{r(K,a,b,6,6);r('#f4f1ea',a+1,b+1,4,4);r(LIME,a+1,b+3,4,1)});
  // softbox de luz (canto direito)
  sombra(280,150,26,3);r(K,292,112,2,38);r('#9aa0a6',293,112,1,38);r(K,284,148,18,2);r(K,282,150,4,2);r(K,300,150,4,2);
  r(K,278,90,30,24);r('#2b2f36',279,91,28,22);r('#fff7d6',281,93,24,18);r('#ffffff',283,95,20,14);
})();
function cafeteira(t){
  const quente=AG.some(a=>a.pegando);
  R(K,9,99,22,28);R('#b8bec4',10,100,20,26);R('#d8dde1',10,100,20,3);R('#8a9097',28,103,2,23);
  R('#2b2f36',12,105,16,5);R(quente?LIME:'#4b5a22',13,106,2,2);R(quente?'#e0b84a':'#6b5a2a',17,106,2,2);R('#5a5f66',22,106,5,1);
  R('#3a3f47',12,112,16,12);R('#5a5f66',17,111,6,2);
  R(K,16,117,8,7);R('#f4f1ea',17,118,6,5);R('#5b3a22',17,118,6,quente?1+(Math.floor(t/600)%3):1);
  if(quente){R('#5b3a22',19,113+(Math.floor(t/140)%4),2,1);
    x.globalAlpha=.6;R('#eef2f5',18,113-(Math.floor(t/250)%3),1,2);R('#eef2f5',21,112-(Math.floor(t/300)%3),1,2);x.globalAlpha=1}
}
function bancada(){x.globalAlpha=.28;R('#000',110,148,64,3);x.globalAlpha=1;
  R(K,108,126,64,22);R('#c48d5d',109,127,62,2);R('#b07a4e',109,129,62,8);R('#7a4c30',109,137,62,1);R('#8a5a36',109,138,62,9);R(K,110,147,3,2);R(K,167,147,3,2);
  R(K,113,127,16,8);R('#2b2f36',114,128,14,6);R('#1b1e23',124,129,5,4);R('#6fa8dc',125,130,3,2);R(LIME,115,129,2,1);
  R(K,132,128,7,7);R('#3a3f47',133,129,5,5);R('#6fa8dc',134,130,3,3);R('#c7eef5',134,130,1,1);
  [141,145,149].forEach((a,i)=>{R(K,a,128,4,7);R(i<2?LIME:'#e0b84a',a+1,129,2,5);R('#2b2f36',a+1,128,2,1)});
  R(K,154,127,15,9);R('#5a5f66',155,128,13,7);R('#8a9097',155,128,13,1);R('#d9d9d9',160,130,3,1);
  R(K,117,139,12,7);R('#f4f1ea',118,140,10,5);R('#86ad2c',119,141,7,1);R('#86ad2c',119,143,5,1);
}
/* janelas e letreiro (mudam com a hora) */
function janelas(t){const h=new Date().getHours()+new Date().getMinutes()/60;
  const sky=h>=6.5&&h<17.5?['#8ec5ff','#bfe0ff']:h>=17.5&&h<19.5?['#ff9a5a','#ffc78a']:h>=5.5&&h<6.5?['#f6b38f','#c9d8ff']:['#141b3d','#1e2a5c'];
  [[30,6],[240,6]].forEach(([a,b])=>{R(sky[0],a,b,48,24);R(sky[1],a,b+13,48,11);
    if(sky[0]==='#141b3d'){[[5,4],[17,8],[33,3],[42,9],[11,16],[29,18]].forEach(([dx,dy],i)=>{if((Math.floor(t/700)+i)%5)R('#e8ecff',a+dx,b+dy,1,1)})}
    else if(sky[0]==='#8ec5ff'){const cx=(t/300|0)%56-8;R('#ffffff',a+Math.max(0,cx),b+6,Math.min(10,48-Math.max(0,cx)),3);R('#ffffff',a+Math.max(0,cx+2),b+4,Math.max(0,Math.min(6,46-cx)),2)}
    R('#7aa7c7',a,b+23,48,1);R('#f4efe2',a+23,b,2,24);R('#f4efe2',a,b+11,48,2);R('#ffffff66',a+2,b+2,1,8)});
  const on=RM||Math.sin(t/900)>-0.95;R(K,135,9,50,26);R('#15171b',136,10,48,24);
  const px=(cx,cy)=>{R(on?LIME:'#4b5a22',cx,cy,2,2)};
  const M=['1...1','11.11','1.1.1','1...1','1...1'],F=['1111','1...','111.','1...','1...'];
  M.forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='1')px(143+i*3,14+j*3)}));F.forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='1')px(163+i*3,14+j*3)}));
  if(on){x.globalAlpha=.12;R(LIME,133,7,54,30);x.globalAlpha=1}
}
/* telas dos computadores */
function telas(t){
  const mon=(a)=>{R(K,a,36,24,17);R('#3a3f47',a+1,37,22,15);R(K,a+10,53,4,3);R('#5a5f66',a+11,53,2,2)};
  mon(46);mon(140);mon(164);mon(256);
  R('#0f1418',47,38,22,12);for(let i=0;i<4;i++){const w=6+((i*7+Math.floor(t/400))%12);R(i===3?LIME:'#5d6b7a',49,39+i*3,w,1)}
  [141,165].forEach((a,k)=>{R('#0f1418',a,38,22,12);if(k===0){R('#2e4a6b',a+1,39,20,6);R('#e0b84a',a+12,40,4,2);R('#3c6a96',a+1,45,20,1)}
    else{[[a+1,'#3d5219',8],[a+10,'#24313f',5],[a+16,'#3d5219',5]].forEach(([b,c,w])=>R(c,b,44,w,3));R('#5a2f4a',a+2,48,14,1);R(LIME,a+1+((t/120)%20|0),42,1,7)}});
  R('#0f1418',257,38,22,12);R('#1f5f99',262,39,10,10);R('#3c8ad6',264,40,6,8);R('#0f1418',262,39,1,1);R('#0f1418',271,39,1,1);R('#0f1418',262,48,1,1);R('#0f1418',271,48,1,1);
  if(Math.floor(t/800)%2||RM){R(LIME,273,45,1,1);R(LIME,274,46,1,1);R(LIME,275,45,1,1);R(LIME,276,44,1,1);R(LIME,277,43,1,1)}
  [[44,56],[146,56],[254,56]].forEach(([a,b])=>{R(K,a,b,20,4);R('#5a5f66',a+1,b+1,18,2);R('#8a9097',a+1,b+1,18,1)});
}

/* ---------- agentes ---------- */
const FRONT=['......LL......','......KK......','...KKKKKKKK...','..KHHCCCCCCK..','.KHCCCCCCCCDK.','.KCSSSSSSSSDK.','.KCSEESSEESDK.','.KCSSSSSSSSDK.','.KCCCCCCCCDDK.','..KKKKKKKKKK..','...KHCLLCDK...','..KCCCCCCCDK..','...KKKKKKKK...'];
const BACK =['......LL......','......KK......','...KKKKKKKK...','..KHHCCCCCCK..','.KHCCCCCCCCDK.','.KCCDDDDDDCDK.','.KCCCCCCCCCDK.','.KCCDDDDDDCDK.','.KCCCCCCCCDDK.','..KKKKKKKKKK..','...KHCCCCDK...','..KCCCCCCCDK..','...KKKKKKKK...'];
function sprite(a,px,py,view,frame,t,blink){
  const C=a.cor,H=a.cor2,Dk=a.cor3,L=(Math.floor(t/500+a.fase)%2)?LIME:'#3e4d17';
  const rows=view==='back'?BACK:FRONT,bob=a.estado==='walk'&&frame?1:0;
  x.globalAlpha=.3;R('#000',px+3,py+14,8,2);R('#000',px+2,py+15,10,1);x.globalAlpha=1;
  const ly=py+13;
  if(a.estado==='walk'){if(frame){R(K,px+4,ly,2,2);R(K,px+8,ly,2,1)}else{R(K,px+4,ly,2,1);R(K,px+8,ly,2,2)}}
  else{R(K,px+4,ly,2,2);R(K,px+8,ly,2,2)}
  rows.forEach((row,j)=>{for(let i=0;i<14;i++){const ch=row[i];if(ch==='.')continue;
    const col=ch==='K'?K:ch==='C'?C:ch==='H'?H:ch==='D'?Dk:ch==='S'?'#12161a':ch==='E'?(blink?'#12161a':LIME):L;R(col,px+i,py+j-bob,1,1)}});
  if(view!=='back'&&!blink){R('#ffffff',px+4,py+6-bob,1,1);R('#ffffff',px+8,py+6-bob,1,1)}
  if(a.estado==='work'){const up=Math.floor(t/180+a.fase)%2;
    if(view==='back'){R(K,px,py+10+up,2,2);R(K,px+12,py+11-up,2,2)}
    else{R(K,px+9,py+9,5,5);R('#f4f1ea',px+10,py+10,3,3);R('#86ad2c',px+10,py+11,3,1);R(K,px,py+10+up,2,2)}}
  if(a.cafe&&!(a.estado==='work'&&view==='front')){const gole=a.estado==='work'&&Math.floor(t/2600+a.fase)%4===0;
    const mx=view==='back'?px+12:px+11,my=py+(gole?7:10)-bob;
    R(K,mx-1,my-1,5,6);R('#f4f1ea',mx,my,3,4);R('#6b3f22',mx,my,3,1);R(K,mx+3,my+1,2,3);R('#f4f1ea',mx+3,my+2,1,1);
    const f=Math.floor(t/260+a.fase)%3;x.globalAlpha=.65;R('#f2f5f8',mx+1-(f===1?1:0),my-3-f,1,2);x.globalAlpha=1}
}
const AG=[
  {id:'orc',nome:'Agente do Calendário',home:{x:56,y:84},view:'back',cor:'#A2CA44',cor2:'#d4ec9c',cor3:'#6f8f22',href:'#processo',
   falas:()=>['Escrevendo o roteiro…','Gancho dos 3 primeiros segundos ✓','Briefing aprovado!','Pensando na história da marca…']},
  {id:'ed',nome:'Agente da Edição',home:{x:162,y:84},view:'back',cor:'#e08a3c',cor2:'#f6c08e',cor3:'#a3561f',href:'#trabalhos',
   falas:()=>['Colorizando o corte…','Renderizando em 4K…','Sincronizando a trilha…','Corte enviado para aprovação!']},
  {id:'web',nome:'Agente do Site',home:{x:266,y:84},view:'back',cor:'#5aa9e6',cor2:'#a9d6f6',cor3:'#2f6fa8',href:'#reels',
   falas:()=>['Legendando o reel…','Formato 9:16 pronto ✓','Pensando no feed…','Motion nas legendas ✓']},
  {id:'chk',nome:'Agente dos Equipamentos',home:{x:140,y:126},view:'front',cor:'#b58ad9',cor2:'#dcc6f0',cor3:'#7d55a3',href:'#servicos',
   falas:()=>['Baterias carregadas ✓','Cartões formatados ✓','Lentes limpas ✓','Drone pronto pra voar!']}
];
AG.forEach((a,i)=>{a.x=a.home.x;a.y=a.home.y;a.estado='work';a.t=2000+Math.random()*6000;a.path=[];a.fase=i*1.7;a.dir=a.view});
const CAFE=[{x:24,y:166,cafe:1},{x:54,y:162,cafe:1}];
const PONTOS=[{x:250,y:158},{x:200,y:162},{x:86,y:160}];
function destino(a){const livre=CAFE.filter(c=>!AG.some(o=>o!==a&&o.alvo===c));if(!a.cafe&&livre.length&&Math.random()<.65)return livre[0];return PONTOS[Math.floor(Math.random()*PONTOS.length)]}
function rota(a,alvo){const cy=104;a.alvo=alvo;a.path=[{x:a.x,y:cy},{x:alvo.x,y:cy},{x:alvo.x,y:alvo.y}];a.estado='walk'}
function passo(a,dt){
  if(a.cafe){a.cafe-=dt;if(a.cafe<=0)a.cafe=0}
  if(a.estado==='walk'){const p=a.path[0];if(!p){if(a.volta){a.estado='work';a.t=7000+Math.random()*9000;a.dir=a.view;a.volta=false;a.alvo=null;return}
      a.estado='idle';a.dir='front';if(a.alvo&&a.alvo.cafe){a.t=3600+Math.random()*1500;a.pegando=true;falar(a,['Hora do cafezinho ☕','Um cafezinho pra render!','Passando um café…'][Math.floor(Math.random()*3)],3000)}else a.t=1800+Math.random()*2500;return}
    const dx=p.x-a.x,dy=p.y-a.y,d=Math.hypot(dx,dy),v=24*dt/1000;
    if(d<=v){a.x=p.x;a.y=p.y;a.path.shift()}else{a.x+=dx/d*v;a.y+=dy/d*v}
    a.dir=Math.abs(dy)>Math.abs(dx)&&dy<0?'back':'front';return}
  a.t-=dt;if(a.t>0)return;
  if(a.estado==='work'){if(Math.random()<.5){rota(a,destino(a))}else{a.t=4000+Math.random()*6000;if(a.cafe&&Math.random()<.5)falar(a,['Cafezinho na mão ☕','Ahh, agora sim!','Café e render, combinação perfeita'][Math.floor(Math.random()*3)],2600)}}
  else if(a.estado==='idle'){if(a.pegando){a.pegando=false;a.cafe=55000+Math.random()*30000}a.volta=true;rota(a,a.home)}
}

/* ---------- balões ---------- */
const box=document.getElementById('bubbles');const BUB={};
AG.forEach(a=>{const b=document.createElement('div');b.className='bub';box.appendChild(b);BUB[a.id]=b;b.textContent=a.nome;b.classList.add('show','tag')});
let D={};

function falar(a,texto,ms){const b=BUB[a.id];b.textContent=texto;b.classList.remove('tag');clearTimeout(b._t);
  b._t=setTimeout(()=>{b.textContent=a.nome;b.classList.add('tag')},ms||3000)}
function posBalao(){AG.forEach(a=>{const b=BUB[a.id];b.style.left=(a.x/W*100)+'%';b.style.top=((a.y-17)/H*100)+'%';const tx=a.x<70?'-14%':a.x>250?'-86%':'-50%';if(b._tx!==tx){b._tx=tx;b.style.transform='translate('+tx+',-100%)';b.style.setProperty('--ax',a.x<70?'14%':a.x>250?'86%':'50%')}})}
let ord=0;
function falarAlguem(){const a=AG[ord++%AG.length];const f=a.falas(D);falar(a,f[Math.floor(Math.random()*f.length)])}

/* ---------- loop ---------- */
let last=performance.now();
let visivel=true;if('IntersectionObserver' in window)new IntersectionObserver(e=>{visivel=e[0].isIntersecting}).observe(cv);
function frame(now){if(!visivel){last=now;requestAnimationFrame(frame);return}const dt=Math.min(64,now-last);last=now;
  if(!RM)AG.forEach(a=>passo(a,dt));
  x.drawImage(bg,0,0);janelas(now);telas(now);cafeteira(now);
  AG.slice().sort((a,b)=>a.y-b.y).forEach(a=>{const fr=Math.floor(now/160)%2;const blink=(Math.floor(now/100+a.fase*13)%38)===0;sprite(a,Math.round(a.x-7),Math.round(a.y-15),a.estado==='work'?a.view:a.dir,fr,now,blink)});
  bancada();posBalao();
  if(!RM)requestAnimationFrame(frame);
}
requestAnimationFrame(frame);


/* clique/toque: abre o app do agente */
function alvo(ev){const r=cv.getBoundingClientRect(),px=(ev.clientX-r.left)/r.width*W,py=(ev.clientY-r.top)/r.height*H;
  return AG.find(a=>px>a.x-9&&px<a.x+9&&py>a.y-18&&py<a.y+3)}
cv.addEventListener('mousemove',ev=>{cv.style.cursor=alvo(ev)?'pointer':'default'});
cv.addEventListener('click',ev=>{const a=alvo(ev);if(!a)return;setTimeout(()=>{const el=document.querySelector(a.href);if(el)el.scrollIntoView({behavior:'smooth'})},300)});
})();
