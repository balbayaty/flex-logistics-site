/* FLEX Precision Edition. Native interactions; no external runtime dependencies. */
(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const $$ = selector => [...document.querySelectorAll(selector)];
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)');
  const isPaused = () => preference.matches || document.body.classList.contains('motion-paused');
  const isArabic = () => document.documentElement.lang === 'ar';

  // A single motion policy controls decorative scenes as well as interaction transitions.
  const scenes = $$('.motion-scene');
  const visible = new WeakMap();
  const updateScenes = () => {
    scenes.forEach(scene => scene.classList.toggle('is-in-view', Boolean(visible.get(scene)) && !document.hidden && !isPaused()));
    document.body.classList.toggle('page-hidden', document.hidden);
  };
  if ('IntersectionObserver' in window) {
    const sceneObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => visible.set(entry.target, entry.isIntersecting));
      updateScenes();
    }, {rootMargin:'30px',threshold:.08});
    scenes.forEach(scene => sceneObserver.observe(scene));
  } else {
    scenes.forEach(scene => visible.set(scene, true)); updateScenes();
  }
  document.addEventListener('visibilitychange',updateScenes);
  window.addEventListener('flex:motion',updateScenes);
  preference.addEventListener('change',updateScenes);

  // The globe and the trade explorer share one import/export selection.
  const heroControls = $$('[data-hero-direction]');
  heroControls.forEach(button => button.addEventListener('click', () => {
    window.FlexTradeExplorer?.setDirection(button.dataset.heroDirection);
  }));
  window.addEventListener('flex:route-change', event => {
    heroControls.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.heroDirection===event.detail.direction)));
  });
  if (window.FlexTradeExplorer) {
    const current=window.FlexTradeExplorer.getState();
    heroControls.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.heroDirection===current.direction)));
  }

  // Restrained perspective responds to the pointer only on capable, motion-enabled devices.
  const hero = $('.hero-art');
  if (hero) {
    let frame=0,point=null;
    const clearTilt=()=>{point=null;if(frame){cancelAnimationFrame(frame);frame=0;}hero.style.setProperty('--tilt-x','0deg');hero.style.setProperty('--tilt-y','0deg');};
    hero.addEventListener('pointermove',event=>{
      if(!finePointer.matches||isPaused())return;
      const rect=hero.getBoundingClientRect();
      point={x:((event.clientX-rect.left)/rect.width-.5)*4,y:-((event.clientY-rect.top)/rect.height-.5)*4};
      if(!frame)frame=requestAnimationFrame(()=>{frame=0;if(!point)return;hero.style.setProperty('--tilt-x',point.y.toFixed(2)+'deg');hero.style.setProperty('--tilt-y',point.x.toFixed(2)+'deg');});
    },{passive:true});
    hero.addEventListener('pointerleave',clearTilt);
    window.addEventListener('flex:motion',clearTilt);
    preference.addEventListener('change',clearTilt);
  }

  window.addEventListener('flex:capability',event=>{
    const button=$('[data-capability="'+event.detail.name+'"]');
    const panel=button&&document.getElementById(button.getAttribute('aria-controls'));
    if(!panel)return;
    panel.classList.remove('panel-enter');
    if(!isPaused())requestAnimationFrame(()=>panel.classList.add('panel-enter'));
  });

  // A genuine gallery replaces the nonfunctional outward arrow in the original design.
  const photographs = [
    {src:'/assets/photo-sources/wh36-high-racking.jpg',en:'Archive photograph of racking inside FLEX warehouse WH36',ar:'صورة أرشيفية للأرفف داخل مستودع فليكس WH36'},
    {src:'/assets/photo-sources/wh36-panorama.jpg',en:'Archive panorama of industrial cargo inside FLEX warehouse WH36',ar:'صورة أرشيفية واسعة للبضائع الصناعية داخل مستودع فليكس WH36'},
    {src:'/assets/photo-sources/wh36-general.jpg',en:'Archive photograph of FLEX warehouse WH36 operations',ar:'صورة أرشيفية لعمليات مستودع فليكس WH36'}
  ];
  let photoIndex=0;
  function renderPhotograph(){
    const img=$('#galleryImage');if(!img)return;
    img.src=photographs[photoIndex].src;img.alt=photographs[photoIndex][isArabic()?'ar':'en'];
    $('#galleryIndex').textContent=String(photoIndex+1).padStart(2,'0')+' / '+String(photographs.length).padStart(2,'0');
  }
  $$('[data-gallery]').forEach(button=>button.addEventListener('click',()=>{
    photoIndex=Number(button.dataset.gallery)||0;renderPhotograph();$('#photoDialog').showModal();
  }));
  $('#galleryPrev')?.addEventListener('click',()=>{photoIndex=(photoIndex+photographs.length-1)%photographs.length;renderPhotograph();});
  $('#galleryNext')?.addEventListener('click',()=>{photoIndex=(photoIndex+1)%photographs.length;renderPhotograph();});
  $('#photoDialog')?.addEventListener('keydown',event=>{
    if(!['ArrowLeft','ArrowRight'].includes(event.key))return;
    event.preventDefault();const forward=(event.key==='ArrowRight')!==isArabic();photoIndex=(photoIndex+(forward?1:-1)+photographs.length)%photographs.length;renderPhotograph();
  });
  window.addEventListener('flex:language',()=>{if($('#photoDialog')?.open)renderPhotograph();});

  // Document workflow tabs explain capability without presenting synthetic operational data.
  const intelligenceTabs=$$('[data-intel-step]');
  function selectIntelligence(index,focus=false){
    intelligenceTabs.forEach((button,i)=>{
      button.setAttribute('aria-selected',String(index===i));button.tabIndex=index===i?0:-1;
      const copy=$('[data-intel-copy="'+i+'"]');if(copy)copy.hidden=index!==i;
      if(index===i&&focus)button.focus();
    });
    $('#intelDetail')?.setAttribute('aria-labelledby','intelTab'+index);
    $('.intel-console')?.setAttribute('data-active-stage',String(index));
  }
  intelligenceTabs.forEach((button,index)=>{
    button.addEventListener('click',()=>selectIntelligence(index));
    button.addEventListener('keydown',event=>{
      let next=index;
      if(event.key==='ArrowRight')next=(index+(isArabic()?-1:1)+3)%3;
      else if(event.key==='ArrowLeft')next=(index+(isArabic()?1:-1)+3)%3;
      else if(event.key==='Home')next=0;
      else if(event.key==='End')next=2;
      else return;
      event.preventDefault();selectIntelligence(next,true);
    });
  });

  const navLinks=$$('.desktop-nav a,.mobile-nav a');
  const sectionIds=[...new Set(navLinks.map(a=>a.getAttribute('href')).filter(h=>h?.startsWith('#')))];
  if('IntersectionObserver' in window){
    const navObserver=new IntersectionObserver(entries=>{
      const current=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio)[0];
      if(!current)return;
      navLinks.forEach(link=>{const active=link.getAttribute('href')==='#'+current.target.id;link.classList.toggle('is-current',active);if(active)link.setAttribute('aria-current','location');else link.removeAttribute('aria-current');});
    },{rootMargin:'-15% 0px -55% 0px',threshold:[0,.15,.4]});
    sectionIds.forEach(id=>{const section=$(id);if(section)navObserver.observe(section);});
  }
})();
