(function(){
var C=window.INESTA_CONFIG||{},all=function(s){return document.querySelectorAll(s)};
all('[data-s]').forEach(function(a){var k=a.dataset.s,u=k==='whatsapp'?'https://wa.me/'+C.whatsapp+'?text='+encodeURIComponent(C.whatsappMessage||''):(C[k]||(C.social||{})[k]);if(u&&u!=='#')a.href=u});
var m=document.querySelector('#menu'),n=document.querySelector('#nav-drawer'),bd=document.querySelector('#nav-backdrop'),cl=document.querySelector('#nav-close');
var mob=matchMedia('(max-width:1100px)'),isOpen=false,touchY=0;
function syncAria(){if(mob.matches)n.setAttribute('aria-hidden',!isOpen);else n.removeAttribute('aria-hidden')}
function lockScroll(o){var root=document.documentElement;if(o){var sbw=window.innerWidth-root.clientWidth;document.body.style.paddingRight=sbw>0?sbw+'px':'';root.classList.add('nav-open')}else{root.classList.remove('nav-open');document.body.style.paddingRight=''}}
function set(o,moveFocus){if(o&&!mob.matches)return;if(o===isOpen)return;isOpen=o;n.classList.toggle('open',o);bd.classList.toggle('open',o);m.setAttribute('aria-expanded',o);bd.setAttribute('aria-hidden',!o);syncAria();lockScroll(o);if(o&&moveFocus&&cl)cl.focus({preventScroll:true});else if(!o&&moveFocus&&m)m.focus({preventScroll:true})}
syncAria();
m.onclick=function(e){set(!isOpen,e.detail===0)};
if(cl)cl.onclick=function(e){set(false,e.detail===0)};
bd.onclick=function(e){set(false,e.detail===0)};
n.onclick=function(e){if(e.target.closest('a'))set(false)};
document.addEventListener('keydown',function(e){if(isOpen&&e.key==='Escape')set(false,true)});
document.addEventListener('wheel',function(e){if(!isOpen)return;if(!n.contains(e.target)||n.scrollHeight<=n.clientHeight){e.preventDefault();return}var top=n.scrollTop<=0&&e.deltaY<0,bot=n.scrollTop+n.clientHeight>=n.scrollHeight-1&&e.deltaY>0;if(top||bot)e.preventDefault()},{passive:false});
document.addEventListener('touchstart',function(e){if(isOpen&&e.touches.length)touchY=e.touches[0].clientY},{passive:true});
document.addEventListener('touchmove',function(e){if(!isOpen||!e.touches.length)return;if(!n.contains(e.target)||n.scrollHeight<=n.clientHeight){e.preventDefault();return}var dy=e.touches[0].clientY-touchY,top=n.scrollTop<=0&&dy>0,bot=n.scrollTop+n.clientHeight>=n.scrollHeight-1&&dy<0;if(top||bot)e.preventDefault()},{passive:false});
mob.addEventListener('change',function(e){if(!e.matches)set(false);syncAria()});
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


// app flow: the line under a tab fills, then the next tab opens
(function(){var row=document.querySelector('#walkthrough .tabs'),tabs=[].slice.call(row.querySelectorAll('[role=tab]')),pans=document.querySelectorAll('#walkthrough .panel');
function show(i){tabs.forEach(function(x,k){x.setAttribute('aria-selected',k===i);pans[k].hidden=k!==i});row.scrollTo({left:tabs[i].offsetLeft-row.offsetLeft-(row.clientWidth-tabs[i].offsetWidth)/2,behavior:'smooth'})}
tabs.forEach(function(x,i){x.addEventListener('click',function(){show(i)});x.addEventListener('animationend',function(e){if(e.animationName==='fill')show((i+1)%tabs.length)})})})();

// styled dropdown; the real select stays in the form for sending and validation
(function(){var s=document.querySelector('#form select');if(!s)return;
var w=document.createElement('div'),b=document.createElement('div'),l=document.createElement('ul'),opts=[].slice.call(s.options).slice(1);
w.className='dd';b.className='dd-btn';b.tabIndex=0;l.id='dd-list';l.setAttribute('role','listbox');l.hidden=true;
[['role','combobox'],['aria-label','Property type'],['aria-controls','dd-list'],['aria-expanded','false']].forEach(function(a){b.setAttribute(a[0],a[1])});
s.parentNode.insertBefore(w,s);w.append(s,b,l);s.tabIndex=-1;s.setAttribute('aria-hidden','true');
var items=opts.map(function(o){var li=document.createElement('li');li.setAttribute('role','option');li.textContent=o.text;li.onclick=function(){pick(o.value);open(false);b.focus()};l.appendChild(li);return li});
function sync(){b.textContent=s.value||'Property type';b.classList.toggle('empty',!s.value);items.forEach(function(li,k){li.setAttribute('aria-selected',opts[k].value===s.value)})}
function pick(v){s.value=v;w.classList.remove('bad');sync()}
function open(v){l.hidden=!v;w.classList.toggle('open',v);b.setAttribute('aria-expanded',v)}
b.onclick=function(){open(l.hidden)};
b.onkeydown=function(e){var i=s.selectedIndex;if(e.key==='Enter'||e.key===' '){e.preventDefault();open(l.hidden)}else if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();i=Math.min(opts.length,Math.max(1,i+(e.key==='ArrowDown'?1:-1)));pick(s.options[i].value)}else if(e.key==='Escape'||e.key==='Tab')open(false)};
document.addEventListener('click',function(e){if(!w.contains(e.target))open(false)});
s.addEventListener('invalid',function(){w.classList.add('bad')});
s.form.addEventListener('reset',function(){setTimeout(sync)});sync()})();
