(()=>{
 const overlay=document.getElementById('opening-flight'),word=document.getElementById('opening-word'),brand=document.querySelector('#home svg'),canvas=document.getElementById('opening-particles'),ctx=canvas.getContext('2d');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const clamp=x=>Math.max(0,Math.min(1,x)),mix=(a,b,t)=>a+(b-a)*t, smooth=x=>{x=clamp(x);return x*x*(3-2*x)},ease=x=>1-Math.pow(1-clamp(x),3);
 const start=performance.now();let ready=false,launchAt=null,done=false,skip=false,landed=false,posterReady=false;document.body.classList.add('intro-running');performance.mark('intro-start');
 window.__introSequence={stage:'forming',camera:0,keys:0,active:true};
 window.__introReady=()=>{if(!ready){ready=true;performance.mark('intro-keyboard-ready')}};
 // Keep the original flight on fast devices; never hold the page for a slow WebGL startup.
 const poster=new Image();poster.onload=()=>{posterReady=true};poster.onerror=()=>{};poster.src='/assets/keyboard-poster.webp';
 const canReveal=t=>ready||(posterReady&&t>=2.5)||t>=4;
 const svg=word.querySelector('svg'),face=svg.querySelector('g');face.classList.add('intro-face');
 const ns='http://www.w3.org/2000/svg';const defs=document.createElementNS(ns,'defs'),gradient=document.createElementNS(ns,'linearGradient');gradient.id='intro-metal';gradient.setAttribute('x1','0');gradient.setAttribute('x2','0');gradient.setAttribute('y1','1');gradient.setAttribute('y2','0');
 const tones=['#1c1a20','#26232a','#18161b','#171619'];[0,.22,.52,1].forEach((v,i)=>{const stop=document.createElementNS(ns,'stop');stop.setAttribute('offset',v);stop.setAttribute('stop-color',tones[i]);gradient.append(stop)});defs.append(gradient);svg.prepend(defs);
 // Sample the exact Beastly glyph paths, not a rectangular cloud or substitute font.
 const mask=document.createElement('canvas');mask.width=720;mask.height=153;const mc=mask.getContext('2d',{willReadFrequently:true});const sx=720/3073,sy=153/650;mc.fillStyle='#000';
 [...face.querySelectorAll('path')].forEach(p=>{const x=Number((p.getAttribute('transform')||'').match(/translate\(([-.\d]+)/)?.[1]||0);mc.setTransform(sx,0,0,-sy,(x-10)*sx,640*sy);mc.fill(new Path2D(p.getAttribute('d')))});
 const alpha=mc.getImageData(0,0,720,153).data;let seed=4321;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};const cells=[];for(let y=2;y<153;y+=4)for(let x=2;x<720;x+=4)if(alpha[(y*720+x)*4+3]>180)cells.push([x/720,y/153]);
 const particlePalette=['#231730','#563777','#8654b7','#b38bda','#cbb8de'];const count=Math.min(innerWidth<700?600:1200,cells.length),particles=[];for(let i=0;i<count;i++){const j=i+Math.floor(rnd()*(cells.length-i));[cells[i],cells[j]]=[cells[j],cells[i]];const [x,y]=cells[i];const a=rnd()*Math.PI*2,rad=.20+rnd()*.65;particles.push({x,y,ox:.5+Math.cos(a)*rad,oy:.5+Math.sin(a)*rad*2.5,delay:rnd()*.31,r:.55+rnd()*1.4,phase:rnd()*6.28,ci:Math.floor(rnd()*particlePalette.length)})}const particleBuckets=particlePalette.map(()=>({data:new Float32Array(count*3),count:0}));
 function size(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)}size();addEventListener('resize',size);
 function finish(){if(done)return;done=true;window.__introSequence={stage:'complete',camera:1,keys:1,active:false};overlay.hidden=true;document.body.classList.remove('intro-running','intro-revealing','intro-landed');removeEventListener('resize',size);performance.mark('intro-finished')}
 function tick(now){if(done)return;const t=(now-start)/1000;if(reduced){word.style.opacity='1';if(ready||posterReady||t>=1)finish();else requestAnimationFrame(tick);return}
  if(launchAt===null){const b=word.getBoundingClientRect();ctx.clearRect(0,0,innerWidth,innerHeight);for(const bucket of particleBuckets)bucket.count=0;let fade=1;for(const p of particles){const q=ease((t-p.delay)/1.22),appear=smooth((t-p.delay)/.20);fade=1-smooth((t-1.62)/.48);if(fade<=0||appear<=0)continue;const swirl=(1-q)*Math.sin(t*3.4+p.phase)*.045,x=b.left+b.width*(mix(p.ox,p.x,q)+swirl),y=b.top+b.height*(mix(p.oy,p.y,q)+swirl),radius=p.r*(.72+.28*q)*appear,bucket=particleBuckets[p.ci],i=bucket.count++*3;bucket.data[i]=x;bucket.data[i+1]=y;bucket.data[i+2]=radius;}ctx.globalAlpha=fade;for(let c=0;c<particleBuckets.length;c++){const bucket=particleBuckets[c];if(!bucket.count)continue;ctx.beginPath();for(let j=0;j<bucket.count;j++){const i=j*3,x=bucket.data[i],y=bucket.data[i+1],r=bucket.data[i+2];ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,Math.PI*2);}ctx.fillStyle=particlePalette[c];ctx.fill();}ctx.globalAlpha=1;
   const solid=smooth((t-.90)/.72);word.style.opacity=String(solid);word.style.filter=`blur(${(1-solid)*1.2}px)`;window.__introSequence.stage=t<1.2?'forming':'holding';
   if((canReveal(t)&&t>=1.72)||skip){launchAt=now;performance.mark('intro-flight-start');word.style.opacity='1';word.style.filter='none';overlay.classList.add('reveal');ctx.clearRect(0,0,innerWidth,innerHeight)}
  }
  if(launchAt!==null){const e=(now-launchAt)/1000;const flight=smooth(e/1.18),camera=smooth((e-.18)/1.90),cover=1-smooth((e-.20)/1.42);window.__introSequence={stage:e<.89?'flight':'arrival',camera,keys:clamp((e-.92)/1.36),active:true};overlay.style.setProperty('--opening-cover',String(cover));
   // Measure the target on every frame, so resizing during the flight is safe.
   const a=brand.getBoundingClientRect(),baseW=word.offsetWidth,baseH=word.offsetHeight,dx=a.x+a.width/2-innerWidth/2,dy=a.y+a.height/2-innerHeight/2;const scale=mix(1,a.width/baseW,flight);word.style.transform=`translate(calc(-50% + ${dx*flight}px),calc(-50% + ${dy*flight}px)) scale(${scale})`;word.querySelector('svg').style.filter=`drop-shadow(0 ${7*(1-flight)}px ${9*(1-flight)}px rgba(33,23,43,${.09*(1-flight)}))`;
   if(e>=.94)document.body.classList.add('intro-revealing');if(e>=1.18&&!landed){landed=true;word.style.visibility='hidden';document.body.classList.add('intro-landed');performance.mark('intro-wordmark-landed')}
   if(e>=2.42||skip){finish();return}
  }
  requestAnimationFrame(tick)
 }
 requestAnimationFrame(tick);addEventListener('keydown',e=>{if(e.key==='Escape'&&!done)skip=true});
})();
