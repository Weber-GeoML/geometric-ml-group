(() => {
  const toggle=document.querySelector('.menu-toggle');
  const nav=document.querySelector('.site-nav');
  const close=()=>{nav?.classList.remove('open');toggle?.setAttribute('aria-expanded','false');toggle?.setAttribute('aria-label','Open navigation');};
  toggle?.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav?.classList.contains('open')){close();toggle?.focus();}});
  document.querySelectorAll('[data-gallery]').forEach(gallery=>{
    const items=JSON.parse(gallery.querySelector('[data-gallery-items]').textContent);
    const image=gallery.querySelector('[data-gallery-image]');
    const caption=gallery.querySelector('[data-gallery-caption]');
    const status=gallery.querySelector('[data-gallery-status]');
    const play=gallery.querySelector('.slide-play');
    const motion=window.matchMedia('(prefers-reduced-motion: reduce)');
    let index=0, timer, start=null, playing=!motion.matches;
    let hovered=false, hoverOverride=false, pointerPlayAction=null;
    gallery.querySelector('.slide-tools').hidden=false;
    // Automatic rotation never produces repeated screen-reader announcements.
    caption.setAttribute('aria-live','off');
    function schedule(){
      clearTimeout(timer);
      if(playing&&(!hovered||hoverOverride)&&!document.hidden)timer=setTimeout(()=>show(index+1),6500);
    }
    function setPlaying(value,explicit=false){
      playing=value;
      // An explicit Play action may restart even while the pointer is on it.
      hoverOverride=explicit&&playing&&hovered;
      play.setAttribute('aria-label',playing?'Pause slideshow':'Play slideshow');
      play.querySelector('path').setAttribute('d',playing?'M6 5h4v14H6zm8 0h4v14h-4z':'M7 4v16l13-8z');
      if(playing&&status)status.textContent='';
      schedule();
    }
    function show(next,announce=false){
      index=(next+items.length)%items.length;
      const item=items[index];
      image.src=item.src;image.alt=item.alt;
      image.style.objectPosition=item.position||'50% 50%';
      caption.textContent=item.date;
      if(announce&&status)status.textContent=`Photo ${index+1} of ${items.length}: ${item.date}. ${item.alt}`;
      schedule();
    }
    const move=step=>{setPlaying(false);show(index+step,true);};
    gallery.querySelector('.gallery-prev').addEventListener('click',()=>move(-1));
    gallery.querySelector('.gallery-next').addEventListener('click',()=>move(1));
    // Preserve a pointer user's intended Pause action when focusing the button
    // first stops rotation. Keyboard activation uses the current button label.
    play.addEventListener('pointerdown',e=>{if(e.button===0)pointerPlayAction=!playing;});
    play.addEventListener('pointercancel',()=>{pointerPlayAction=null;});
    play.addEventListener('click',e=>{
      const next=e.detail&&pointerPlayAction!==null?pointerPlayAction:!playing;
      pointerPlayAction=null;
      setPlaying(next,true);
    });
    gallery.addEventListener('focusin',e=>{
      if(!gallery.contains(e.relatedTarget))setPlaying(false);
    });
    gallery.addEventListener('mouseenter',()=>{hovered=true;hoverOverride=false;schedule();});
    gallery.addEventListener('mouseleave',()=>{hovered=false;hoverOverride=false;schedule();});
    gallery.addEventListener('keydown',e=>{
      if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();move(e.key==='ArrowRight'?1:-1);}
    });
    gallery.addEventListener('touchstart',e=>{start=e.changedTouches[0].screenX;},{passive:true});
    gallery.addEventListener('touchend',e=>{if(start===null)return;const delta=e.changedTouches[0].screenX-start;if(Math.abs(delta)>55)move(delta<0?1:-1);start=null;},{passive:true});
    gallery.addEventListener('touchcancel',()=>{start=null;},{passive:true});
    document.addEventListener('visibilitychange',schedule);
    motion.addEventListener('change',()=>setPlaying(false));
    setPlaying(playing);
  });
})();
