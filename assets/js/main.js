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

/* Accessible artwork viewer: only unlinked photographs in individual artwork pages. */
document.addEventListener('DOMContentLoaded', () => {
  if (!/\/obras\/(umbral|habitar)\/(?:index\.html)?$/.test(location.pathname) || !window.HTMLDialogElement) return;
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label','Vista ampliada de la obra');
  dialog.style.cssText='max-width:96vw;max-height:96vh;width:max-content;padding:12px;border:0;background:#f4f1eb;color:#232323';
  const close = document.createElement('button');
  close.type='button'; close.textContent='Cerrar ×'; close.style.cssText='display:block;margin:0 0 8px auto;padding:10px;cursor:pointer';
  const photo=document.createElement('img');photo.style.cssText='display:block;max-width:90vw;max-height:80vh;width:auto;height:auto;object-fit:contain';
  dialog.append(close,photo);document.body.append(dialog);
  let opener;
  close.addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  dialog.addEventListener('close',()=>opener?.focus());
  document.querySelectorAll('.sequence figure img').forEach(img=>{
    if(img.closest('a,button'))return;
    const button=document.createElement('button');button.type='button';button.setAttribute('aria-label','Ampliar: '+img.alt);button.style.cssText='display:block;width:100%;border:0;padding:0;background:transparent;cursor:zoom-in';
    img.before(button);button.append(img);
    button.addEventListener('click',()=>{opener=button;photo.src=img.currentSrc||img.src;photo.alt=img.alt;dialog.showModal();close.focus()});
  });
});
