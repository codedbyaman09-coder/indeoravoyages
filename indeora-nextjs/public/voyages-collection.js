(()=>{
 const track=document.querySelector('.voyage-carousel');if(!track)return;
 const previous=document.querySelector('[data-voyage-scroll="previous"]');const next=document.querySelector('[data-voyage-scroll="next"]');const position=document.querySelector('.voyage-carousel-position');
 const cards=()=>[...track.querySelectorAll('.page-card:not([hidden])')];
 function update(){document.querySelector('.filter-status').textContent='Nos voyages personnalisés pour vous';const visible=cards();const box=track.getBoundingClientRect();let index=0;let closest=Infinity;visible.forEach((card,i)=>{const distance=Math.abs(card.getBoundingClientRect().left-box.left);if(distance<closest){closest=distance;index=i;}});previous.disabled=track.scrollLeft<=2;next.disabled=track.scrollLeft>=track.scrollWidth-track.clientWidth-2;position.textContent=String(visible.length?index+1:0).padStart(2,'0')+' / '+String(visible.length).padStart(2,'0');}
 function move(direction){const first=cards()[0];if(!first)return;const gap=parseFloat(getComputedStyle(track).gap)||24;track.scrollBy({left:direction*(first.getBoundingClientRect().width+gap),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});}
 previous.addEventListener('click',()=>move(-1));next.addEventListener('click',()=>move(1));
 let scheduled=false;track.addEventListener('scroll',()=>{if(scheduled)return;scheduled=true;requestAnimationFrame(()=>{scheduled=false;update();});},{passive:true});
 track.addEventListener('keydown',event=>{if(event.target!==track)return;if(event.key==='ArrowRight'||event.key==='ArrowLeft'){event.preventDefault();move(event.key==='ArrowRight'?1:-1);}});
 document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{queueMicrotask(()=>{track.scrollLeft=0;update();});}));
 new ResizeObserver(update).observe(track);update();
})();
