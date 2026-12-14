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


document.addEventListener('DOMContentLoaded',()=>{
 if(!/\/obras\/(umbral|habitar)(?:\/index\.html|\/)?$/.test(location.pathname))return;
 document.querySelectorAll('.sequence figure img').forEach(img=>{
 if(img.closest('a,button'))return;
 const link=document.createElement('a');link.href=img.currentSrc||img.src;link.style.display='block';link.setAttribute('aria-label','Ampliar: '+img.alt);img.before(link);link.append(img);
 const hint=document.createElement('span');hint.textContent='Ampliar imagen +';hint.style.cssText='display:block;text-align:right;font-size:15px;padding:8px 0';link.append(hint);
 link.addEventListener('click',e=>{
 if(!window.HTMLDialogElement||!HTMLDialogElement.prototype.showModal)return;
 e.preventDefault();
 const d=document.createElement('dialog');d.setAttribute('aria-label','Imagen ampliada');d.style.cssText='position:fixed;inset:0;margin:0;width:100%;height:100vh;height:100svh;display:flex;flex-direction:column;max-width:none;max-height:none;padding:0;border:0;background:#171717;color:white;box-sizing:border-box';
 const bar=document.createElement('div');bar.style.cssText='display:flex;gap:8px;align-items:center;justify-content:center;padding:8px;flex-wrap:wrap';
 const area=document.createElement('div');area.style.cssText='overflow:auto;width:100%;flex:1;min-height:0;touch-action:pan-x pan-y';
 const photo=document.createElement('img');photo.src=img.currentSrc||img.src;photo.alt=img.alt;photo.style.cssText='display:block;max-width:none;height:auto;margin:auto';
 let zoom=1;const render=()=>{photo.style.width=(Math.min(area.clientWidth, area.clientHeight * (img.naturalWidth / img.naturalHeight || 1))*zoom)+'px';}; 
 // Pinch zoom anchored at the midpoint of the two fingers.
 let pinch=null;
 const midpoint=(t)=>({x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2});
 const distance=(t)=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 area.addEventListener('touchstart',e=>{
   if(e.touches.length!==2)return;
   e.preventDefault();
   const m=midpoint(e.touches), rect=photo.getBoundingClientRect();
   pinch={distance:Math.max(1,distance(e.touches)),zoom,x:(m.x-rect.left)/Math.max(1,rect.width),y:(m.y-rect.top)/Math.max(1,rect.height)};
 },{passive:false});
 area.addEventListener('touchmove',e=>{
   if(!pinch||e.touches.length!==2)return;
   e.preventDefault();
   const m=midpoint(e.touches);
   zoom=Math.max(1,Math.min(5,pinch.zoom*distance(e.touches)/pinch.distance));
   render();
   const rect=photo.getBoundingClientRect();
   area.scrollLeft+=rect.left+pinch.x*rect.width-m.x;
   area.scrollTop+=rect.top+pinch.y*rect.height-m.y;
 },{passive:false});
 const endPinch=e=>{if(e.touches.length<2)pinch=null;};
 area.addEventListener('touchend',endPinch);
 area.addEventListener('touchcancel',()=>{pinch=null;});
 const button=(label,fn)=>{const b=document.createElement('button');b.type='button';b.textContent=label;b.style.cssText='min-height:44px;padding:8px 14px;background:white;color:#222;border:0;border-radius:0;white-space:nowrap';b.addEventListener('click',fn);bar.append(b);return b};
 button('−',()=>{zoom=Math.max(1,zoom-.5);render()});button('+',()=>{zoom=Math.min(5,zoom+.5);render()});button('Ajustar',()=>{zoom=1;render()});button('Cerrar ×',()=>d.close());
 area.append(photo);d.append(bar,area);document.body.append(d);d.addEventListener('close',()=>{d.remove();link.focus()});d.showModal();render(); const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(render) : null; if(observer){observer.observe(area);d.addEventListener('close',()=>observer.disconnect(),{once:true});}
 });
 });
});

/* Instagram-style temporary pinch on the artwork itself, without page zoom. */
document.addEventListener('DOMContentLoaded',()=>{
 document.querySelectorAll('img[src*="/obras/"], .plate img, .sequence figure img, .work img').forEach(img=>{
  img.style.touchAction='pan-y';
  let state=null, overlay=null, suppressUntil=0;
  const mid=t=>({x:(t[0].clientX+t[1].clientX)/2,y:(t[0].clientY+t[1].clientY)/2});
  const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  const end=()=>{if(!state)return;state=null;overlay?.remove();overlay=null;suppressUntil=performance.now()+350;};
  img.addEventListener('touchstart',e=>{
   if(e.touches.length!==2)return;
   e.preventDefault();
   const rect=img.getBoundingClientRect(), m=mid(e.touches);
   state={m,d:Math.max(1,dist(e.touches)),rect};
   overlay=img.cloneNode(false);overlay.removeAttribute('id');overlay.removeAttribute('loading');overlay.src=img.currentSrc||img.src;overlay.setAttribute('aria-hidden','true');
   Object.assign(overlay.style,{position:'fixed',left:rect.left+'px',top:rect.top+'px',width:rect.width+'px',height:rect.height+'px',maxWidth:'none',margin:'0',zIndex:'2147483647',pointerEvents:'none',transformOrigin:(m.x-rect.left)+'px '+(m.y-rect.top)+'px',willChange:'transform',filter:getComputedStyle(img).filter});
   document.body.append(overlay);
  },{passive:false});
  img.addEventListener('touchmove',e=>{
   if(!state||e.touches.length!==2)return;
   e.preventDefault();const m=mid(e.touches),s=Math.max(1,Math.min(5,dist(e.touches)/state.d));
   overlay.style.transform='translate3d('+(m.x-state.m.x)+'px,'+(m.y-state.m.y)+'px,0) scale('+s+')';
  },{passive:false});
  img.addEventListener('touchend',e=>{if(e.touches.length<2)end();});
  img.addEventListener('touchcancel',end);
  img.addEventListener('click',e=>{if(performance.now()<suppressUntil){e.preventDefault();e.stopPropagation();}},true);
 });
});
