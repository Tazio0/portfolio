(()=>{
 const section=document.getElementById('about'),arrival=section.querySelector('.about-arrival'),letters=[...section.querySelectorAll('.about-letter,.about-dot')],words=[...section.querySelectorAll('.statement-word')],statement=section.querySelector('.statement'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const clamp=v=>Math.max(0,Math.min(1,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
 let frame=0,last=0,progress=0,statementProgress=0,targetProgress=0,targetStatementProgress=0;
 function measure(){
  const H=innerHeight,arrivalRect=arrival.getBoundingClientRect(),statementRect=statement.getBoundingClientRect();
  targetProgress=clamp((H*.94-arrivalRect.top)/(H*.77));
  targetStatementProgress=clamp((H*.92-statementRect.top)/(H*.62));
 }
 function paint(){
  const p=progress,sp=statementProgress;
  arrival.style.setProperty('--wake',String(1-smooth(p)));
  arrival.style.setProperty('--wake-y',`${p*90}px`);
  for(let i=0;i<letters.length;i++){
   const q=smooth((p-i*.047)/.55),d=1-q,e=letters[i];
   e.style.opacity=String(reduce.matches?1:clamp(q*2.2));
   e.style.transform=reduce.matches?'none':`translate3d(${Math.sin(i*2.4)*d*80}px,${d*(85+Math.sin(i*1.9)*26)}px,0) rotate(${Math.sin(i*1.7)*d*18}deg) scale(${1+d*.16},${1-d*.46})`;
   e.style.filter=reduce.matches?'none':`blur(${d*3}px)`;
  }
  words.forEach((e,i)=>{
   const q=smooth((sp-i*.045)/.60),d=1-q;
   e.style.opacity=String(reduce.matches?1:q);
   e.style.transform=reduce.matches?'none':`translateY(${d*30}px) rotate(${d*-3}deg)`;
  });
 }
 function tick(now){
  frame=0;const dt=Math.min(.05,(now-(last||now-16))/1000);last=now;measure();
  const damping=reduce.matches?1:1-Math.exp(-dt*13);
  progress+=(targetProgress-progress)*damping;
  statementProgress+=(targetStatementProgress-statementProgress)*damping;
  if(reduce.matches){progress=targetProgress;statementProgress=targetStatementProgress;}
  paint();
  if(Math.abs(targetProgress-progress)>.001||Math.abs(targetStatementProgress-statementProgress)>.001)frame=requestAnimationFrame(tick);
 }
 function request(){
  measure();
  if(reduce.matches){progress=targetProgress;statementProgress=targetStatementProgress;paint();return;}
  if(!frame)frame=requestAnimationFrame(tick);
 }
 addEventListener('scroll',request,{passive:true});
 addEventListener('resize',request);
 reduce.addEventListener?.('change',request);
 request();
 const items=[...document.querySelectorAll('.about-reveal')];
 if('IntersectionObserver'in window&&!reduce.matches){
  const observer=new IntersectionObserver(entries=>{
   for(const {target,isIntersecting}of entries){
    if(isIntersecting){
     target.animate([{opacity:.18,transform:'translateY(24px)'},{opacity:1,transform:'translateY(0)'}],{duration:650,easing:'cubic-bezier(.22,.61,.36,1)'});
     observer.unobserve(target);
    }
   }
  },{threshold:.13});
  items.forEach(e=>observer.observe(e));
 }
})();
