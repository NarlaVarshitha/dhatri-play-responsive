(function(){
function press(list,b){list.forEach(function(x){x.setAttribute('aria-pressed',x===b)})}
var chips=document.querySelectorAll('.chips button'),tabs=document.querySelectorAll('.tabs button');
chips.forEach(function(b){b.onclick=function(){press(chips,b);document.querySelectorAll('.logos figure').forEach(function(f){f.hidden=b.dataset.f!=='all'&&f.dataset.s!==b.dataset.f;f.classList.add('in')})}});
tabs.forEach(function(b){b.onclick=function(){press(tabs,b);document.querySelectorAll('.q').forEach(function(q){q.classList.toggle('on',q.id===b.dataset.q)})}});
})();
