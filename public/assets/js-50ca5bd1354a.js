document.addEventListener('DOMContentLoaded',()=>{
const feed=document.querySelector('.hp-feed'),grid=feed.querySelector('.hp-masonry'),editorial=document.createElement('section');editorial.className='hp-editorial';editorial.setAttribute('aria-label','Notas de dirección creativa');grid.after(editorial);grid.querySelectorAll('.hp-note-card').forEach(e=>editorial.append(e));
const footer=document.querySelector('.hp-footer-bottom');footer.replaceChildren();
const signature=document.createElement('span');signature.className='hp-footer-signature';signature.textContent='© 2026 ALEJANDRO TORRES';
const links=document.createElement('nav');links.className='hp-footer-links';links.setAttribute('aria-label','Enlaces del pie de página');links.innerHTML='<a href="mailto:contact@alejandro-torres.com">CONTACTO ↗</a><a href="/style-guide">GUÍA DE ESTILO ↗</a>';footer.append(signature,links);
});