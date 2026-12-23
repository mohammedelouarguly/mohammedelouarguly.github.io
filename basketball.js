const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',()=> {nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');}));
const gallery=document.querySelector('.photos'), viewer=document.querySelector('dialog');
const photos=[
[986,159,308,412,'Maillot numéro 4, ballon en main'],
[675,159,308,412,'Duel sous le panier'],
[363,159,308,412,'Portrait en rouge et noir'],
[363,574,308,409,'Affiche Mawahib'],
[675,574,308,332,'Finition au cercle en noir et blanc'],
[986,574,308,409,'Sélection au camp de basketball']];
let current=0;
function display(el,i){
 const [x,y,w,h,alt]=photos[i];
 el.style.backgroundSize=1642/w*100+'% '+985/h*100+'%';
 el.style.backgroundPosition=x/(1642-w)*100+'% '+y/(985-h)*100+'%';
 el.style.aspectRatio=w+'/'+h;
 el.setAttribute('aria-label',alt);
}
function show(i){
 current=(i+photos.length)%photos.length;
 display(viewer.querySelector('.shot'),current);
 viewer.querySelector('span').textContent=(current+1)+' / '+photos.length;
 if(!viewer.open)viewer.showModal();
}
photos.forEach((p,i)=>{
 const b=document.createElement('button');b.className='shot';display(b,i);
 b.onclick=()=>show(i);gallery.append(b);
});
const [closePhoto,prevPhoto,nextPhoto]=viewer.querySelectorAll('button');
closePhoto.onclick=()=>viewer.close();
prevPhoto.onclick=()=>show(current-1);
nextPhoto.onclick=()=>show(current+1);
viewer.onkeydown=e=>{if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)};
