const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

/* Suara 8-bit (WebAudio, tanpa file) */
let ctx,muted=false;
function beep(f,d=0.07,v=0.035){
  if(muted)return;
  try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();
  const o=ctx.createOscillator(),g=ctx.createGain();o.type='square';o.frequency.value=f;
  g.gain.setValueAtTime(v,ctx.currentTime);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+d);
  o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+d);}catch(e){}
}
const blip=()=>beep(440),coin=()=>{beep(988,.07);setTimeout(()=>beep(1319,.18),70)};
document.addEventListener('mouseover',e=>{if(e.target.closest('button,.quests li'))blip()});
document.addEventListener('click',e=>{if(e.target.closest('button,.quests li'))coin()});
$('#mute').onclick=function(){muted=!muted;this.textContent=muted?'🔇':'⚙️';this.setAttribute('aria-label',muted?'Suara mati':'Suara aktif')};

/* Dialog typewriter */
let tw;
function say(t){const el=$('#say');clearInterval(tw);el.textContent='';let i=0;
  tw=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length)clearInterval(tw)},22)}
say('Welcome to my portfolio! Let’s explore my journey together!');

/* Peta: klik lokasi -> karakter berjalan */
$$('.loc').forEach(b=>b.addEventListener('click',()=>{
  $$('.loc').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  const h=$('#hero');h.style.left=b.style.left;h.style.top=(parseFloat(b.style.top)-14)+'%';
  say(b.dataset.m)}));

/* Navigasi header */
$$('#nav button').forEach(b=>b.addEventListener('click',()=>{
  $$('#nav button').forEach(x=>x.classList.remove('on'));b.classList.add('on');
  $$('.page').forEach(p=>p.classList.toggle('on',p.id===b.dataset.p));}));

/* Tab mobile */
function setTab(id){$$('.col').forEach(c=>c.classList.toggle('on',c.id===id));
  $$('#tabs button').forEach(x=>x.classList.toggle('on',x.dataset.c===id))}
$$('#tabs button').forEach(b=>b.addEventListener('click',()=>setTab(b.dataset.c)));
const mq=matchMedia('(max-width:980px)');
mq.addEventListener('change',()=>{ if(!mq.matches)$$('.col').forEach(c=>c.classList.add('on')); else setTab('c-map')});
if(!mq.matches)$$('.col').forEach(c=>c.classList.add('on'));

/* Quest toggle */
$$('#questlist li').forEach(li=>li.addEventListener('click',()=>li.classList.toggle('done')));

/* Modal biodata */
const m=$('#modal');
$('#bioBtn').onclick=()=>m.classList.add('open');
$('#closeBio').onclick=()=>m.classList.remove('open');
m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')});
addEventListener('keydown',e=>{if(e.key==='Escape')m.classList.remove('open')});