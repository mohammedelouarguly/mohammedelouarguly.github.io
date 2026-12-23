if(['#travaux','#projets','#istudiant','#sdk','#lorenzaccio','#supernova'].includes(location.hash))location.replace('projets.html'+(location.hash==='#projets'?'':location.hash));
const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',()=> {nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');}));
const sections = ['accueil','parcours','competences'].map(id=>document.getElementById(id));
const navLinks = [...nav.querySelectorAll('a')];
function setActive(){
  let current = sections[0].id;
  for (const section of sections) if(section.getBoundingClientRect().top <= 155) current=section.id;
  navLinks.forEach(link=> {const active = link.hash === '#'+current; link.classList.toggle('active',active); if(active)link.setAttribute('aria-current','location'); else link.removeAttribute('aria-current');});
}
window.addEventListener('scroll',setActive,{passive:true});setActive();
document.getElementById('copy-profile').addEventListener('click',async()=>{
  const info="Mohammed El Ouarguly — Étudiant ingénieur en informatique (IATIC3), ISTY–UVSQ. Créateur et chef de projet d’iStudiant. Ancien étudiant en CPGE MP2I/MPI au lycée Kastler. Intérêt pour le data engineering ; recherche d'alternance à partir de septembre 2027.";
  const status=document.getElementById('copy-status');
  try{await navigator.clipboard.writeText(info);status.textContent="Présentation copiée.";}catch{status.textContent="Copie non disponible dans ce navigateur.";}
});

// Animations natives, désactivées si le visiteur préfère réduire les mouvements.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const select = selector => document.querySelector(selector);
function updateProgress(){
  const length = document.documentElement.scrollHeight - innerHeight;
  select('.header').style.setProperty('--progress', Math.min(1,scrollY/Math.max(1,length)));
}
window.addEventListener('scroll',updateProgress,{passive:true});
window.addEventListener('resize',updateProgress);
updateProgress();
function reveal(el,delay=0){
  if(reduced.matches || !el.animate) return;
  el.animate([{opacity:0,translate:'0 24px',filter:'blur(5px)'},{opacity:1,translate:'0 0',filter:'blur(0px)'}],
    {duration:680,delay,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'});
}
document.querySelectorAll('.hero-content > *, .hero-art').forEach((el,i)=>reveal(el,i*75));
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
    entries.filter(e=>e.isIntersecting).forEach(({target},i)=>{
      reveal(target,i*75);
      observer.unobserve(target);
    });
  },{threshold:.08});
  document.querySelectorAll('.studies article,.feature,.section-heading,.journey-card,.direction,.skill,.project,.contact-card').forEach(el=>observer.observe(el));
}
const terminal=select('.terminal');
if(!reduced.matches && terminal.animate){
  select('.terminal pre').animate([{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],{delay:420,duration:950,easing:'steps(13,end)',fill:'backwards'});
  const output=select('.terminal-output .str');
  output.style.display='inline-block';
  output.animate([{clipPath:'inset(0 100% 0 0)'},{clipPath:'inset(0 0% 0 0)'}],{delay:1400,duration:680,easing:'steps(16,end)',fill:'backwards'});
}
document.querySelectorAll('.terminal,.skill,.journey-card,.project').forEach(el=>{
  el.addEventListener('pointermove',e=>{
    if(reduced.matches || e.pointerType==='touch')return;
    const r=el.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    el.style.setProperty('--mx',x+'px');
    el.style.setProperty('--my',y+'px');
    el.style.setProperty('--x',(0.5-y/r.height)*7+'deg');
    el.style.setProperty('--y',(x/r.width-0.5)*9+'deg');
  });
  el.addEventListener('pointerleave',()=>['--x','--y'].forEach(k=>el.style.removeProperty(k)));
});

// Orbites de particules autour du terminal.
const canvas=select('.hero-art canvas'), ctx=canvas.getContext('2d');
let frame,visible=true,lastPaint=-100;
function drawOrbit(time){
  if(!visible || document.hidden || !ctx)return;
  if(!reduced.matches)frame=requestAnimationFrame(drawOrbit);
  if(time-lastPaint<32 && !reduced.matches)return;
  lastPaint=time;
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(devicePixelRatio,2);
  if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
    canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  }
  ctx.setTransform(d,0,0,d,0,0);
  ctx.clearRect(0,0,w,h);
  for(let j=0;j<4;j++){
    ctx.beginPath();
    for(let i=0;i<=144;i++){
      const a=i*Math.PI/72+time*.00012*(j%2?1:-1);
      const radius=.45+.012*j+.038*Math.cos(4*a+time*.00055+j*.42);
      const x=w*(.5+radius*Math.cos(a)),y=h*(.5+radius*Math.sin(a));
      ctx.lineTo(x,y);
      if(i%3===0){
        ctx.fillStyle=i%12?'#99baff91':'#84ffde';
        ctx.fillRect(x-1,y-1,i%12?1.4:2.6,i%12?1.4:2.6);
      }
    }
    ctx.strokeStyle='rgba(120,165,255,.19)';ctx.stroke();
  }
}
function restartOrbit(){cancelAnimationFrame(frame);lastPaint=-100;drawOrbit(performance.now());}
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{visible=e.isIntersecting;restartOrbit();}).observe(canvas);
document.addEventListener('visibilitychange',restartOrbit);
reduced.addEventListener('change',restartOrbit);
window.addEventListener('resize',restartOrbit);
restartOrbit();
