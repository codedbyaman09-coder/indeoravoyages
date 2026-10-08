/* Native scrolling drives the pinned sequence. No wheel/touch interception. */
(()=>{
 'use strict';
 const story=document.querySelector('.team-scroll-story');
 if(!story)return;
 const stage=story.querySelector('.team-story-stage');
 const panels=Array.from(story.querySelectorAll('.team-story-panel'));
 const dots=Array.from(story.querySelectorAll('.team-story-progress span'));
 const nav=document.querySelector('.refined-nav');
 const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
 let enabled=false,frame=0,step=0,top=0,height=0;
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 function reset(){
  enabled=false;story.classList.remove('is-pinned');
  panels.forEach(p=>{p.style.opacity='';p.style.transform='';p.classList.remove('is-visible','is-current');p.removeAttribute('inert');p.removeAttribute('aria-hidden');const im=p.querySelector('.team-panel-image img');if(im)im.style.transform='';});
 }
 function configure(){
  reset();
  const navStyle=nav?getComputedStyle(nav):null;
  top=nav&&navStyle&&['fixed','sticky'].includes(navStyle.position)?Math.ceil(nav.getBoundingClientRect().height):0;
  height=Math.floor(window.innerHeight-top);
  if(motion.matches||height<540)return;
  step=height*1.35;
  story.style.setProperty('--story-top',top+'px');
  story.style.setProperty('--story-height',height+'px');
  story.style.setProperty('--story-length',(height+step*(panels.length-1))+'px');
  story.classList.add('is-pinned');
  // Long text / zoomed text uses normal flow so that no content can be clipped.
  const fits=panels.every(p=>{const style=getComputedStyle(p);const available=height-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom);const copy=p.querySelector('.team-panel-copy');const pic=p.querySelector('.team-panel-image');const stacked=pic&&getComputedStyle(p).gridTemplateColumns.split(' ').length===1;const need=stacked?copy.scrollHeight+pic.offsetHeight+parseFloat(style.rowGap||0):Math.max(copy.scrollHeight,pic?pic.offsetHeight:0);return need<=available+1;});
  if(!fits){reset();return;}
  enabled=true;render();
 }
 function render(){
  frame=0;if(!enabled)return;
  const progress=clamp((top-story.getBoundingClientRect().top)/step,0,panels.length-1);
  const index=Math.floor(progress),fraction=progress-index;
  // A generous reading pause, followed by a controlled transition.
  const mix=clamp((fraction-.5)/.4,0,1);
  const eased=mix*mix*(3-2*mix);
  const current= index<panels.length-1&&eased>.5?index+1:index;
  panels.forEach((p,i)=>{
   let opacity=0,y=height*.12;
   if(i===index){opacity=1-eased;y=-height*.12*eased;}
   if(i===index+1){opacity=eased;y=height*.12*(1-eased);}
   if(index===panels.length-1&&i===index){opacity=1;y=0;}
   p.style.opacity=String(opacity);p.style.transform='translate3d(0,'+y+'px,0)';
   p.classList.toggle('is-visible',opacity>.001);p.classList.toggle('is-current',i===current);
   if(i!==current){p.setAttribute('inert','');p.setAttribute('aria-hidden','true');}else{p.removeAttribute('inert');p.removeAttribute('aria-hidden');}
   const image=p.querySelector('.team-panel-image img');if(image)image.style.transform='translate3d(0,'+(-y*.3)+'px,0) scale(1.045)';
  });
  dots.forEach((d,i)=>d.classList.toggle('is-current',i===current));
 }
 function schedule(){if(enabled&&!frame)frame=requestAnimationFrame(render);}
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',configure,{passive:true});
 window.addEventListener('load',configure,{once:true});
 motion.addEventListener('change',configure);
 if(document.fonts)document.fonts.ready.then(configure);
 configure();
})();
