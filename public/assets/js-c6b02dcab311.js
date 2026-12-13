document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelector('.hp-expand-links');
  if (links && !links.querySelector('a[href="/about"], a[href="/about/"]')) {
    const about = document.createElement('a');
    about.href = '/about/';
    about.textContent = 'ABOUT';
    links.insertBefore(about, links.lastElementChild);
  }
  // Link directly to GitHub Pages directories, avoiding redirect-only navigation.
  document.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.href, location.href);
    if (url.origin === location.origin && ['/about', '/proyectos', '/style-guide'].includes(url.pathname)) {
      link.setAttribute('href', url.pathname + '/' + url.search + url.hash);
    }
  });
});
