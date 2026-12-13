
document.addEventListener('DOMContentLoaded',()=>{
const menu=document.querySelector('.mobile-site-menu');if(!menu)return;
menu.querySelector('.mobile-menu-brand').textContent='alejandro.';
menu.querySelector('.mobile-menu-note').innerHTML='<a href="/" style="color:inherit;text-decoration:none;display:inline-flex;min-height:44px;align-items:center">VOLVER AL INICIO</a>';const nav=menu.querySelector('nav');nav.innerHTML='<a class="mobile-menu-projects" href="/proyectos/"><small>01 / EL TRABAJO</small><strong>Proyectos</strong><span>Ideas que toman forma.</span></a><a href="/about/"><small>02 / LA MIRADA</small><strong>About</strong></a><div class="mobile-menu-clock"><small>GUATEMALA<br>UTC −6</small><time aria-label="Hora en Ciudad de Guatemala"></time></div><a class="mobile-menu-contact" href="mailto:contact@alejandro-torres.com"><small>03 / CONTACTO</small><strong>Contacto</strong><span>contact@alejandro-torres.com</span></a>';
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu.querySelector('.mobile-menu-close').click()});
const tick=()=>{menu.querySelector('time').textContent=new Intl.DateTimeFormat('es-HN',{timeZone:'America/Guatemala',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date())};tick();setInterval(tick,60000);
});
