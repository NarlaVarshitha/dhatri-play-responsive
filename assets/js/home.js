// Hide the floating WhatsApp button while the intro fills the screen
(()=>{const w=document.querySelector('.wa');if(!w)return;const f=()=>w.classList.toggle('hide',scrollY<innerHeight*.6);addEventListener('scroll',f,{passive:true});f()})();

(()=>{const r=document.querySelector('.dps');if(!r)return;
if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.remove('wait');e.target.classList.add('seen');e.target.querySelectorAll('.dps-stats b').forEach(b=>{const n=+b.textContent,from=n>100?n-30:0,t0=performance.now();const tick=t=>{const p=Math.max(0,Math.min(1,(t-t0)/1100));b.textContent=Math.round(from+(n-from)*p);if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick)});o.unobserve(e.target)}}),{rootMargin:'0px 0px -60px'});r.querySelectorAll('.dps-wrap').forEach(e=>{if(e.getBoundingClientRect().top>innerHeight){e.classList.add('wait');o.observe(e)}})}})();

(()=>{const s=document.querySelector('.dps-steps');if(s&&'IntersectionObserver' in window)new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){s.classList.add('seen');o.disconnect()}},{threshold:.4}).observe(s)})();
