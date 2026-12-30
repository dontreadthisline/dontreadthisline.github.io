import { mount } from './renderer';
const stage=document.querySelector<HTMLElement>('.gallery .stage')!;
const art=mount(stage);
const links=[...document.querySelectorAll<HTMLAnchorElement>('[data-key]')];
const labels=[...document.querySelectorAll<HTMLElement>('[data-exhibit]')];
let current=-1;
let hoverTimer:number|undefined;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');

function select(index:number) {
  clearTimeout(hoverTimer);
  const next=(index+links.length)%links.length;
  if(next===current) return;
  const key=links[next].dataset.key!;
  links.forEach((link,i)=>{
    if(i===next) link.setAttribute('aria-current','true');
    else link.removeAttribute('aria-current');
    labels[i].hidden=i!==next;
  });
  stage.getAnimations().forEach(animation=>animation.cancel());
  labels[next].getAnimations().forEach(animation=>animation.cancel());
  art.show(key);
  if(current>=0 && !reduced.matches) {
    stage.animate([{opacity:0},{opacity:1}],{duration:360});
    labels[next].animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:260});
  }
  current=next;
  history.replaceState(null,'',next?'#'+key:location.pathname);
}
links.forEach((link,i)=>{
  // Avoid rebuilding intermediate sculptures when crossing the whole index.
  link.onpointerenter=e=>{
    if(e.pointerType!=='mouse' || e.buttons) return;
    clearTimeout(hoverTimer);
    hoverTimer=window.setTimeout(()=>select(i),90);
  };
  link.onpointerleave=()=>clearTimeout(hoverTimer);
  link.onclick=e=>{
    if(e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    select(i);
  };
});
document.querySelectorAll<HTMLButtonElement>('[data-step]').forEach(btn=>{
  btn.onclick=()=>select(current+Number(btn.dataset.step));
});
window.addEventListener('keydown',e=>{
  if(e.altKey || e.ctrlKey || e.metaKey) return;
  if(e.key==='ArrowLeft') select(current-1);
  if(e.key==='ArrowRight') select(current+1);
});
let lastWheel=0;
window.addEventListener('wheel',e=>{
  if(e.ctrlKey || innerHeight<650 || Math.abs(e.deltaY)<12) return;
  const now=performance.now();
  if(now-lastWheel>550) select(current+Math.sign(e.deltaY));
  lastWheel=now;
},{passive:true});
function fromHash(){select(Math.max(0,links.findIndex(link=>link.dataset.key===location.hash.slice(1))))}
window.addEventListener('hashchange',fromHash);
fromHash();
