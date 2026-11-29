/* Mark the current section, including nested work and journal pages. */
document.addEventListener('DOMContentLoaded', () => {
  const links = document.querySelectorAll('.masthead__nav a');
  const current = location.pathname.replace(/index\.html$/, '').replace(/\/$/, '');
  links.forEach(link => {
    const target = new URL(link.href).pathname.replace(/\/$/, '');
    if (current === target) link.setAttribute('aria-current', 'page');
    else if (current.startsWith(target + '/') || (link.getAttribute('href') === 'obras/' && current.includes('/colecciones/'))) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
});
