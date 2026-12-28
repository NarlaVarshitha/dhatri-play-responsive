var R=new URL('../../',document.currentScript.src).href;
(function(){
var IMG=R+'assets/img/products/dp-',WA='917995949717';
// key: prefix, type, chip, age, colour, tile text, common line
var C={'multi-play':['maps','Multi-Activity Play Station','Multi-Play','3–12','#1798c9','Towers, decks & slides','Several children can climb, slide and explore together, ideal for schools, parks and apartment communities.'],
swings:['sw','Swing','Swings','3–14','#f4623a','Single & multi-seat frames','Builds balance and coordination; suits parks, schools and residential play areas with clear space around it.'],
slides:['sl','Slide','Slides','3–12','#d99a00','Straight, wave, spiral & tube','Has a stair or ladder approach and guarded top platform; good for schools, parks and villas.'],
'merry-go-round':['mgr','Merry-Go-Round','Merry-Go-Rounds','3–12','#0fa38a','Rotating group play','A rotating ride that encourages group play and balance; best used with adult supervision.'],
seesaw:['ss','See Saw','See Saws','3–10','#d6457a','Balance & teamwork','Teaches timing, balance and teamwork; fits compact play corners in schools and gardens.'],
'spring-riders':['sr','Spring Rider','Spring Riders','2–8','#2f9e44','Toddler rockers','A gentle rocking ride on a coil spring that needs very little space, great for younger children.'],
climbers:['cl','Climber','Climbers','4–14','#7048c8','Nets, rungs & walls','Develops grip strength, coordination and confidence; suited to school and park fitness zones.']};
var D={maps:`Yellow-roof tower with stairs, a red tube slide and an attached swing frame.
Red-roof tower with a blue slide, swing bay and overhead ladder.
Crab-top tower with a green slide, hanging bars and stepping pods.
Twin-roof tower with an orange slide and a blue double-lane slide.
Tower with a yellow double slide and a row of balance stepping pods.
Two towers with a purple double slide, tunnel links and balance elements.
Multi-tower set with leaf roofs, yellow and teal slides and a central staircase.
Long all-red deck system with several slides and two arched green canopies.
Large dome-roof centre with tube slide, play panels and a side swing.
Red-roof tower with a long blue slide and overhead ring bars.
Orange-arch structure with slide, monkey bars and climbing rails.
Blue-roof tower with two slides, a rock-style climber and a tic-tac-toe panel.
Compact blue-dome tower with yellow slide, swings and overhead ladder.
Arched-entry tower with a twin slide, play panels and a short stair.
Colourful set with a tube slide, spiral slide and wave slides.
Cone-roof hut tower with a green slide, spiral slide and activity panels.
Castle-style deck with multi-lane orange slides and a tube slide.
Two-roof station with green, yellow and spiral slides plus a crawl tunnel.
Garden-theme station with a tube slide, purple spiral slide and butterfly toppers.
Red-dome station with a yellow spiral slide, straight slide and play panels.
Wide bridge-deck system with spiral, wave and tube slides.
Green cone-roof tower with an orange spiral slide, twin slide and climbing wall.
Flower-theme deck with a red spiral slide and two wave slides.
Large adventure station with rock climber, bridges, tube slide and cone tower.
Twin cone-tower castle joined by a long bridge, with tube and wave slides.
Large multi-deck set with an inclined bridge, tube slide and several wave slides.`,
sw:`A-frame set with a face-to-face seat, a belt swing and a small see saw seat.
A-frame with a two-rider bench swing and a single chain seat.
Long five-station frame with animal and bench swings plus a small slide.
Two belt seats on a curved-leg frame with orange end caps.
Arch-leg frame with swing seats and a decorative topper.
Six-sided frame so a group can swing while facing each other.
Three-seat straight frame with belt seats for busy play areas.
Arched frame design with multiple belt seats in separate bays.
Arched frame with round net-disc seats for one or more children.`,
sl:`Red wave slide from a guarded platform with stairs.
Maroon curved slide with a compact footprint.
Blue twin-lane wave slide for side-by-side sliding.
Blue three-lane wave slide that keeps queues short.
Dark green single wave slide with rear stairs.
Blue and yellow sectioned straight slide with a tall ladder.
Green twin-lane slide with a guarded platform.
Red spiral slide with a side staircase.
Blue spiral slide with a full turn from a raised deck.
Yellow and orange inclined tube slide for an enclosed ride.
Blue and yellow long spiral slide with rear stairs.
Twisting yellow and orange tube slide from a high platform.`,
mgr:`Three round seats around a central rotating post.
Four chair seats with backrests on a spinning frame.
Four duck-shaped seats that toddlers enjoy.
Round platform with curved bench seats and a centre table.
Disc platform with four moulded seats and red hand frames.
Circular red guard ring with inner seating and a centre disc.
Open spinning disc with blue cross handrails to stand or sit.
Spinning disc with orange upright grab bars.
Grey platform with side rails and a centre hand wheel.`,
ss:`Curved white beam on an arch pivot with two seats and ground bumpers.
Straight beam with two yellow seats and T-handles.
Curved blue frame with round foot discs and loop handles.
Four red seats on one beam for group play.
Arched purple frame with multiple blue seats.
Spring-centred beam with four orange seats and loop handles.
Beam with two yellow animal-shaped seats.
Two crossed beams giving four seats and two games at once.
Spring-supported beam with two yellow horse-style seats.`,
sr:`Purple JCB-shaped rider with a yellow grab loop, for little builders.
Yellow puppy-shaped rider with side hand grips.
Bright green frog rider with a deep, snug seat.
Orange sea horse rider with easy-hold handles.
Blue goat-style rider with antlers and a yellow saddle.
Yellow horse rider with a blue saddle and side rails.
Red kitty rider with simple side handles.
Blue fish rider with a high, supportive seat back.
Red duck rider with a friendly face and hand grips.`,
cl:`Arched overhead frame with hanging balance pods.
Overhead frame with hanging rings for swinging hand to hand.
Ladder-up, ladder-down monkey bar bridge.
Domed hexagon unit with climbing wall, net and rungs.
Curved ladder arches with spinning balance discs.
Cube frame with a rock wall, rope nets and balance pods.
Web-style net wall with side poles and balance discs.
Ringed overhead monkey bars on a multi-post frame.
Conical rope-net pyramid around blue posts.`};
var names={sw:'3 in 1 Swing|2 in 1 Swing|5 in 1 Swing|Double Swing|Double Arc Swing|Hexagonal Swing|Triple Swing|Triple Arc Swing|Net Arc Swing',ss:'Single See Saw 1|Single See Saw 2|Single See Saw 3|Multi Seater See Saw 1|Multi Seater See Saw 2|Multi Seater See Saw 3|Animal See Saw 1|Double See Saw|Animal See Saw 2',sr:'JCB Rider|Puppy Rider|Frog Rider|Sea Horse Rider|Goat Rider|Horse Rider|Kitty Rider|Fish Rider|Duck Rider'};
var SL=['Curve Slide','Slide','Straight & Spiral Slide'];
var P=[];
Object.keys(C).forEach(function(k){var c=C[k],x=c[0];D[x].split('\n').forEach(function(d,i){
 var n=names[x]?names[x].split('|')[i]:x==='sl'?SL[i<4?0:i<8?1:2]+' '+(i%4+1):c[1]+' '+(i+1),num=('0'+(i+1)).slice(-2);
 P.push({id:x+'-'+num,k:k,name:n,type:c[1],age:c[3],col:c[4],desc:d+' '+c[6],img:IMG+x+'-'+num+'.jpg'})})});

var root=document.getElementById('dpp'),$=function(s){return root.querySelector(s)};
function esc(s){return s.replace(/&/g,'&amp;').replace(/</g,'&lt;')}
var chips='<button class="filter-chip" data-filter="all">All Equipment</button>',tiles='';
Object.keys(C).forEach(function(k){var c=C[k];
 chips+='<button class="filter-chip" data-filter="'+k+'">'+c[2]+'</button>';
 tiles+='<button class="tile" data-go="'+k+'"><img src="'+IMG+c[0]+'-01.jpg" alt=""><b>'+c[2]+'</b><small>'+c[5]+'</small></button>'});
root.innerHTML='<style>#dpp .hero{min-height:100vh;min-height:100svh;box-sizing:border-box;display:flex;align-items:center}#dpp .hero .w{width:100%}#cats{scroll-margin-top:90px}#dpp article img{cursor:pointer;transition:transform .35s}#dpp article:hover img{transform:scale(1.05)}#dpp article,#dpp .tile{transition:box-shadow .3s,translate .3s}#dpp article:hover,#dpp .tile:hover{translate:0 -5px;box-shadow:0 16px 28px -16px #183b5699}#dpp .in{animation:up .6s backwards;animation-delay:var(--w)}@keyframes up{from{opacity:0;transform:translateY(34px)}}#dpp .wait{opacity:0}#view{padding:110px 16px 56px;background:#fff;min-height:100vh}#view .pg{display:grid;grid-template-columns:1.35fr 1fr;gap:40px;align-items:center;max-width:1400px;margin:auto}#view .pg img{width:100%;max-height:74vh;object-fit:contain}#view h2{font-size:clamp(24px,3vw,34px);font-weight:700;margin:0 0 18px}#view dl{font-size:17px;line-height:1.9}#view dt,#view dd{display:inline;margin:0}#view dt{font-weight:600}#view .q{display:block;width:100%;border-radius:6px;background:#00754a;border-color:#00754a;padding:16px;margin:20px 0 12px;font-size:16px}#view .back{margin-bottom:12px}@media(max-width:800px){#view .pg{grid-template-columns:1fr;gap:16px}}@media(prefers-reduced-motion:reduce){#dpp *{animation:none!important;transition:none!important}#dpp .wait{opacity:1}}#dpp{color:#183b56;background:#f4f9fd}#dpp .w{max-width:1232px;margin:auto;padding:0 16px}#dpp button,#dpp a{cursor:pointer;font-weight:600}'+
'#dpp .hero{padding:56px 0;color:#fff;background:linear-gradient(90deg,#10283ef2,#10283e99),url('+R+'assets/img/products/dp-maps-24.jpg) right/cover}#dpp h1{font-size:clamp(28px,4.4vw,44px);line-height:1.15;font-weight:800;max-width:620px;margin:0 0 12px}#dpp .hero p{max-width:540px;margin-bottom:20px}'+
'#dpp .go,#dpp .q{background:#f4623a;color:#fff;border:1.5px solid #f4623a;border-radius:99px;padding:9px 18px;text-align:center;display:inline-block}#dpp h2.s{font-size:26px;font-weight:700;margin:36px 0 14px}'+
'#dpp .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}#dpp .tile{position:relative;text-align:left;background:#fff;border:1px solid #d5e3ee;border-radius:14px;overflow:hidden;padding-bottom:8px}#dpp .tile img{width:100%;aspect-ratio:4/3;object-fit:contain}#dpp .tile span{position:absolute;right:6px;top:6px;background:#eaf4fb;border-radius:99px;font-size:11px;padding:2px 8px}#dpp .tile b,#dpp .tile small{display:block;padding:0 10px}#dpp .tile small{font-weight:400;font-size:12px;color:#5b7286}'+
'#dpp .bar{display:flex;flex-wrap:wrap;gap:8px;background:#fff;border:1px solid #d5e3ee;border-radius:14px;padding:14px;margin:28px 0 18px;scroll-margin-top:90px}#dpp .filter-chip{border:1px solid #d5e3ee;border-radius:99px;padding:5px 14px;font-size:13px}#dpp .filter-chip[aria-pressed=true]{background:#183b56;color:#fff}'+
'#dpp .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:20px;padding-bottom:40px}#dpp article{display:flex;flex-direction:column;background:#fff;border:1px solid #d5e3ee;border-top:4px solid var(--c);border-radius:18px;overflow:hidden}#dpp article[hidden]{display:none}#dpp article img{width:100%;aspect-ratio:4/3;object-fit:contain;background:#fff}'+
'#dpp .b{padding:16px 18px;flex:1;display:flex;flex-direction:column;gap:6px}#dpp .t{color:var(--c);font-size:11px;font-weight:700;text-transform:uppercase}#dpp h3{font-size:18px;font-weight:700}#dpp .a{font-size:13px;color:#5b7286}#dpp .d{font-size:14px;flex:1}#dpp .r{display:flex;gap:10px;margin-top:10px}#dpp .r>*{flex:1;font-size:13px}#dpp .v{border:1.5px solid #183b56;border-radius:99px;padding:8px}'+
'#dpp dialog{width:min(560px,94vw);max-height:92vh;border:0;border-radius:18px;padding:20px;color:#183b56}#dpp dialog::backdrop{background:#10283ecc}#dpp dialog img{width:100%;max-height:260px;object-fit:contain}#dpp form{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}#dpp label{font-size:12px;font-weight:600}#dpp .f{grid-column:1/-1}#dpp input,#dpp select,#dpp textarea{display:block;width:100%;border:1px solid #b9cddd;border-radius:8px;padding:8px;font-size:15px;font-weight:400}#dpp .x{float:right;font-size:22px}</style>'+
'<div class="hero"><div class="w"><h1>Explore Products by Category or Browse All Models.</h1><p>Pick a category below, from swings and merry-go-rounds to multi-play towers and climbers.</p><button class="go" data-jump="1">Explore Products ↓</button></div></div>'+
'<div class="w" id="cats"><h2 class="s">Browse by Product Category</h2><div class="tiles">'+tiles+'</div><div class="bar" role="group" aria-label="Filter products">'+chips+'</div><div class="grid">'+
P.map(function(p){return '<article data-id="'+p.id+'" data-k="'+p.k+'" style="--c:'+p.col+'"><img loading="lazy" src="'+p.img+'" alt="'+esc(p.name)+'"><div class="b"><span class="t">'+p.type+'</span><h3>'+esc(p.name)+'</h3><span class="a">Ages '+p.age+' years</span><p class="d">'+p.desc+'</p><div class="r"><button class="v">View Details</button><button class="q">Request Quote</button></div></div></article>'}).join('')+
'</div></div><div id="view" hidden></div><dialog></dialog>';

// categories without listed models yet: chip + enquiry panel
var X={'outdoor-gym':['Outdoor Gym Equipment','../projects/gym-elliptical'],'water-parks':['Water Parks','5fe2d31f36'],'adventure-castles':['Adventure Castles','960300e3db'],'garden-benches':['Garden Benches','c3d090a42a']};
var soon=document.createElement('div');soon.hidden=true;soon.style.cssText='max-width:640px;margin:0 auto 40px;text-align:center';$('.grid').after(soon);
Object.keys(X).forEach(function(k){$('.bar').insertAdjacentHTML('beforeend','<button class="filter-chip" data-filter="'+k+'">'+X[k][0]+'</button>')});
function filter(k){var x=X[k];soon.hidden=!x;if(x)soon.innerHTML='<img src=R+"assets/img/spaces/'+x[1]+'.jpg" alt="" style="width:100%;border-radius:18px"><h3>'+x[0]+'</h3><p>Model listings are coming soon.</p><a class="go" href="https://wa.me/'+WA+'?text='+encodeURIComponent('Hello Dhatri Play, I would like details of '+x[0]+'.')+'" target="_blank" rel="noopener">Enquire on WhatsApp</a>';root.querySelectorAll('.filter-chip').forEach(function(b){b.setAttribute('aria-pressed',b.dataset.filter===k)});root.querySelectorAll('article').forEach(function(a){a.hidden=k!=='all'&&a.dataset.k!==k;})}
var dlg=$('dialog'),cur,file;
function open(html){dlg.innerHTML='<button class="x" aria-label="Close">×</button>'+html;if(!dlg.open)dlg.showModal();dlg.scrollTop=0}
var view=$('#view'),listY=0;
function row(t,v){return '<div><dt>'+t+' : </dt><dd>'+v+'</dd></div>'}
function show(){var m=location.hash.match(/^#p=(.+)/),p=m&&P.concat(window.DP_SPACE_PRODUCTS||[]).find(function(x){return x.id===m[1]});
 if(dlg.open)dlg.close();
 [].forEach.call(root.children,function(el){if(el.tagName!=='STYLE'&&el!==dlg)el.hidden=el===view?!p:!!p});
 if(!p){scrollTo({top:listY,behavior:'instant'});return}
 cur=p;var ask='On request',sp=!!p.back;
 view.innerHTML='<div class="pg"><img class="in" src="'+p.img+'" alt="'+esc(p.name)+'"><div class="in" style="--w:.15s">'+(sp?'<a class="v" style="display:inline-block;padding:8px 16px" href="'+p.back+'">← Back to '+esc(p.page)+'</a>':'<button class="v back">← Back to products</button>')+'<h2>'+esc(p.name)+'</h2><dl>'+(sp?'':row('Product Code','DP-'+p.id.toUpperCase()))+row('Product Area (feet)',ask)+row('Safe Play Area (feet)',ask)+row('Kids',ask)+(sp?row('Details',esc(p.info)):row('Age',p.age+' years'))+(p.k==='multi-play'||p.k==='slides'?row('Platform height',ask):'')+row('Brand','Dhatri Play')+row('Equipment Type',p.type)+'</dl><p>'+(sp?'Configuration shown on our '+esc(p.page)+' page. Request a quote for sizes, materials and price.':p.desc)+'</p><button class="q">Request Quote</button><p class="a">Category: '+(sp?esc(p.page):C[p.k][2])+'</p></div></div>';
 scrollTo({top:0,behavior:'instant'})}
function details(p){listY=scrollY;location.hash='p='+p.id}
function field(l,n,extra){return '<label>'+l+'<input name="'+n+'" '+(extra||'')+'></label>'}
function quote(p){cur=p;file=null;
 open('<h3>Quote for '+esc(p.name)+'</h3><img src="'+p.img+'" alt=""><form>'+field('Quantity *','qty','type="number" min="1" value="1" required')+field('Your name *','name','required')+field('Phone *','phone','type="tel" required')+field('City / location *','city','required')+field('School / company','org')+
 '<label>Installation<select name="inst"><option>Required</option><option>Not required</option><option>Need advice</option></select></label><label class="f">Notes (colour, space size, timeline)<textarea name="note" rows="2"></textarea></label><button class="q f">Send on WhatsApp</button><button type="button" class="v f share" hidden>Share message with photo</button></form>');
 if(navigator.canShare&&window.File)fetch(p.img).then(function(r){return r.blob()}).then(function(b){var f=new File([b],'DP-'+p.id+'.jpg',{type:'image/jpeg'});var s=dlg.querySelector('.share');if(cur===p&&s&&navigator.canShare({files:[f]})){file=f;s.hidden=false}}).catch(function(){})}
function message(f){var v=function(n){return f.elements[n].value.trim()},p=cur,online=/^https?:$/.test(location.protocol)&&!/^(localhost|127\.)/.test(location.hostname);
 return ['Hello Dhatri Play, please send me a quotation.','','*PRODUCT DETAILS*','• Product: '+p.name,p.back?null:'• Model code: DP-'+p.id.toUpperCase(),'• Type: '+p.type,p.back?'• Details: '+p.info:'• Age group: '+p.age+' years','• Quantity: '+v('qty'),'','*CUSTOMER DETAILS*','• Name: '+v('name'),'• Phone: '+v('phone'),'• Location: '+v('city'),v('org')?'• School / company: '+v('org'):null,'• Installation: '+v('inst'),v('note')?'• Notes: '+v('note'):null,online?'\n*Product photo:* '+new URL(p.img,location.href).href:null,'','Please share price, delivery time and terms. Thank you.'].filter(function(l){return typeof l==='string'}).join('\n').replace(/\n{3,}/g,'\n\n')}
root.addEventListener('click',function(e){var t=e.target.closest('button');if(e.target.matches('article img'))return details(P.find(function(x){return x.id===e.target.closest('article').dataset.id}));if(e.target===dlg)return dlg.close();if(!t)return;var a=t.closest('article'),p=a?P.find(function(x){return x.id===a.dataset.id}):cur;
 if(t.classList.contains('back')){history.pushState('',document.title,location.pathname+location.search);show()}else if(t.dataset.jump)$('#cats').scrollIntoView({behavior:'smooth'});else if(t.dataset.filter)filter(t.dataset.filter);else if(t.dataset.go){filter(t.dataset.go);$('.bar').scrollIntoView({behavior:'smooth'})}else if(t.classList.contains('x'))dlg.close();else if(t.classList.contains('share'))dlg.querySelector('form').reportValidity()&&navigator.share({files:[file],text:message(dlg.querySelector('form'))}).catch(function(){});else if(t.closest('form'))return;else if(t.classList.contains('v'))details(p);else if(t.classList.contains('q'))quote(p)});
root.addEventListener('submit',function(e){e.preventDefault();var u='https://wa.me/'+WA+'?text='+encodeURIComponent(message(e.target));if(!window.open(u,'_blank'))location.href=u});
filter('all');
addEventListener('hashchange',show);addEventListener('popstate',show);show();
// open a category directly, e.g. products.html#c=swings
var hc=location.hash.match(/^#c=([\w-]+)/);if(hc&&(C[hc[1]]||X[hc[1]])){filter(hc[1]);var go=function(){$('.bar').scrollIntoView({behavior:'instant'})};setTimeout(go,0);addEventListener('load',go)}
if(window.IntersectionObserver&&!matchMedia('(prefers-reduced-motion:reduce)').matches){var io=new IntersectionObserver(function(es){var i=0;es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target;el.style.setProperty('--w',(i++%7)*.08+'s');el.classList.remove('wait');el.classList.add('in');io.unobserve(el);el.addEventListener('animationend',function(){el.classList.remove('in')},{once:true})})},{threshold:.1});
root.querySelectorAll('h2.s,.tile,.bar,article').forEach(function(el){el.classList.add('wait');io.observe(el)})}
})();
