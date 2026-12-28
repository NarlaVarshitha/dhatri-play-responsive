(function(){
var chips=document.querySelectorAll('.chips button'),cards=document.querySelectorAll('.ph-card');
chips.forEach(function(b){b.onclick=function(){chips.forEach(function(x){x.setAttribute('aria-pressed',x===b)});cards.forEach(function(c){c.hidden=b.dataset.f!=='all'&&c.dataset.g!==b.dataset.f;c.classList.add('in')})}});
})();
