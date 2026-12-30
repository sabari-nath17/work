/* ---------- content: edit words and links here ---------- */
const CASES = [
  {id:'eyerov', kind:'Marine robotics', title:'Buyers see it work before they call.',
   text:'People scroll, and they dive: from the surface, past each machine, into a flooded tunnel. They know what the vehicle does before anyone has to explain it.',
   url:'https://6b2c032877502476c595e80f--eyerov-concept-6p4x.netlify.app/', framed:false,
   gain:'A complicated machine is hard to sell in a paragraph. Let buyers watch it do the job, and your first call is about their project, not about what the thing is.',
   fits:'machine makers, factories, property and tourism',
   parts:[['three','Draws the vehicle, the water and the tunnel in 3D.'],['wasm','Does the heavy 3D sums, so the dive keeps moving.'],['react','Builds every page from pieces that get used again.'],['lenis','Ties the dive to your scroll, without jerks.'],['tailwind','Keeps type, spacing and colour the same on every page.'],['vite','Splits the site up, so each page brings only its own code.'],['ts','Checks the code for mistakes while I write it.']]},
  {id:'nucore', kind:'Travel software', title:'One line, and they know what you sell.',
   text:'The first line says what the software does. Then the pages show it running on a laptop and a phone, so nobody has to imagine it.',
   url:'https://nucore-concept-sabarinath.vercel.app', framed:true,
   gain:'People decide fast whether a page is for them. When the first line answers that, the right ones stay and the first email they send you is a useful one.',
   fits:'software companies, agencies and anything that takes too long to explain',
   parts:[['three','Draws the desk on the first screen in 3D.'],['gsap','Moves the scenes in step with your scroll.'],['lenis','Smooths the scroll that drives those scenes.'],['esbuild','Packs the scripts into a few small files.'],['node','Runs the tools that build the site.'],['js','Runs the page itself, without a framework.']]},
  {id:'easecruit', kind:'AI interviews', title:'They try it before they book.',
   text:'Visitors can play a sample question on the first screen. Then the page follows one candidate, from the application to the final report.',
   url:'https://concept--easecruit-design-preview.netlify.app/', framed:true,
   gain:'Trying a thing beats reading about it. People who book a demo already know what they\'re booking, so you spend less time on calls that go nowhere.',
   fits:'apps, courses, clinics and any service people want to test first',
   parts:[['webgpu','Draws the voice orb that moves while the question plays.'],['wasm','Shapes that orb, many lines at a time.'],['three','Draws the padlock in the security section in 3D.'],['gsap','Times each step of the candidate\'s story.'],['esbuild','Packs the scripts and styles for the browser.'],['ts','Checks the code for mistakes while I write it.']]},
  {id:'retail', kind:'Shop billing', title:'A shopkeeper sees their own day in it.',
   text:'The page walks through one sale: the bill, the receipt, the stock. The menu is six clear links, so nobody gets lost.',
   url:'https://retail-daddy-preview.vercel.app/', framed:true,
   gain:'Busy people don\'t read feature lists. They look for their own problem. Show them that moment at the counter, and they can picture using it tomorrow.',
   fits:'shops, restaurants, salons and booking tools',
   parts:[['react','Builds the page from pieces like the bill and the receipt.'],['vite','Shrinks and packs the site before it goes live.'],['node','Runs the tools that build the site.'],['ts','Checks the code for mistakes while I write it.']]},
  {id:'raintech', kind:'Custom software', title:'The right client finds the right service.',
   text:'One sentence says what the company builds. Visitors then filter the services by type and land on the one they came for.',
   url:'https://raintech-software-preview.vercel.app/', framed:true,
   gain:'If you do many things, people leave when they can\'t find theirs. Here it\'s a tap or two away, so a long list becomes a reason to stay.',
   fits:'agencies, contractors, hospitals and anyone with a long list of services',
   parts:[['js','Runs the whole site, filters included, without a framework.'],['lenis','Smooths the scroll from section to section.'],['python','Prepares the pages before they go live.']]},
  {id:'cydez', kind:'Software studio', title:'People remember who they met.',
   text:'Solid colour, the founder up front, then the work and the numbers. It feels like meeting the team, not reading a brochure.',
   url:'https://demo--cydez-concept-e64975.netlify.app', framed:true,
   gain:'Clients open a few companies side by side, and most of those sites look alike. The one with a face and a colour is the one they can still name later.',
   fits:'studios, consultants, law firms and builders',
   parts:[['react','Builds every page from pieces that get used again.'],['three','Draws the glass emblem in the studio section in 3D.'],['mui','Supplies the menus, tabs and forms.'],['lenis','Smooths the scroll from section to section.'],['node','Runs the tools that build the site.']]},
];
/* the startup, near the end: client work comes first */
const MINE = [
  {id:'quickquid', kind:'My startup', title:'QuickQuid', cta:'Join the waitlist', dist:3.4, next:['#contact','Start a project with me'],
   text:'Find work, hire talent and run the whole project in one place, on your own terms. I founded it, and I designed this website too. It is in private beta now.',
   url:'https://www.quickquid.in', framed:false, own:true},
];
/* work with no earlier version: same scrolling frame, no "before" */
const OWN = [
  {id:'personal', kind:'Personal site', title:'My own site, down to the ink.',
   text:'This one is entirely personal. It is blue ink on pale paper, and the words are drawn in as you scroll. I paid close attention to every detail, the ink most of all.',
   url:'https://sabari-nath17.github.io', framed:true, own:true, note:'',
   gain:'This is how far I go when nobody is checking. Your site gets the same attention.',
   fits:'artists, founders and anyone who is the brand',
   parts:[['gsap','Times the ink to your scroll.'],['js','Draws the ink on the page, stroke by stroke.']]},
];
/* name, what it is, then the palette: background, ink, accent, text on accent, second background */
/* moving posters: file, what it says, what that means in English */
const MOVES = [
  ['monkey','Website undo? Und. Nokkalle!','Do you have a website? I do. Don\'t look!'],
  ['hen','Customer vannu. Kandu. Poyi! Website mosham!','The customer came. Saw it. Left! Bad website!'],
  ['fish','Kada kollaam. Website kollilla!','The shop is good. The website isn\'t!'],
  ['puli','Kada puli! Website poocha.','The shop is a tiger. The website is a cat.'],
  ['goat','PDF ayakkalle! Link ayakku!','Don\'t send a PDF. Send a link!'],
  ['ellaam','Kada kollaam. Chaaya kollaam. Website?','The shop is good. The tea is good. The website?'],
  ['crow','Kaakka polum nokkilla!','Not even a crow looks at it!'],
  ['elephant','Kada aana! Website kunju!','The shop is an elephant. The website is tiny!'],
  ['chaya','Chaaya super! Website thanuthu! Choodaakkaam?','The tea is super! The website went cold! Shall we warm it up?'],
  ['tortoise','Website load aayo?','Has the website loaded?'],
  ['dog','Website urakkamaano?','Is the website asleep?'],
  ['auto','Customer varunnu! Website ready aano?','Customers are coming! Is the website ready?'],
  ['peacock','Nokkippokum! Athaanu website!','You can\'t help looking. That\'s a website!'],
  ['snake','Nalla website thazhe undu!','There\'s a good website below!'],
  ['rooster','2027 aayi! Website 2007!','It\'s 2027! The website is from 2007!'],
];
const POSTERS = [
  ['Offbeat','Modern jazz weekend','#f6eedb','#14130f','#b8330f','#ffffff','#ece1c8'],
  ['High Dive','Platform diving invitational','#eaf4f4','#0a1a5c','#1f4fd8','#ffffff','#d6e6f0'],
  ['Soft Focus','Studies in botanical photography','#f6bcd3','#35142b','#8c1f5a','#ffffff','#f1abc8'],
  ['Split','Contemporary dance double bill','#1b1b1c','#f2f2ea','#e6ff4d','#111111','#2a2a2c'],
  ['Clay','Ceramics fair','#f5ecdc','#3a1f18','#a63c28','#ffffff','#eaddc6'],
  ['Crosswind','International kite festival','#f7d24c','#13201e','#922410','#ffffff','#f1c839'],
  ['After Hours','Midnight movies','#2f35c4','#fdf6df','#e8ff52','#111111','#262ba8'],
  ['Spool','Contemporary textile biennial','#b83620','#fff3dc','#ffe08a','#1c1718','#a02c18'],
  ['Open House','Architecture weekend','#bfe6cd','#14201c','#9a2f15','#ffffff','#aedabf'],
  ['Echo','Spatial sound installation','#25123f','#fbeede','#f08a4b','#1b0d2e','#341b5c'],
  ['Understory','Woodland botany field walks','#1c3d2e','#f7f3dc','#c8ff5a','#12281e','#264d3b'],
  ['Peloton','City circuit','#faf1d9','#17181c','#2a45b8','#ffffff','#eee3c5'],
  ['Second Sun','Short films after dark','#b5361b','#fff1c4','#ffe58a','#1a1216','#9d2c14'],
  ['Cut Paper','Collage and book arts fair','#f3f3e4','#17161b','#3d33d6','#ffffff','#e6e6d3'],
  ['Low Tide','Poetry by the sea','#f7e8cc','#1a2c55','#a83a18','#ffffff','#eedbb8'],
];
const EMAIL = 'sabarinath.sa@icloud.com';
const WHATSAPP = '919895755442';   // country code first, no plus sign or spaces

/* ---------- helpers ---------- */
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v,a=0,b=1) => Math.min(b,Math.max(a,v));
/* colours are read once, and again only when a poster repaints the site */
let C={}; const tint=()=>{const g=getComputedStyle(document.documentElement);for(const n of['--ink','--acc','--on','--rule','--mist'])C[n]=g.getPropertyValue(n).trim()}; tint();
const css = n => C[n];
const small = innerWidth<=900 || !!navigator.connection?.saveData;   // phones get smaller films
const el = (tag,props={},...kids) => {const e=Object.assign(document.createElement(tag),props);e.append(...kids);return e};
let toastT; const toast = m => {const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),2600)};
const seen = new WeakMap();
const watch = new IntersectionObserver(es=>es.forEach(e=>seen.set(e.target,e.isIntersecting)));
const visible = e => seen.get(e);
let L={h:innerHeight,end:1,wide:1,names:[]};   // every size and position the scroll code needs, measured once (see measure)

/* ---------- the pixel me ---------- */
const img = new Image(); img.src='assets/me.png';
const pages = new Image(); pages.src='assets/pages.png';
const SKIN='#ecb074', LASH='#2a1a12', EYE='#fbf3ea';
/* step 0-3 is the walk, look -1/0/1, arm 0 down / 1 up / 2 up and tilted */
function me(g,x,y,{back=0,look=0,blink=0,step=0,arm=0,censor=0,bob=0}={}){
  const s=back?45:0, d=(sx,sy,w,h,dx,dy)=>g.drawImage(img,s+sx,sy,w,h,x+dx,y+dy,w,h);
  const L=step===1?4:0, R=step===3?4:0, b=(step===1||step===3?1:0)+bob;
  d(8,80,14,63,8,80-L); d(4,143,18,8,4,143-L);
  d(22,80,15,63,22,80-R); d(22,143,19,8,22,143-R);
  d(37,56,8,42,37,56+b-(L?2:0));
  if(arm){ g.save(); g.translate(x-(arm===2?3:1),y+b+100); g.scale(1,-1); g.drawImage(img,s,44,8,54,0,44,8,54); g.restore(); d(0,38,8,14,0,38+b); }
  else d(0,56,8,42,0,56+b-(R?2:0));
  d(0,34,45,22,0,34+b); d(8,56,29,26,8,56+b);
  d(0,0,45,38,0,b);
  if(!back){
    const row=y+17+b, dot=(c,px,w=1)=>{g.fillStyle=c;g.fillRect(x+px,row,w,1)};
    if(blink){dot(SKIN,16,4);dot(SKIN,25,4)}
    else if(look){for(const e of[16,25]){dot(EYE,e,4);dot(LASH,e+(look>0?2:0),2)}}
    if(censor){g.fillStyle='#111318';g.fillRect(x+9,Math.round(y+13+b-censor*0),27,8)}
  }
}
let pointer=innerWidth/2; addEventListener('pointermove',e=>{pointer=e.clientX},{passive:true});
const lookAt = c => {const r=c.getBoundingClientRect(),dx=pointer-(r.left+r.width/2);return Math.abs(dx)<r.width*.5?0:Math.sign(dx)};
const blinkAt = t => t%4100<130 || (t+900)%6700<110;

/* ---------- nav and the little walker ---------- */
const nav=$('#nav'), wk=$('#walker'), wg=wk.getContext('2d'), say=$('#walker-say');
const trail=$('#trail'), NATIVE=!calm&&CSS.supports('animation-timeline:view()'); // the browser can run these two without any script
let sayW=0, walkX=0, walkDir=0, lastY=scrollY, moved=-1e9, spot='', sayT;
const named=$$('[data-name]');
let walkKey='', upNow;
function drawNav(t){
  const y=scrollY, p=clamp(y/L.end), up=y>90;
  if(up!==upNow){upNow=up;nav.classList.toggle('up',up)}
  if(y!==lastY){walkDir=Math.sign(y-lastY);moved=t;lastY=y}
  walkX=8+p*L.wide;
  if(!NATIVE)trail.style.transform=`scaleX(${p})`;
  const going=t-moved<140, step=going&&!calm?(Math.floor(t/110)%2):0, blink=blinkAt(t), look=going?walkDir:0;
  let now=''; for(const [top,name] of L.names) if(top-y<L.h*.45) now=name;
  if(now!==spot){spot=now; if(now){say.textContent=now;sayW=0;say.classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>say.classList.remove('on'),1500)}else say.classList.remove('on')}
  const k=[Math.round(walkX),step,blink,look,now].join(); if(k===walkKey)return; walkKey=k;
  sayW ||= say.offsetWidth;
  wk.style.transform=`translateX(${Math.round(walkX)}px)`;
  wg.clearRect(0,0,45,44); me(wg,0,step,{look,blink});
  say.style.transform=`translateX(${Math.round(walkX>L.wide*.6?walkX-sayW-4:walkX+50)}px)`;
}

/* ---------- the machine ---------- */
const mc=$('#machine'), mg=mc.getContext('2d'); let run=-1, job=0, shown=-1; // run = start time
const PW=72,PH=45;
function page(k,isNew,x,y){ mg.fillStyle='#111318'; mg.fillRect(x-2,y-2,PW+4,PH+4); mg.drawImage(pages,(isNew?1:0)*PW,k*PH,PW,PH,x,y,PW,PH); }
function box(x,y,w,h,f,o=3){ mg.fillStyle=css('--ink'); mg.fillRect(x,y,w,h); mg.fillStyle=f; mg.fillRect(x+o,y+o,w-2*o,h-2*o); }
function drawMachine(t){
  const e=run<0?-1:t-run, n=CASES.length, acc=css('--acc'), ink=css('--ink'), on=css('--on');
  const shake=e>500&&e<1900?(Math.floor(t/60)%2?1:-1):0, GX=8+shake, GY=66;
  mg.clearRect(0,0,188,180);
  mg.fillStyle=ink; mg.fillRect(0,176,188,3);
  // old page waiting in the slot, then sinking
  let py=e<0?22:e<500?22:e<1300?22+Math.floor((e-500)/40)*2.6:e<2700?200:-60+clamp((e-2700)/500)*82; py=Math.round(py);
  mg.save(); mg.beginPath(); mg.rect(0,0,188,GY+4); mg.clip(); if(py<GY) page((e>=2700?job+1:job)%n,false,GX+18,py); mg.restore();
  // body
  box(GX,GY,108,111,acc); mg.fillStyle=ink; mg.fillRect(GX+12,GY+3,84,5);
  mg.fillStyle='rgba(255,255,255,.28)'; mg.fillRect(GX+6,GY+12,3,92);
  mg.fillStyle='rgba(0,0,0,.22)'; mg.fillRect(GX+97,GY+3,8,105);
  // lights
  for(let i=0;i<5;i++){const lit=e>500&&e<1900?(Math.floor(t/90)%5===i):i===0; mg.fillStyle=ink;mg.fillRect(GX+30+i*10,GY+15,7,7); mg.fillStyle=lit?'#f5ce45':'rgba(255,255,255,.35)';mg.fillRect(GX+32+i*10,GY+17,3,3)}
  // outlet
  mg.fillStyle=ink; mg.fillRect(GX+12,GY+30,84,6);
  const out=e<0?1:e<1900?0:clamp((e-1900)/700), prev=e>=0&&e<500;
  mg.save(); mg.beginPath(); mg.rect(0,GY+34,188,176-GY-34); mg.clip();
  if(shown>=0||e>=0){
    if(prev&&shown>=0) page(shown,true,GX+18,GY+40+Math.round((e/500)**2*90));
    else if(e<0) page(shown,true,GX+18,GY+40);
    else if(e>=1900) page(job%n,true,GX+18,GY+40-Math.round((1-out)*52));
  } mg.restore();
  // puffs
  if(e>600&&e<2000) for(let i=0;i<3;i++){const q=((e/500)+i/3)%1; mg.fillStyle=css('--rule'); const s=3+Math.floor(q*5); mg.fillRect(GX+101+i*4,Math.round(GY-6-q*34),s,s)}
  // lever: up until pulled at 300ms, back up at 2000ms
  const down=e>300&&e<2000, k=down?clamp((e-300)/160):0, ly=Math.round(92+k*38);
  mg.fillStyle=ink; mg.fillRect(GX+108,126,8,8);
  mg.fillRect(122,Math.min(ly,128),4,Math.abs(128-ly)+4); mg.fillRect(116,126,10,7);
  mg.fillStyle=ink; mg.fillRect(118,ly-7,12,12); mg.fillStyle='#e8502f'; mg.fillRect(120,ly-5,8,8);
  // me
  const arm=e>=0&&e<330?1:0, jump=e>2600&&e<3000?-Math.round(Math.sin((e-2600)/400*Math.PI)*8):0;
  me(mg,138,25+jump,{arm,look:e>=0&&e<2600?-1:lookAt(mc),blink:blinkAt(t)});
  if(e>3300){shown=job%n;job++;run=-1;if(++turns<5)setTimeout(()=>visible(mc)&&pull(),1300)}
}
const pull=()=>{if(run>=0)return; if(calm){shown=job%CASES.length;job++;return drawMachine(0)} run=performance.now();wake()};
mc.onclick=pull; let turns=0; // it runs by itself a few times, and again if you click it

/* ---------- hello ---------- */
const bc=$('#big'), bg=bc.getContext('2d'); let wave=0, hop=-1e9;
const SAY={
  new:['Good. Tell me what you sell and I\'ll take it from there.',[['Start a project','#contact','new']]],
  old:['Send me the link and tell me what bothers you about it.',[['Send me your site','#contact','old']]],
  look:['Stay as long as you like. The six sites are the best place to start.',[['Back to the sites','#sites']]],
};
$('#replies').onclick=e=>{const b=e.target.closest('button');if(!b)return;const [s,links]=SAY[b.dataset.r];
  $('#say').textContent=s; hop=performance.now(); if(b.dataset.r!=='look')wave=performance.now()+1500; wake();
  const n=$('#next');n.hidden=false;n.replaceChildren(...links.map(([t,h,k])=>{const a=el('a',{className:'link',href:h,textContent:t});if(k)a.onclick=()=>pick(k);return a}))};
new IntersectionObserver((es,o)=>es.forEach(e=>{if(e.isIntersecting){wave=performance.now()+2200;wake();o.disconnect()}}),{threshold:.5}).observe(bc);
bc.onclick=()=>{hop=performance.now();wave=hop+1200;wake()};
function drawBig(t){bg.clearRect(0,0,65,156);const h=t-hop,j=h<420?-Math.round(Math.sin(h/420*Math.PI)*5):0;
  me(bg,12,5+j,{arm:t<wave?(Math.floor(t/170)%2?1:2):0,look:lookAt(bc),blink:blinkAt(t)})}
const cc=$('#censored'), cg=cc.getContext('2d'); let peekT=-1e9; cc.onclick=()=>peekT=performance.now();
cc.onpointerenter=()=>peekT=performance.now();
function drawCensored(t){cg.clearRect(0,0,65,70);const open=t-peekT<1400;me(cg,10,open?2:4,{look:open?lookAt(cc):0,blink:open&&t-peekT>900&&t-peekT<1040,censor:open?0:1})}

/* ---------- films ---------- */
const load=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const v=e.target;if(v.dataset.poster)v.poster=v.dataset.poster;if(!calm&&!navigator.connection?.saveData)v.preload='auto';if(!calm||!v.dataset.poster)v.src=v.dataset.src;load.unobserve(v);v.sync()}}),{rootMargin:'2600px'});
const play=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;v.inView=e.intersectionRatio>=.35;v.sync()}),{threshold:[0,.35,.6]});
const films=[];
function film(src,poster,label,ratio){
  const v=el('video',{muted:true,loop:true,playsInline:true,preload:'none',poster}); v.setAttribute('aria-label',label); v.dataset.src=src;
  v.held=calm; v.sync=()=>v.inView&&!v.held&&!document.querySelector('dialog[open]')?v.play().catch(e=>{if(e.name==='NotAllowedError'){v.held=true;set()}}):v.pause();
  const thumb=el('i',{className:'thumb'}), btn=el('button',{type:'button',className:'pause'});
  const set=()=>{btn.setAttribute('aria-pressed',v.held);btn.setAttribute('aria-label',(v.held?'Play: ':'Pause: ')+label)}; set();
  btn.onclick=()=>{v.held=!v.held;if(!v.src)v.src=v.dataset.src;set();v.sync()};
  const shot=el('div',{className:'shot'},v,thumb); if(ratio)shot.style.aspectRatio=ratio;
  v.addEventListener('timeupdate',()=>{if(v.duration)thumb.style.transform=`translateY(${v.currentTime/v.duration*(shot.clientHeight*.84-8)}px)`});
  load.observe(v);play.observe(v);films.push([v]); return {v,shot,btn};
}
/* the wall of moving posters: only the ones on screen play, and one button stops them all */
const wall={held:calm}, hold=$('#wall-hold'), M=$('#mover'), mf=$('#m-film'); let mi=0;
const holdSay=()=>{hold.textContent=wall.held?'Play the posters':'Pause the posters'}; holdSay();
const early=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const v=e.target;early.unobserve(v);v.poster=v.dataset.poster;if(calm||navigator.connection?.saveData)return;const k=$('#kit-film video'),go=()=>{if(!v.src){v.preload='auto';v.src=v.dataset.src;v.sync()}};
  if(k.readyState<4&&!k.error&&k.getBoundingClientRect().bottom>0){if(!k.src){k.preload='auto';k.src=k.dataset.src;k.sync()}k.addEventListener('canplaythrough',go,{once:true});k.addEventListener('error',go,{once:true})}else go()}),{rootMargin:'0px 0px 2000px'}); // a head start, so they are moving on arrival
const wallVids=MOVES.map(([id,says,en],i)=>{
  const v=el('video',{muted:true,loop:true,playsInline:true,preload:'none',width:480,height:600,tabIndex:-1}); v.dataset.src=`assets/moving/${id}.mp4`; v.dataset.poster=`assets/moving/${id}.webp`; v.setAttribute('aria-hidden','true');
  v.sync=()=>v.inView&&!wall.held&&!document.querySelector('dialog[open]')?(v.src||(v.src=v.dataset.src),v.play().catch(e=>{if(e.name==='NotAllowedError'&&!wall.held){wall.held=true;holdSay()}})):v.pause();
  const b=el('button',{type:'button',className:'mv',onclick:()=>openMove(i)},v); b.setAttribute('aria-label',`${says} Open the poster`); 
  $('#wall').append(el('figure',{},b,el('figcaption',{textContent:en}))); early.observe(v);play.observe(v);films.push([v]); return v});
hold.onclick=()=>{wall.held=!wall.held;holdSay();wallVids.forEach(v=>v.sync())};
function openMove(i){mi=(i+MOVES.length)%MOVES.length;const [id,says,en]=MOVES[mi];mf.poster=`assets/moving/${id}.webp`;mf.src=`assets/moving/${id}-l.mp4`;mf.controls=calm;mf.setAttribute('aria-label',`Moving poster: ${en}`);$('#m-title').textContent=says;$('#m-says').textContent=en;if(!M.open){M.showModal();films.forEach(f=>f[0].sync())}if(!calm)mf.play().catch(()=>{mf.controls=true})}
$('#m-prev').onclick=()=>openMove(mi-1); $('#m-next').onclick=()=>openMove(mi+1);
M.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openMove(mi-1);if(e.key==='ArrowRight')openMove(mi+1)});
M.addEventListener('close',()=>{mf.pause();mf.removeAttribute('src');mf.load();films.forEach(f=>f[0].sync())});
$('#m-want').addEventListener('click',()=>{M.close();pick('poster')});
/* Each site is pinned while you scroll, and your scroll moves the site inside the frame.
   A film is one mp4 plus a small list of where each frame sits in the file. Frames are decoded
   straight to a canvas, one request at a time, and can be shown while the rest is still downloading.
   Browsers that can't do that seek a normal <video> instead. */
const DIST={eyerov:9,nucore:7,easecruit:5,retail:5.6,raintech:4.6,cydez:4.6,personal:5}; // pinned length, in screens
const filmSrc=id=>`assets/films/${id}${small?'-s':''}.mp4`;
const settled=new Promise(r=>{const go=()=>setTimeout(r,scrollY>50?0:400); document.readyState==='complete'?go():addEventListener('load',go,{once:true}); addEventListener('scroll',r,{once:true,passive:true})});
/* a host can refuse a file once and send it a second later, so ask again before giving up */
const grab=async(u,o)=>{for(let a=0;;a++){try{const r=await fetch(u,o);if(!r.ok)throw Error(r.status);return r}catch(e){if(a>3||o?.signal?.aborted)throw e;await new Promise(z=>setTimeout(z,500*2**a))}}};
class Reel{
  constructor(id,cv,vid){Object.assign(this,{id,cv,vid,drawn:-1,fed:-1,got:0,goal:-1,busy:0,tries:0})}
  async load(){ if(this.started)return; this.started=true;
    await settled; // the first screen gets the whole connection to itself
    try{
      if(!('VideoDecoder' in window))throw 0;
      const x=await(await grab(filmSrc(this.id).replace('mp4','json'))).json();
      this.cfg={codec:x.codec,codedWidth:x.w,codedHeight:x.h,description:Uint8Array.from(atob(x.avcc),c=>c.charCodeAt()),optimizeForLatency:true};
      if(!(await VideoDecoder.isConfigSupported(this.cfg)).supported)throw 0;
      this.n=x.size.length; this.size=x.size; this.gop=x.gop; this.pos=[]; let o=x.start; for(const s of x.size){this.pos.push(o);o+=s}
      this.buf=new Uint8Array(o); this.cv.width=x.w; this.cv.height=x.h; this.g=this.cv.getContext('2d',{alpha:false});
      for(let a=0;this.got<o;a++){ // a dropped connection carries on from where it stopped
        if(!this.near)await new Promise(z=>this.go=z); // scrolled away: leave the connection to what is on screen
        const signal=(this.ctl=new AbortController()).signal;
        try{const res=await grab(filmSrc(this.id),{signal,headers:this.got?{Range:`bytes=${this.got}-`}:{}}), r=res.body.getReader(); let at=res.status===206?this.got:0; for(;;){const {done,value}=await r.read(); if(done)break; const v=value.subarray(0,o-at); this.buf.set(v,at); at+=v.length; if(at>this.got){this.got=at;wake()}}}catch(e){if(signal.aborted){a--;continue}if(a>4)throw e}
        if(a>4&&this.got<o)throw Error('short'); }
    }catch(e){ this.plain() }
  }
  async plain(){ // fallback: seek a video
    this.close(); this.n=0; const v=this.vid; v.hidden=false; let u=filmSrc(this.id); try{u=URL.createObjectURL(await(await grab(u)).blob())}catch{}
    v.onseeked=v.onloadeddata=()=>wake(); v.src=u; v.load(); v.play().then(()=>v.pause()).catch(()=>{}); this.ready=true }
  open(){ this.fed=-1; this.busy=0;
    this.dec=new VideoDecoder({output:f=>{ if(f.timestamp===this.goal){this.g.drawImage(f,0,0);this.drawn=this.goal;this.busy=0;this.tries=0;if(!this.on){this.on=true;this.cv.classList.add('on')}wake()} f.close() },
      error:()=>{this.dec=null;this.busy=0;if(++this.tries>3)this.plain();else wake()}}); this.dec.configure(this.cfg) }
  close(){ if(this.dec&&this.dec.state!=='closed')this.dec.close(); this.dec=null; this.busy=0; this.fed=-1 }
  /* p is 0 to 1. Returns true while there is still work to do. */
  show(p,t){
    if(this.ready){const v=this.vid; if(v.readyState<2||v.seeking)return false; const at=p*(v.duration-.05); if(Math.abs(v.currentTime-at)>.012){v.currentTime=at;return true} return false}
    if(!this.n)return false;
    let i=Math.round(p*(this.n-1)); while(i>=0&&this.pos[i]+this.size[i]>this.got)i=Math.min(i-1,Math.floor(i*this.got/(this.pos[i]+1)));
    if(this.busy){ if(t-this.busy>300&&!this.flushing){this.flushing=true;this.late=(this.late||0)+1;if(this.late>3)this.hold=true;this.dec.flush().catch(()=>{}).then(()=>{this.flushing=false;this.fed=-1;this.busy=0;wake()})} return true }
    if(i<0||i===this.drawn)return false;
    if(!this.dec)this.open();
    const key=i-i%this.gop; let a=i>this.fed&&key<=this.fed?this.fed+1:key; this.goal=i; this.busy=t;
    for(;a<=i;a++)this.dec.decode(new EncodedVideoChunk({type:a%this.gop?'delta':'key',timestamp:a,data:this.buf.subarray(this.pos[a],this.pos[a]+this.size[a])}));
    this.fed=i;
    if(this.hold){this.flushing=true;this.dec.flush().catch(()=>{}).then(()=>{this.flushing=false;this.fed=-1;this.busy=0;wake()})} // a decoder that sits on its last frame
    return true
  }
}
/* ---------- what each site is built with ----------
   name, colour, text on that colour, and what a client gets from it. The logos are in assets/logos.svg */
const TECH={
  three:['Three.js','#ffa94d','#111318','People can look at your product from every side, right in the browser. Nothing to install.'],
  wasm:['C++ and WebAssembly','#8f7cff','#111318','Heavy work runs at close to app speed, so rich pages stay smooth.'],
  react:['React','#61dafb','#111318','New pages and features fit into what is already there. You don\'t pay to start again.'],
  lenis:['Lenis','#ff98a2','#111318','Scrolling glides instead of jumping, and the whole site feels more expensive.'],
  tailwind:['Tailwind CSS','#38bdf8','#111318','Your site still looks tidy after the twentieth page, whoever adds it.'],
  vite:['Vite','#a97bff','#111318','Visitors download only what the page needs, so they wait less.'],
  ts:['TypeScript','#5b9be6','#111318','Mistakes get caught at my desk, not by your customers.'],
  gsap:['GSAP','#5fe06d','#111318','Movement leads the eye to the thing you want people to press.'],
  mui:['Material UI','#4aa8ff','#111318','Menus and forms that are already tested, so your budget goes on what makes you different.'],
  node:['Node.js','#7cc46a','#111318','Updates are built and checked by machine before anyone sees them.'],
  esbuild:['esbuild','#ffcf00','#111318','Smaller files, so pages open sooner, even on mobile data.'],
  webgpu:['WebGPU','#4f9dff','#111318','Moving graphics use the graphics chip, which leaves the rest of the page free to respond.'],
  js:['JavaScript','#f7df1e','#111318','Less to download and less to maintain. Any developer can pick it up later.'],
  python:['Python','#ffd54a','#111318','Repeat work is done by script, so changes across many pages cost you less time.'],
};
const ease3=x=>1-(1-clamp(x))**3, wrap=(t,n)=>(t%n)/n;
/* one small moving picture per tool: g is a 128 by 72 pixel canvas, c the tool's colour, m where the pointer is, -1 to 1 */
const TOY={
  three(g,b,t,c,m){const a=t/1400+m*1.6,q=-.55,V=[];for(let i=0;i<8;i++){let x=i&1?1:-1,y=i&2?1:-1,z=i&4?1:-1;[x,z]=[x*Math.cos(a)-z*Math.sin(a),x*Math.sin(a)+z*Math.cos(a)];[y,z]=[y*Math.cos(q)-z*Math.sin(q),y*Math.sin(q)+z*Math.cos(q)];V.push([64+x*19,36+y*19,z])}
    b('#2b2f3a',44,64,40,2);[[0,1,3,2],[4,5,7,6],[0,1,5,4],[2,3,7,6],[0,2,6,4],[1,3,7,5]].map((f,i)=>[f,i,f.reduce((s,v)=>s+V[v][2],0)]).sort((x,y)=>x[2]-y[2]).slice(3).forEach(([f,i])=>{g.fillStyle=['#ffffff','#ffffff','#f5ce45','#f5ce45','#6f86ff','#6f86ff'][i];g.beginPath();f.forEach((v,k)=>g[k?'lineTo':'moveTo'](V[v][0],V[v][1]));g.closePath();g.fill();g.strokeStyle='#111318';g.lineWidth=1.5;g.stroke()})},
  wasm(g,b,t,c){const p=wrap(t,3600);[['#5a6070',.38],[c,1.25]].forEach(([k,s],i)=>{const y=20+i*24,x=8+Math.min(104,p*s*130);b('#2b2f3a',8,y+9,112,2);b(k,8,y+9,x-8,2);b(k,x,y,8,8);b('#111318',x+(i?5:4),y+2,2,2)});b('#fff',119,14,2,44)},
  react(g,b,t,c){const n=Math.floor(t/900)%12,h=wrap(t,900);for(let i=0;i<12;i++){const x=15+(i%4)*26,y=8+Math.floor(i/4)*20,on=i===n,u=on?Math.round(Math.sin(Math.min(1,h*2.5)*Math.PI)*3):0;b(on?c:'#2b2f3a',x,y-u,20,14);b(on?'#111318':'#5a6070',x+3,y+4-u,on?14*ease3(h*2):9,2);b(on?'#111318':'#5a6070',x+3,y+8-u,6,2)}},
  lenis(g,b,t,c){const p=(1-Math.cos(wrap(t,4200)*Math.PI*2))/2,j=Math.round(p*4)/4;[[24,j,'#5a6070'],[72,p,c]].forEach(([x,v,k])=>{b('#2b2f3a',x,4,32,64);g.save();g.beginPath();g.rect(x+2,6,28,60);g.clip();for(let i=0;i<7;i++){const y=10+i*18-v*66;b(k,x+5,y,22,8);b(k,x+5,y+10,13,2)}g.restore();b('#fff',x+33,6+v*46,2,14)})},
  tailwind(g,b,t,c){const s=ease3(Math.sin(wrap(t,4200)*Math.PI)*1.7),R=[[3,0,.7],[-4,5,1.3],[5,-3,.8],[-2,-5,1.2],[4,4,.75],[-5,1,1.25]];for(let i=0;i<6;i++){const [dx,dy,z]=R[i],k=1-s,w=28*(1+(z-1)*k),h=24*(1+(z-1)*k);b(i===1||i===5?c:s>.9?'#3b4152':'#5a6070',16+(i%3)*34+dx*k*1.6,9+Math.floor(i/3)*30+dy*k,w,h)}},
  vite(g,b,t,c){const p=wrap(t,3200);for(let i=0;i<9;i++){const need=i===1||i===3||i===4,y=7+Math.floor(i/3)*21,x=17+(i%3)*33,v=clamp(p*7-(i*.12));b('#2b2f3a',x,y,28,15);if(need)b(c,x,y,28*ease3(v),15);b(need&&v>.6?'#111318':'#5a6070',x+4,y+4,12,2);b(need&&v>.6?'#111318':'#5a6070',x+4,y+9,18,2)}},
  ts(g,b,t,c){const p=wrap(t,3800),fix=p>.52;[[16,46,'#5a6070'],[26,30,'#5a6070'],[36,58,fix?c:'#fff'],[46,38,'#5a6070']].forEach(([y,w,k],i)=>b(k,18+(i%2)*8,y,w*clamp(p*9-i*.6),4));if(p>.25&&!fix)for(let i=0;i<20;i++)b('#ff5a46',18+i*3,42+(i%2),3,1);if(fix){const u=ease3((p-.52)*6);b(c,94,26+4*(1-u),18,18);g.fillStyle='#111318';[[98,35],[100,37],[102,39],[104,36],[106,33],[108,31]].slice(0,Math.ceil(u*6)).forEach(([x,y])=>g.fillRect(x-1,y-1,3,3))}},
  gsap(g,b,t,c){const p=wrap(t,3000);for(let i=0;i<6;i++){const u=clamp(p*2.4-i*.14),d=clamp(p*2.4-1.45-i*.07),e=u<1?1-Math.pow(2,-9*u)*Math.cos(u*9):1,y=60-e*(26+Math.sin(i*1.05)*14)+d*d*60;b('#2b2f3a',17+i*17,62,10,2);b(i===3?'#fff':c,17+i*17,y-10,10,10)}},
  mui(g,b,t,c){const p=wrap(t,3000),r=clamp((p-.25)*3),on=p>.62;b(c,16,12,58,20);g.save();g.beginPath();g.rect(16,12,58,20);g.clip();if(r>0&&r<1){g.globalAlpha=.55*(1-r);g.fillStyle='#fff';g.beginPath();g.arc(48,22,r*46,0,7);g.fill()}g.restore();b('#111318',28,20,34,4);b(on?c:'#5a6070',88,16,26,12);b('#fff',on?102:90,18,10,8);b('#2b2f3a',16,42,98,2);b('#5a6070',16,50,44*clamp(p*3),4);b('#5a6070',16,58,70*clamp(p*3-.4),4);const x=48+(1-ease3(p*4))*40+(on?52:0)*ease3((p-.5)*6),y=24+(1-ease3(p*4))*30;g.fillStyle='#fff';for(let i=0;i<7;i++)g.fillRect(x,y+i,i<5?i+1:2,1)},
  node(g,b,t,c){b('#5a6070',0,52,128,2);for(let i=0;i<10;i++)b('#2b2f3a',(i*14-t/60%14),56,6,3);for(let i=0;i<5;i++){const x=((t/38+i*34)%170)-26,done=x>58;b(done?c:'#fff',x,38,14,14);if(done){b('#111318',x+3,45,3,3);b('#111318',x+5,47,3,2);b('#111318',x+7,43,3,3);b('#111318',x+9,41,2,3)}}b(c,56,10,20,24);b('#111318',60,15,12,6);b(Math.floor(t/300)%2?'#fff':'#111318',62,17,3,2);b(c,64,34,4,3)},
  esbuild(g,b,t,c){const p=wrap(t,3400),k=ease3((p-.12)*2.6);for(let i=0;i<16;i++){const x=12+(i%8)*13.6,y=i<8?10:52,s=9*(1-k*.7);if(k<1)b(i%3?'#5a6070':'#fff',x+(60-x)*k,y+(32-y)*k,s,s)}if(k>.75){const u=ease3((k-.75)*4)*(p>.9?1-(p-.9)*10:1),w=26*u;b(c,64-w/2,36-w/2,w,w);if(u>.8){b('#111318',57,30,6,2);b('#111318',61,33,6,6);b('#111318',57,40,6,2)}}},
  webgpu(g,b,t,c){for(let k=0;k<5;k++){g.fillStyle=k%2?c:'#fff';for(let i=0;i<64;i++){const a=i/64*Math.PI*2,r=16+k*2.6+Math.sin(a*3+t/520+k*.7)*4*Math.sin(t/900+k)+Math.sin(a*2-t/700)*3;g.fillRect(Math.round(64+Math.cos(a)*r*1.15),Math.round(36+Math.sin(a)*r),1,1)}}b('#fff',60,30+2*Math.sin(t/200),2,12-4*Math.sin(t/200));b('#fff',64,28,2,16);b('#fff',68,30+2*Math.cos(t/200),2,12-4*Math.cos(t/200))},
  js(g,b,t,c){const p=wrap(t,4000),L=[30,44,22,52,36];b('#2b2f3a',10,8,62,56);let n=p*320;L.forEach((w,i)=>{const s=clamp(n/w)*w;n-=w;if(s>0)b(i===2?c:'#fff',15+(i%3)*3,14+i*9,s*.9,3)});const h=Math.abs(Math.sin(t/330))*20*clamp((p-.45)*6);b('#5a6070',84,62,34,2);b(c,93,46-h,16,16);b('#111318',97,51-h,2,3);b('#111318',103,51-h,2,3);b('#111318',98,57-h,6,2)},
  python(g,b,t,c){const p=wrap(t,3800);b(c,8,26,22,20);b('#111318',12,31,8,2);b('#111318',12,35,13,2);b('#111318',12,39,6,2);for(let i=0;i<6;i++){const u=ease3(p*5-.4-i*.42);if(u>0){const X=44+(i%3)*27,Y=8+Math.floor(i/3)*30,x=30+(X-30)*u,y=34+(Y-34)*u;b('#fff',x,y,20*u,24*u);if(u>.9){b(c,X+3,Y+3,14,6);b('#5a6070',X+3,Y+12,14,2);b('#5a6070',X+3,Y+16,9,2)}}}},
};
const rigs=[];
const logo=k=>{if(k==='lenis')return el('b',{className:'word',textContent:'L',ariaHidden:'true'});const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),u=document.createElementNS('http://www.w3.org/2000/svg','use');u.setAttribute('href','assets/logos.svg#'+k);s.setAttribute('aria-hidden','true');s.append(u);return s};
function parts(c,into){
  const cv=el('canvas',{width:128,height:72}),says=el('div',{className:'says'}),keys=el('div',{className:'keys'}),R={cv,g:cv.getContext('2d'),k:c.parts[0][0],m:0,t:0,from:0}; cv.setAttribute('aria-hidden','true'); keys.setAttribute('role','group'); keys.setAttribute('aria-label','What it\'s built with');
  const all=c.parts.map(([k,does],i)=>{const [n,col,on,you]=TECH[k];
    const b=el('button',{type:'button',className:'key'},logo(k),el('span',{textContent:n})); b.style.setProperty('--c',col);b.style.setProperty('--o',on);
    const s=el('div',{className:'say'},el('h5',{textContent:n}),el('p',{textContent:does}),el('p',{className:'you'},el('b',{textContent:'What you get'}),you)); keys.append(b);says.append(s);
    b.onclick=()=>{R.k=k;R.from=0;all.forEach(([x,y],j)=>{x.setAttribute('aria-pressed',i===j);y.classList.toggle('on',i===j)});screen.style.setProperty('--c',col);calm?toy(R,2300):wake()}; return [b,s]});
  const screen=el('div',{className:'screen'},cv,says); says.setAttribute('aria-live','polite');
  screen.onpointermove=e=>{const r=screen.getBoundingClientRect();R.m=(e.clientX-r.left)/r.width*2-1};
  into.append(el('div',{className:'parts w'},
    el('div',{className:'gain'},el('h4',{textContent:'How does this help your business?'}),el('p',{textContent:c.gain}),el('p',{className:'fits'},el('b',{textContent:'Works just as well for '}),c.fits+'.')),
    el('div',{className:'rig'},el('p',{className:'tap',textContent:'Built with these. Press one.'}),keys,screen)));
  all[0][0].setAttribute('aria-pressed',true);all.slice(1).forEach(([x])=>x.setAttribute('aria-pressed',false));all[0][1].classList.add('on');screen.style.setProperty('--c',TECH[R.k][1]);
  rigs.push(R); watch.observe(cv); toy(R,2300);
}
function toy(R,t){const g=R.g;R.from||=t-300;g.fillStyle='#111318';g.fillRect(0,0,128,72);TOY[R.k](g,(c,x,y,w,h)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},calm?2300:t-R.from,TECH[R.k][1],R.m)}
function drawRigs(t){let on=false;for(const R of rigs)if(visible(R.cv)){on=true;if(t-R.t>30){R.t=t;toy(R,t)}}return on}

const pins=[];
const near=new IntersectionObserver(es=>es.forEach(e=>{const r=e.target.reel; r.near=e.isIntersecting; if(r.near){r.go?.();r.load()} else {r.ctl?.abort();if(!r.ready)r.close()}}),{rootMargin:'200% 0px'});
function pinned(c,i,into){
  const cv=el('canvas',{className:'reel'}), v=el('video',{muted:true,playsInline:true,preload:'none',hidden:true}); cv.setAttribute('role','img'); for(const x of[cv,v])x.setAttribute('aria-label',`${c.kind}, the whole page`);
  const first=el('img',{src:`assets/after/${c.id}.webp`,alt:'',loading:'lazy',decoding:'async',width:1280,height:800}), thumb=el('i',{className:'thumb'});
  const shot=el('div',{className:'shot'},first,cv,v,thumb), P={run:null,shot,thumb,cur:0,last:-1,own:c.own};
  P.set=()=>{};
  if(!c.own){
    const old=el('div',{className:'old'},el('img',{src:`assets/before/${c.id}.webp`,alt:`${c.kind} site before the redesign`,loading:'lazy',decoding:'async',width:1280,height:800})), bar=el('div',{className:'bar'});
    const range=el('input',{type:'range',min:0,max:100,value:100}); range.setAttribute('aria-label',`Show the old ${c.kind.toLowerCase()} site`);
    const A=el('span',{className:'lab a',textContent:'After'}),B=el('span',{className:'lab b',textContent:'Before'});
    shot.append(old,bar,B,A,range); let was=-1;
    P.set=p=>{p=Math.round(p*10)/10;if(p===was)return;was=p;old.style.transform=`translateX(${p-100}%)`;old.firstChild.style.transform=`translateX(${100-p}%)`;bar.style.transform=`translateX(${p-100}%)`;range.value=p;B.style.opacity=p>22?1:0;A.style.opacity=p<78&&p>1?1:0};
    P.set(calm?0:100); range.oninput=()=>{P.mine=true;P.at=scrollY;P.set(+range.value)};
  }
  const open=c.framed?el('button',{type:'button',className:'btn',textContent:c.own?'Open the site':'Open the live demo',onclick:()=>view(c,'live')})
    :el('a',{className:'btn',textContent:c.cta||'Open the live demo',href:c.url,target:'_blank',rel:c.own?'noopener':'nofollow noopener noreferrer'});
  const txt=el('div',{className:'txt'},el('p',{className:'kindof',textContent:c.kind}),el('h3',{textContent:c.title}),el('p',{textContent:c.text}),el('p',{className:'row'},open));
  const next=el('a',{className:'link skipto',href:c.next?c.next[0]:c.own?'#backpack':i<5?`#site-${i+2}`:'#yours',textContent:c.next?c.next[1]:c.own?'Skip to the backpack':i<5?'Skip to the next site':'Skip ahead'});
  const side=i||c.own||innerWidth<=900, pin=el('div',{className:'pin w'},el('div',{className:'frame'},shot)); (side?txt.lastChild:pin).append(next);
  const art=el('article',{className:side?'case side':'case lead-case',id:c.own?c.id:`site-${i+1}`});
  if(side)pin.prepend(txt); else art.append(el('div',{className:'w'},txt));
  P.run=el('div',{className:'run'},pin); art.append(P.run); if(c.parts)parts(c,art); into.append(art);
  if(calm){Object.assign(v,{hidden:false,controls:true,preload:'none',poster:first.src,src:filmSrc(c.id)});shot.classList.add('still')}
  else{P.run.style.setProperty('--n',c.dist||DIST[c.id]);P.run.reel=P.reel=new Reel(c.id,cv,v);near.observe(P.run);pins.push(P)}
}
CASES.forEach((c,i)=>pinned(c,i,$('#cases'))); OWN.forEach((c,i)=>pinned(c,i,$('#own'))); MINE.forEach((c,i)=>pinned(c,i,$('#mine')));
{const {shot,btn}=film(filmSrc('kit'),'assets/after/kit.webp','Backpack portfolio, a tour','3/2');shot.append(btn);$('#kit-film').append(shot);
 parts({gain:'Give people something to turn, open and poke at, and they spend time with your product instead of skimming past it.',fits:'anything people want to hold: bags, shoes, furniture and gadgets',
   parts:[['three','Draws the bag, its straps and every buckle in 3D. Drag it and they swing.'],['esbuild','Packs the bag, the code and the controls into one script.'],['js','Handles the dragging, the pockets and the tour.']]},$('#kit-parts'))}
function drawPins(t){ // returns true while something is still settling
  const h=L.h, y=scrollY; let more=false;
  for(const p of pins){
    const top=p.top-y; if(top+p.high<-h*.2||top>h*1.2){p.mine=false;continue}
    if(p.mine&&Math.abs(y-p.at)>40)p.mine=false;
    if(!p.mine)p.set(clamp((top+h*.3)/(h*.75))*100);   // the old page is wiped away as the frame settles
    const lead=p.own?.05:.3, go=clamp((-top-h*lead)/(p.high-h-h*(lead+.15)));    // then the scroll drives the new one, top to bottom
    const step=t-(p.t||t-16); p.t=t; p.cur+=lenis?go-p.cur:(go-p.cur)*(1-Math.exp(-Math.min(step,50)/45)); // Lenis is already smooth; touch gets a little easing, the same at 60 and 120 Hz
    if(Math.abs(go-p.cur)<.0004)p.cur=go; else more=true;
    if(p.cur!==p.last){p.last=p.cur;p.thumb.style.transform=`translateY(${p.cur*p.slide}px)`}
    if(p.reel.show(p.cur,t))more=true;
  }
  return more;
}

/* ---------- viewer ---------- */
const V=$('#viewer'); let cur, mode='film', size='wide';
const KIT={id:'kit',kind:'A backpack you can open',url:'field-kit/index.html',framed:true,own:true,note:'A fictional designer and seven fictional projects. Drag to turn the bag.'};
function view(c,m){cur=c;mode=m;size='wide';$('#v-title').textContent=c.kind;$('#v-tab').href=c.url;$('#v-note').textContent=c.note??'My independent concept. The live demo shows the company\'s real name.';show();V.showModal();films.forEach(f=>f[0].sync())}
function show(){
  const b=$('#v-body'); b.className=mode==='live'?size:'';
  $('#v-mode').hidden=!cur.framed; $('#v-size').hidden=mode!=='live'||cur===KIT;
  $$('#v-mode button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.m===mode)); $$('#v-size button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===size));
  if(mode==='live'){ if(b.firstChild?.tagName!=='IFRAME'){b.dataset.wait='';b.replaceChildren(el('iframe',{src:cur.url,title:cur.kind+', live',referrerPolicy:'no-referrer',onload:()=>delete b.dataset.wait}))} }
  else {delete b.dataset.wait;b.replaceChildren(el('video',{src:filmSrc(cur.id),controls:true,autoplay:!calm,muted:true,loop:true,playsInline:true}))}
}
$('#v-mode').onclick=e=>{if(e.target.dataset.m){mode=e.target.dataset.m;show()}};
$('#v-size').onclick=e=>{if(e.target.dataset.s){size=e.target.dataset.s;show()}};
V.addEventListener('close',()=>{$('#v-body').replaceChildren();films.forEach(f=>f[0].sync())});
$('[data-open=kit]').onclick=()=>view(KIT,'live');

/* ---------- posters ---------- */
const track=$('#track'), gal=$('#posters'), vc=$('#visitor'), vg=vc.getContext('2d');
const src=(i,s='')=>`assets/posters/${String(i+1).padStart(2,'0')}${s}.webp`;
const walls=POSTERS.map(([n,w],i)=>{
  const c=el('canvas',{width:18,height:24}), s=el('span',{},el('img',{src:src(i),alt:`${n}. ${w}. Poster.`,loading:'lazy',decoding:'async',width:900,height:1200,sizes:'(max-width:900px) 84vw, 47svh',srcset:`${src(i,'-s')} 540w, ${src(i)} 900w`}));
  if(!calm)s.append(c);
  const b=el('button',{type:'button',className:'pst',onclick:()=>openPoster(i)},s); track.append(b);
  // a shuffled order for the pixels to disappear in
  const o=[...Array(432).keys()]; let seed=i*97+13; for(let k=431;k;k--){seed=(seed*1103515245+12345)&0x7fffffff;const j=seed%(k+1);[o[k],o[j]]=[o[j],o[k]]}
  return {b,c,g:c.getContext('2d'),o,last:-1};
});
const tabToPoster=e=>{ if(calm)return; const b=e.target.closest?.('.pst'); if(!b||!b.matches(':focus-visible'))return;
  gal.firstElementChild.scrollLeft=0; const x=b.offsetLeft+b.offsetWidth/2-innerWidth/2; scrollTo({top:gal.offsetTop+clamp(x,0,travel),behavior:'instant'})};
track.addEventListener('focusin',tabToPoster);
let travel=0;
function measure(){ // all layout reads happen here, never while scrolling
  const h=L.h=$('.stage').clientHeight, y=scrollY, top=e=>e.getBoundingClientRect().top+y; // 100svh, so a phone's address bar can't move things
  travel=Math.max(0,track.scrollWidth-document.documentElement.clientWidth); if(!calm){const g=travel+h+'px'; if(gal.style.height!==g)gal.style.height=g; gal.style.setProperty('--travel',-travel+'px')}
  L.end=Math.max(1,document.documentElement.scrollHeight-innerHeight); L.w=innerWidth; L.gal=top(gal);
  L.wide=(L.w-24<600?L.w-24:600)-61;
  L.names=named.map(s=>[top(s),s.dataset.name]);
  for(const p of pins){p.top=top(p.run);p.high=p.run.offsetHeight;p.slide=p.shot.clientHeight*.84-8}
  for(const w of walls){w.x=w.b.offsetLeft;w.w=w.b.offsetWidth}
  L.ok=true; sayW=0; walkKey=''; wake();
}
let gx=0, gMoved=-1e9, gDir=1, gKey='';
function drawGallery(t){
  const x=clamp(scrollY-L.gal,0,travel); if(Math.abs(x-gx)>.5){gDir=Math.sign(x-gx);gMoved=t;gx=x}
  if(!NATIVE)track.style.transform=`translate3d(${-x}px,0,0)`;
  for(const w of walls){
    const n=Math.round(clamp((L.w*.98-w.x+x)/(L.w*.34))*432); if(n===w.last&&w.wall===C['--mist'])continue;
    if(w.wall!==C['--mist']||w.last<0){w.last=0;w.wall=C['--mist'];w.g.fillStyle=w.wall;w.g.fillRect(0,0,18,24)}
    for(let k=w.last;k<n;k++)w.g.clearRect(w.o[k]%18,Math.floor(w.o[k]/18),1,1); for(let k=n;k<w.last;k++)w.g.fillRect(w.o[k]%18,Math.floor(w.o[k]/18),1,1); // only the pixels that changed
    w.last=n; w.c.style.visibility=n===432?'hidden':'';
  }
  const still=t-gMoved>260, away=still&&x>300, step=still?0:Math.floor(t/120)%4, blink=blinkAt(t), k=[away,step,blink,still||gDir].join();
  if(k!==gKey){gKey=k; vg.clearRect(0,0,65,156); me(vg,10,5,away?{back:1}:{step,look:still?0:gDir,blink})}
  return !still;
}
const P=$('#poster'); let pi=0;
function openPoster(i){pi=(i+POSTERS.length)%POSTERS.length;const [n,w]=POSTERS[pi];$('#p-img').src=src(pi);$('#p-img').alt=`${n}. ${w}. Poster.`;$('#p-title').textContent=n;$('#p-what').textContent=w+'. A made-up event.';if(!P.open){P.showModal();films.forEach(f=>f[0].sync())}}
$('#p-prev').onclick=()=>openPoster(pi-1); $('#p-next').onclick=()=>openPoster(pi+1);
P.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')openPoster(pi-1);if(e.key==='ArrowRight')openPoster(pi+1)});
const VARS=['--bg','--ink','--acc','--on','--mist'];
function paint(i){const r=document.documentElement.style;VARS.forEach((v,k)=>i==null?r.removeProperty(v):r.setProperty(v,POSTERS[i][k+2]));i==null?r.removeProperty('--loud'):r.setProperty('--loud','var(--mist)');$('#p-reset').hidden=i==null;$('meta[name=theme-color]').content=i==null?'#ffffff':POSTERS[i][2];tint();walkKey=gKey='';if(calm)frame(0,true);else wake()}
$('#p-paint').onclick=()=>{paint(pi);P.close();toast(`Painted in ${POSTERS[pi][0]}`)};
$('#p-reset').onclick=()=>{paint(null);P.close();toast('Back to the original colours')};
if(!('closedBy' in HTMLDialogElement.prototype)) for(const d of $$('dialog')){let out=false;const o=e=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
  d.addEventListener('pointerdown',e=>out=o(e));d.addEventListener('pointerup',e=>{if(out&&o(e))d.close()})}
P.addEventListener('close',()=>films.forEach(f=>f[0].sync()));

/* ---------- letter ---------- */
const F=$('#form'), msg=$('#msg'); let touched=false;
const KIND={new:['A new website','What do you do?',a=>`I need a new website${a?` for ${a}`:''}.`],old:['A redesign','Your site\'s address',a=>`I'd like to redesign my website${a?`: ${a}`:''}.`],poster:['Posters','What are they for?',a=>`I need posters${a?` for ${a}`:''}.`]};
function write(){const d=new FormData(F),[s,l,f]=KIND[d.get('kind')];$('#subject').textContent=s;$('#about-l').textContent=l;if(touched)return;
  const v=k=>d.get(k).trim();msg.value=`Hi SabariNath, I saw your portfolio. ${f(v('about'))}${v('budget')?` My budget is ${v('budget')}.`:''} Can we talk this week?${v('who')?`\n\n${v('who')}`:''}`}
const pick=k=>{F.kind.value=k;write()};
for(const a of $$('[data-pick]'))a.onclick=()=>pick(a.dataset.pick);
F.oninput=write; msg.oninput=()=>touched=msg.value.trim()!=='';
const wa=text=>`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
for(const a of $$('[data-wa]'))a.href=wa('Hi SabariNath, I saw your portfolio.');
F.onsubmit=e=>{e.preventDefault();open(wa(msg.value),'_blank','noopener')};   // the whole letter goes into the chat, ready to send
$('#mail').onclick=()=>{location.href=`mailto:${EMAIL}?subject=${encodeURIComponent($('#subject').textContent)}&body=${encodeURIComponent(msg.value)}`};
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText(msg.value);toast('Message copied')}catch{msg.focus();msg.select();toast('Press Ctrl or Cmd + C to copy')}};
write();

/* ---------- smooth scrolling ---------- */
/* Lenis smooths a mouse wheel or trackpad. Phones and tablets keep the browser's own touch scrolling, which is already
   the smoothest thing on the device, so they never download it. */
let lenis=null;
if(!calm&&matchMedia('(any-pointer:fine)').matches)document.head.append(el('script',{src:'assets/lenis.min.js',onload(){
  lenis=new Lenis({lerp:.12,smoothKeyboard:true,prevent:n=>n.tagName==='DIALOG'}); lenis.on('virtual-scroll',wake); wake()}}));
/* links inside the page: glide when it's near, jump most of the way when it's far */
addEventListener('click',e=>{const a=e.target.closest?.('a[href^="#"]'); if(!a||e.metaKey||e.ctrlKey||e.defaultPrevented)return; const to=$(a.getAttribute('href')); if(!to)return; e.preventDefault();
  const pad=to.id==='top'?1e9:to.matches('.head,.kit')?110:0, y=clamp(to.getBoundingClientRect().top+scrollY-pad,0,document.documentElement.scrollHeight-innerHeight), far=innerHeight*1.5, d=y-scrollY;
  const jump=v=>lenis?lenis.scrollTo(v,{immediate:true,force:true}):scrollTo({top:v,behavior:'instant'});
  if(calm)jump(y); else{ if(Math.abs(d)>far)jump(y-Math.sign(d)*far*.6); lenis?lenis.scrollTo(y,{duration:.9}):scrollTo({top:y,behavior:'smooth'}); wake() }
  history.replaceState(null,'',a.hash); to.tabIndex=-1; to.focus({preventScroll:true}) });

/* ---------- one loop, and it sleeps when nothing moves ---------- */
let raf=0, nap=0, last=0;
function wake(){ if(calm||!L.ok)return;   // nothing runs until everything has been measured once
  clearTimeout(nap); nap=0; raf||=requestAnimationFrame(frame) }
[mc,bc,cc,gal].forEach(e=>watch.observe(e));
function frame(t,once){
  raf=0; if(lenis){if(t-last>100)lenis.time=t-16; lenis.raf(t)} last=t; // moves the page first, then everything below follows in the same frame
  const hero=visible(mc), who=visible(bc), peek=visible(cc);
  drawNav(t); let more=t-moved<200||lenis?.isScrolling==='smooth';
  if(!calm&&drawPins(t))more=true;
  if(hero||once){drawMachine(t);more||=run>=0} if(who||once){drawBig(t);more||=t<wave||t-hop<420} if(peek||once)drawCensored(t);
  if(!calm&&visible(gal)&&drawGallery(t))more=true;
  if(!calm&&drawRigs(t))more=true;
  if(calm)return;
  if(more)raf||=requestAnimationFrame(frame);
  else if(!raf)nap=setTimeout(wake,hero||who||peek?90:1000);  // a slow tick for blinking and for eyes that follow you
}
Promise.all([img.decode(),pages.decode()]).then(()=>{
  shown=CASES.length-1; measure(); document.fonts.ready.then(measure);
  let mt; new ResizeObserver(()=>{clearTimeout(mt);mt=setTimeout(measure,60)}).observe(document.body); addEventListener('resize',()=>{clearTimeout(mt);mt=setTimeout(measure,120)});
  const g=$('#stamp').getContext('2d'); me(g,0,2,{});
  addEventListener('scroll',()=>calm?drawNav(5000):wake(),{passive:true});
  if(calm)frame(5000,true);
  else{wake();setTimeout(()=>{if(scrollY<200)pull()},900)}
});
