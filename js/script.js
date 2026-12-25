/* Navegación, fondo y saludo. Sin dependencias externas. */
const menu=document.querySelector('#menu');
const desktopHeader=matchMedia('(min-width: 1024px)');
desktopHeader.addEventListener('change',()=>{menu.open=false;});
menu.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>menu.open=false));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
document.addEventListener('click',e=>{if(menu.open&&!menu.contains(e.target))menu.open=false;});
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const video=document.querySelector('.hero video'), pause=document.querySelector('#pause-video');
let userPaused=false;
function playBackground(){if(reduced.matches||userPaused)return;if(!video.src)video.src=video.dataset.src;video.play().then(()=>{pause.hidden=false;pause.textContent='Pausar fondo';}).catch(()=>{});}
if('IntersectionObserver' in window){new IntersectionObserver(([entry])=>{if(entry.isIntersecting)playBackground();else video.pause();}).observe(video);}else playBackground();
pause.addEventListener('click',()=>{if(video.paused){userPaused=false;playBackground();}else{userPaused=true;video.pause();pause.textContent='Reproducir fondo';}});
const mascot=document.querySelector('#ciclo-img');let timer,active=false;
function rest(){clearTimeout(timer);mascot.src='./images/ciclo/reposo.webp';active=false;}
function wave(){if(reduced.matches||active)return;active=true;mascot.src='./images/ciclo/saludo.webp';timer=setTimeout(rest,1700);}
window.addEventListener('load',()=>{let seen=false;try{seen=sessionStorage.getItem('ciclo-saludo')==='1';if(!seen)sessionStorage.setItem('ciclo-saludo','1');}catch{}if(!seen)setTimeout(wave,450);});
document.querySelector('#ciclo-link').addEventListener('pointerenter',wave);reduced.addEventListener('change',()=>{if(reduced.matches){rest();video.pause();pause.hidden=true;}else playBackground();});
