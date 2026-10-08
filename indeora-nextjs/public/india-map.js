(()=>{
 function init(){
  document.querySelectorAll('.india-map-stage:not([data-map-ready])').forEach(stage=>{
   stage.dataset.mapReady='true';const tip=stage.querySelector('.india-map-tooltip');const label=tip.querySelector('span');
   function show(link,x,y){
    label.textContent=link.dataset.mapName;tip.classList.add('is-visible');
    const box=stage.getBoundingClientRect();const w=tip.offsetWidth;const hh=tip.offsetHeight;
    tip.style.left=Math.max(8,Math.min(box.width-w-8,x-box.left-w/2))+'px';
    tip.style.top=Math.max(8,Math.min(box.height-hh-8,y-box.top-hh-15))+'px';
   }
   stage.querySelectorAll('a[data-map-name]').forEach(link=>{
    link.addEventListener('pointermove',e=>{if(e.pointerType!=='touch')show(link,e.clientX,e.clientY)});
    link.addEventListener('pointerleave',()=>tip.classList.remove('is-visible'));
    link.addEventListener('focus',()=>{const b=link.getBoundingClientRect();show(link,b.left+b.width/2,b.top+b.height/2)});
    link.addEventListener('blur',()=>tip.classList.remove('is-visible'));
   });
  });
 }
 init();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);
 new MutationObserver(init).observe(document.body,{childList:true,subtree:true});
})();
