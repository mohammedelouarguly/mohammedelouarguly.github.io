const menu = document.querySelector('.nav-toggle');
const nav = document.querySelector('nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click',()=> {nav.classList.remove('open'); menu.setAttribute('aria-expanded','false');}));
const filters = document.querySelectorAll('.filter');
filters.forEach(btn=>btn.addEventListener('click',()=>{
  filters.forEach(b=>{b.classList.toggle('active',b===btn); b.setAttribute('aria-pressed',String(b===btn));});
  document.querySelectorAll('.project').forEach(p=>{p.hidden = btn.dataset.filter!=='all' && p.dataset.category!==btn.dataset.filter;});
}));
const content = {
 algo:{category:"ALGORITHMIQUE · TD",title:"Récursivité et complexité",description:"Travaux sur les listes chaînées, les algorithmes récursifs et la comparaison de leurs coûts en temps.",list:["Parcours récursif d’une liste et calcul d’une somme","Recherche et comptage d’occurrences","Analyse des récurrences et des bornes O, Θ et Ω","Principe de la méthode diviser pour régner"],example:"Exemple de récurrence :\nT(n) = 2T(n/2) + n\nPour n puissance de 2 : T(n) ∈ Θ(n log n)"},
 memory:{category:"SYSTÈMES · TP",title:"Débogage mémoire en C",description:"Travaux pratiques sur les erreurs mémoire et l’usage d’outils d’analyse pour comprendre le comportement des programmes.",list:["Compilation de programmes C","Analyse des accès mémoire invalides","Repérage des fuites et gestion des allocations","Correction et vérification avec Valgrind"],example:"Exemple de commande :\ngcc -g programme.c -o programme\nvalgrind --leak-check=full ./programme"},
 network:{category:"RÉSEAUX · TP",title:"Adressage et sous-réseaux IPv4",description:"Exercices d’adressage IP et compréhension du découpage d’un réseau en sous-réseaux.",list:["Conversion entre binaire et décimal","Calcul du masque et de l’adresse réseau","Identification des adresses hôtes et de diffusion","Simulation de topologies avec Packet Tracer"],example:"Exemple : 192.168.1.42/24\nMasque : 255.255.255.0\nRéseau : 192.168.1.0\nDiffusion : 192.168.1.255"}
};
const dialog = document.getElementById('project-dialog');
document.querySelectorAll('.detail-button').forEach(btn=>btn.addEventListener('click',()=>{
  const data=content[btn.dataset.project]; document.getElementById('dialog-category').textContent=data.category; document.getElementById('dialog-title').textContent=data.title; document.getElementById('dialog-description').textContent=data.description;
  const ul=document.getElementById('dialog-list'); ul.replaceChildren(...data.list.map(s=>{const li=document.createElement('li');li.textContent=s;return li;}));
  document.getElementById('dialog-example').textContent=data.example; dialog.showModal();
}));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});

const links=document.querySelectorAll('.jump a');
function highlight(){
 const active=Array.from(links).find(a=>a.hash===location.hash);
 links.forEach(a=>a.classList.toggle('chosen',a===active));
}
window.addEventListener('hashchange',highlight);
highlight();
