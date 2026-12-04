(()=> {
 const section=document.getElementById('photography');
 if(!section)return;
 const frames=[...section.querySelectorAll('.photo-frame')];
 const stage=section.querySelector('.photo-stage');
 const dotsHost=document.getElementById('photo-dots');
 const prev=document.getElementById('photo-carousel-prev');
 const next=document.getElementById('photo-carousel-next');
 const dialog=document.getElementById('photo-viewer');
 const image=document.getElementById('photo-viewer-image');
 const caption=document.getElementById('photo-viewer-caption');
 const close=document.getElementById('photo-close');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let active=0,dragX=0,pointer=null,suppressClick=false,returnFocus=null,oldOverflow='';
 const dots=frames.map((frame,i)=>{
   const b=document.createElement('button');
   b.type='button';b.className='photo-dot';b.setAttribute('aria-label',`Show photograph ${i+1} of ${frames.length}`);
   b.addEventListener('click',()=>go(i));
   dotsHost.append(b);return b;
 });
 const wrap=n=>(n+frames.length)%frames.length;
 const shortest=n=>{let d=n-active;if(d>frames.length/2)d-=frames.length;if(d< -frames.length/2)d+=frames.length;return d};
 function layout(){
   const width=frames[0]?.getBoundingClientRect().width||stage.clientWidth*.68;
   const step=width*.72;
   frames.forEach((frame,i)=>{
     const d=shortest(i),abs=Math.abs(d);
     const x=d*step+dragX;
     const scale=d===0?1:Math.max(.64,1-abs*.17);
     const angle=d===0?0:(d>0?-16:16)*Math.min(abs,2);
     const z=-abs*105;
     const opacity=abs<=2?(abs===0?1:abs===1?.84:.25):0;
     frame.style.transform=`translate(-50%,-50%) translate3d(${x}px,0,${z}px) rotateY(${angle}deg) scale(${scale})`;
     frame.style.opacity=String(opacity);
     frame.style.zIndex=String(20-abs);
     frame.classList.toggle('is-active',d===0);
     frame.setAttribute('aria-hidden',abs>1?'true':'false');
     const button=frame.querySelector('.photo-print');
     button.tabIndex=abs<=1?0:-1;
     button.setAttribute('aria-label',`${d===0?'Open':'Go to'} ${frame.querySelector('figcaption span').textContent}`);
     dots[i].setAttribute('aria-current',i===active?'true':'false');
   });
 }
 function go(i){active=wrap(i);dragX=0;layout();}
 function openViewer(i){
   active=wrap(i);layout();
   const img=frames[active].querySelector('img');
   image.src=img.src;image.alt=img.alt;
   caption.textContent=frames[active].querySelector('figcaption span').textContent+' / '+String(frames.length).padStart(2,'0');
   returnFocus=document.activeElement;oldOverflow=document.body.style.overflow;
   dialog.showModal();document.body.style.overflow='hidden';close.focus();
 }
 frames.forEach((frame,i)=>frame.querySelector('.photo-print').addEventListener('click',e=>{
   if(suppressClick){e.preventDefault();suppressClick=false;return;}
   if(i!==active){go(i);return;}
   openViewer(i);
 }));
 prev.addEventListener('click',()=>go(active-1));
 next.addEventListener('click',()=>go(active+1));
 stage.addEventListener('keydown',e=>{
   if(e.key==='ArrowLeft'){e.preventDefault();go(active-1);}
   if(e.key==='ArrowRight'){e.preventDefault();go(active+1);}
   if(e.key==='Home'){e.preventDefault();go(0);}
   if(e.key==='End'){e.preventDefault();go(frames.length-1);}
 });
 stage.addEventListener('pointerdown',e=>{
   if(e.pointerType==='mouse'&&e.button!==0)return;
   pointer={id:e.pointerId,x:e.clientX,y:e.clientY,lastX:e.clientX,time:performance.now(),start:performance.now(),dragging:false};
   stage.setPointerCapture?.(e.pointerId);
 });
 stage.addEventListener('pointermove',e=>{
   if(!pointer||pointer.id!==e.pointerId)return;
   const dx=e.clientX-pointer.x,dy=e.clientY-pointer.y;
   if(!pointer.dragging&&Math.abs(dx)>7&&Math.abs(dx)>Math.abs(dy)*1.15){
     pointer.dragging=true;stage.classList.add('is-dragging');
   }
   if(pointer.dragging){
     e.preventDefault();dragX=dx;layout();
   }
   pointer.lastX=e.clientX;
 });
 function finishDrag(e){
   if(!pointer||pointer.id!==e.pointerId)return;
   const p=pointer;pointer=null;stage.classList.remove('is-dragging');
   if(!p.dragging)return;
   suppressClick=true;
   const dx=e.clientX-p.x,elapsed=Math.max(1,performance.now()-p.start),velocity=Math.abs(dx)/elapsed;
   const cardWidth=frames[0].getBoundingClientRect().width;
   if(Math.abs(dx)>cardWidth*.12||velocity>.48){
     const steps=Math.abs(dx)>cardWidth*.82||velocity>1.25?2:1;
     go(active+(dx<0?steps:-steps));
   }else{dragX=0;layout();}
   setTimeout(()=>{suppressClick=false;},80);
 }
 stage.addEventListener('pointerup',finishDrag);
 stage.addEventListener('pointercancel',finishDrag);
 if(!reduce.matches&&'IntersectionObserver'in window){
   section.classList.add('photo-motion');
   const obs=new IntersectionObserver(entries=>entries.forEach(e=>{
     if(e.isIntersecting){e.target.classList.add('developed');obs.unobserve(e.target);}
   }),{threshold:.1});
   [section.querySelector('.photo-header'),...frames].forEach(el=>obs.observe(el));
 }
 close.addEventListener('click',()=>dialog.close());
 document.getElementById('photo-prev').addEventListener('click',()=>showViewer(active-1));
 document.getElementById('photo-next').addEventListener('click',()=>showViewer(active+1));
 function showViewer(i){
   active=wrap(i);layout();
   const img=frames[active].querySelector('img');image.src=img.src;image.alt=img.alt;
   caption.textContent=frames[active].querySelector('figcaption span').textContent+' / '+String(frames.length).padStart(2,'0');
 }
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
 dialog.addEventListener('close',()=>{
   document.body.style.overflow=oldOverflow;image.removeAttribute('src');
   if(returnFocus&&returnFocus.isConnected)returnFocus.focus({preventScroll:true});
 });
 window.addEventListener('keydown',e=>{
   if(!dialog.open)return;
   if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();showViewer(active+(e.key==='ArrowRight'?1:-1));}
   else if(e.key==='Escape'){e.preventDefault();dialog.close();}
   e.stopImmediatePropagation();
 },{capture:true});
 if('ResizeObserver'in window){new ResizeObserver(()=>layout()).observe(stage);}else window.addEventListener('resize',layout);
 layout();
})();
