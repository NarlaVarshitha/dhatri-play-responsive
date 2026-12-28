(function(){
var root=document.documentElement,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function scroll(){if(!root)return;var max=root.scrollHeight-innerHeight;root.style.setProperty('--p',max>0?scrollY/max:0);
 if(!still&&scrollY<900)document.querySelector('.hero .bg')?.style.setProperty('--py',scrollY*.12+'px')}
addEventListener('scroll',scroll,{passive:true});scroll();
if(still||!('IntersectionObserver' in window))return;
root.classList.add('js');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;e.target.classList.add('in');io.unobserve(e.target);
 e.target.querySelectorAll('[data-n]').forEach(function(b){var n=+b.dataset.n,from=n>100?n-30:0,t0=performance.now();(function tick(t){var p=Math.max(0,Math.min(1,(t-t0)/1100));b.textContent=Math.round(from+(n-from)*p);if(p<1)requestAnimationFrame(tick)})(t0)})})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.tilt').forEach(function(el){
 el.addEventListener('pointermove',function(e){var r=el.getBoundingClientRect();el.style.setProperty('--ry',((e.clientX-r.left)/r.width-.5)*6+'deg');el.style.setProperty('--rx',(.5-(e.clientY-r.top)/r.height)*6+'deg')});
 el.addEventListener('pointerleave',function(){el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')})});
})();
