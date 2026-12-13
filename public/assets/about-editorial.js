(() => {
  const init = () => {
    const root = document.querySelector('.ae');
    if (!root) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const ease = 'cubic-bezier(.22,.68,0,1)';
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (!reduced.matches) entry.target.animate([{opacity:.15,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:ease});
      reveal.unobserve(entry.target);
    }),{threshold:.12});
    root.querySelectorAll('[data-reveal]').forEach(el => reveal.observe(el));
    root.querySelectorAll('.ae-detail').forEach(detail => {
      const summary = detail.querySelector('summary'), label = detail.querySelector('.ae-detail-state');
      let animation, targetOpen = detail.open;
      summary.addEventListener('click', event => {
        if (reduced.matches) return;
        event.preventDefault();
        const start = detail.getBoundingClientRect().height;
        targetOpen = !targetOpen;
        if (animation) animation.cancel();
        detail.style.height = '';
        detail.open = true;
        const end = targetOpen ? detail.getBoundingClientRect().height : summary.getBoundingClientRect().height + 1;
        label.textContent = targetOpen ? 'Cerrar' : 'Leer';
        animation = detail.animate([{height:start+'px'},{height:end+'px'}],{duration:360,easing:ease});
        animation.onfinish = () => { detail.open = targetOpen; animation = null; };
      });
      detail.addEventListener('toggle', () => { if (!animation) {targetOpen = detail.open; label.textContent = detail.open ? 'Cerrar' : 'Leer';} });
    });
    const indexLinks = [...root.querySelectorAll('.ae-index a')];
    const sections = indexLinks.map(a => root.querySelector(a.getAttribute('href')));
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) indexLinks.forEach(a => {
        if (a.hash === '#'+entry.target.id) a.setAttribute('aria-current','location');
        else a.removeAttribute('aria-current');
      });
    }),{rootMargin:'-10% 0px -55% 0px',threshold:0});
    sections.forEach(section => observer.observe(section));
    const ticker = root.querySelector('.ab-ticker'), track = ticker.querySelector('.ab-ticker-track'), toggle = ticker.querySelector('button');
    let paused = false, frame;
    const rate = target => {
      cancelAnimationFrame(frame);
      const animation = track.getAnimations()[0];
      if (!animation || reduced.matches) return;
      const initial = animation.playbackRate, start = performance.now();
      const step = time => { const t = Math.min((time-start)/360,1); animation.playbackRate = initial+(target-initial)*(1-Math.pow(1-t,3)); if(t<1) frame=requestAnimationFrame(step); };
      frame = requestAnimationFrame(step);
    };
    toggle.addEventListener('click', () => {
      paused = !paused; rate(paused?0:1);
      toggle.textContent = paused?'REANUDAR':'PAUSAR'; toggle.setAttribute('aria-label',paused?'Reanudar movimiento':'Pausar movimiento'); toggle.setAttribute('aria-pressed',String(paused));
    });
    reduced.addEventListener('change', () => {cancelAnimationFrame(frame); root.getAnimations({subtree:true}).filter(a=>a.effect?.target!==track).forEach(a=>a.finish());});
  };
  if (document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
})();
