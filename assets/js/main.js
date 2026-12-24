(function(){
var C=window.INESTA_CONFIG||{},all=function(s){return document.querySelectorAll(s)};
all('[data-s]').forEach(function(a){var k=a.dataset.s,u=k==='whatsapp'?'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(C.whatsappMessage||''):(C[k]||(C.social||{})[k]);if(u&&u!=='#')a.href=u});
var m=document.querySelector('#menu'),n=document.querySelector('nav');
function set(o){n.classList.toggle('open',o);m.setAttribute('aria-expanded',o)}
m.onclick=function(){set(!n.classList.contains('open'))};n.onclick=function(e){if(e.target.closest('a'))set(false)};
var t=all('[role=tab]'),p=all('.panel');
var cur=0,box=document.querySelector('#walkthrough'),calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
function go(i){cur=i;t.forEach(function(x,k){x.setAttribute('aria-selected',i===k);p[k].hidden=i!==k})}
t.forEach(function(x,i){x.onclick=function(){go(i)};x.querySelector('i').onanimationend=function(){}});
var seen=false,over=false;function hold(){box.classList.toggle('paused',over||!seen)}hold();
new IntersectionObserver(function(e){seen=e[0].isIntersecting;hold()},{threshold:.15}).observe(box);
p.forEach(function(x){x.onmouseenter=x.onfocusin=function(){over=true;hold()};x.onmouseleave=x.onfocusout=function(){over=false;hold()}});
var io=new IntersectionObserver(function(e){e.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.1});
all('.title,.card,.step>*,.cta>*,.cols>div').forEach(function(x,i){x.classList.add('rv');x.style.transitionDelay=(i%4)*.08+'s';x.addEventListener('transitionend',function(){x.style.transitionDelay='0s'});io.observe(x)});
var ml=document.querySelector('[data-mail]'),tl=document.querySelector('[data-tel]');
ml.href='mailto:'+C.email;ml.querySelector('span').textContent=C.email;tl.href='tel:'+C.phoneRaw;tl.querySelector('span').textContent=C.phone;
document.querySelector('#form').onsubmit=function(e){e.preventDefault();var d=new FormData(e.target);
if(C.formEndpoint){fetch(C.formEndpoint,{method:'POST',body:d,headers:{Accept:'application/json'}}).then(function(r){if(!r.ok)throw 0;e.target.textContent='Thank you! We will contact you soon.'}).catch(function(){alert('Could not send. Please email '+C.email)})}
else location.href='mailto:'+C.email+'?subject=iNESTA demo request&body='+encodeURIComponent('Name: '+d.get('name')+'\nPhone: '+d.get('phone')+'\nEmail: '+d.get('email')+'\nProperty: '+d.get('property')+'\nMessage: '+d.get('message'))};
})();


// app flow: tabs change slowly on their own
(function(){var sec=document.querySelector('#walkthrough'),row=sec.querySelector('.tabs'),tabs=[].slice.call(row.querySelectorAll('[role=tab]')),pans=sec.querySelectorAll('.panel'),seen=false,hold=false,timer;
function show(i){tabs.forEach(function(x,k){x.setAttribute('aria-selected',k===i);pans[k].hidden=k!==i});row.scrollTo({left:tabs[i].offsetLeft-row.offsetLeft-(row.clientWidth-tabs[i].offsetWidth)/2,behavior:'smooth'})}
function run(){clearInterval(timer);timer=setInterval(function(){if(!seen||hold||document.hidden)return;var i=tabs.findIndex(function(x){return x.getAttribute('aria-selected')==='true'});show((i+1)%tabs.length)},5000)}
tabs.forEach(function(x,i){x.addEventListener('click',function(){show(i);run()})});
sec.addEventListener('pointerenter',function(e){if(e.pointerType==='mouse')hold=true});sec.addEventListener('pointerleave',function(){hold=false});
new IntersectionObserver(function(e){seen=e[0].isIntersecting},{threshold:.2}).observe(sec);
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)run()})();
