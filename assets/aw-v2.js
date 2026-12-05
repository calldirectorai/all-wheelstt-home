(function(){
var d=document;d.querySelectorAll('.yr').forEach(function(n){n.textContent=new Date().getFullYear();});
/* menu */
var mn=d.getElementById('mnav');function mo(){mn.classList.add('open');d.body.style.overflow='hidden';}function mc(){mn.classList.remove('open');d.body.style.overflow='';}
d.getElementById('mopen').addEventListener('click',mo);d.getElementById('mclose').addEventListener('click',mc);mn.querySelectorAll('a').forEach(function(a){a.addEventListener('click',mc);});
var dd=d.getElementById('dd'),ddb=d.getElementById('ddb');ddb.addEventListener('click',function(ev){ev.stopPropagation();var o=dd.classList.toggle('open');ddb.setAttribute('aria-expanded',o);});
d.addEventListener('click',function(ev){if(!dd.contains(ev.target)){dd.classList.remove('open');ddb.setAttribute('aria-expanded','false');}});
d.addEventListener('keydown',function(ev){if(ev.key==='Escape'){dd.classList.remove('open');mc();}});
/* open now (America/New_York) */
try{var es=d.documentElement.lang==='es';var p=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',weekday:'short',hour:'numeric',minute:'numeric',hour12:false}).formatToParts(new Date());var g={};p.forEach(function(x){g[x.type]=x.value;});
var wd=g.weekday,m=(+g.hour%24)*60+(+g.minute);var sch={Mon:[570,1080],Tue:[570,1080],Wed:[570,1080],Thu:[570,1080],Fri:[570,1080],Sat:[600,900],Sun:null};var s=sch[wd];
var open=s&&m>=s[0]&&m<s[1];var dot=d.getElementById('odot'),st=d.getElementById('ostate'),oh=d.getElementById('ohours');
function fmt(x){var h=Math.floor(x/60),mm=x%60,ap=h>=12?'PM':'AM';h=h%12||12;return h+(mm?':'+(mm<10?'0':'')+mm:'')+' '+ap;}
if(open){st.textContent=es?'Abierto ahora':'Open now';oh.textContent=(es?'hasta las ':'until ')+fmt(s[1]);}
else{dot.classList.add('closed');st.textContent=es?'Cerrado ahora':'Closed now';var nx=(wd==='Sat'&&m>=900)||wd==='Sun'?(es?'abre el lunes 9:30 AM':'opens Monday 9:30 AM'):(s&&m<s[0]?(es?'abre hoy ':'opens today ')+fmt(s[0]):(wd==='Fri'?(es?'abre el sábado 10 AM':'opens Saturday 10 AM'):(es?'abre mañana 9:30 AM':'opens tomorrow 9:30 AM')));oh.textContent='· '+nx;}
var key=wd==='Sun'?'sun':(wd==='Sat'?'sat':'wk');d.querySelectorAll('.hours tr[data-d="'+key+'"]').forEach(function(r){r.classList.add('today');});}catch(x){}
/* reveal */
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.add('in');io.unobserve(en.target);}});},{rootMargin:'0px 0px -8% 0px'});d.querySelectorAll('.reveal').forEach(function(n){io.observe(n);});}else{d.querySelectorAll('.reveal').forEach(function(n){n.classList.add('in');});}
d.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.addEventListener('click',function(){if(window.gtag)gtag('event','call_click',{event_category:'engagement',event_label:location.pathname});});});

/* drive scene */
(function(){var dv=d.getElementById('drive');if(!dv)return;var steps=dv.querySelectorAll('.dv-steps li'),bar=dv.querySelector('.dv-bar i'),mn=dv.querySelector('.dv-min'),ts=[];
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
function clear(){ts.forEach(clearTimeout);ts=[];}
function fin(){steps.forEach(function(s){s.classList.add('on');});bar.style.transition='none';bar.style.width='100%';mn.textContent='10';dv.classList.add('done');}
function run(){clear();dv.classList.remove('go','done');steps.forEach(function(s){s.classList.remove('on');});bar.style.transition='none';bar.style.width='0';mn.textContent='0';void dv.offsetWidth;
if(rm){fin();return;}dv.classList.add('go');bar.style.transition='width 4.2s linear';ts.push(setTimeout(function(){bar.style.width='100%';},300));
[300,1700,3200].forEach(function(t,i){ts.push(setTimeout(function(){steps[i].classList.add('on');},t));});
for(var k=1;k<=10;k++){(function(k){ts.push(setTimeout(function(){mn.textContent=k;},300+k*420));})(k);}
ts.push(setTimeout(function(){dv.classList.add('done');},4600));}
dv.querySelector('.dv-replay').addEventListener('click',run);
if('IntersectionObserver' in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){run();o.disconnect();}},{threshold:.35});o.observe(dv);}else run();})();
/* intake: zero-spam layers 1-5 */
var WH='https://app.calldirector.ai/api/webhooks/flow/7221/f0be5939bca6591672748995eef79b6c288f7114d302b301306f1867a7f0ba13';var T0=Date.now();var panel=d.querySelector('.ipanel');if(!panel)return;
var host=panel.querySelector('.form-host'),opener=panel.querySelector('[data-open-form]'),thanks=panel.querySelector('.thanks'),tpl=d.getElementById('aw-form-tpl');
var es2=d.documentElement.lang==='es';var st2={loaded:false,human:false,timer:null,closeT:null,thanksT:null};var label=opener.innerHTML;
['pointerdown','touchstart','keydown'].forEach(function(ev){d.addEventListener(ev,function(x){if(x.isTrusted)st2.human=true;},{passive:true});});
function load(){if(st2.loaded)return;if(navigator.webdriver){opener.outerHTML='<a class="btn btn-gold opener" href="tel:+12406698558">Call (240) 669-8558</a>';return;}
var wait=3000-(Date.now()-T0);if(wait>0){opener.textContent=es2?'Un momento...':'One moment...';clearTimeout(st2.timer);st2.timer=setTimeout(load,wait+50);return;}
st2.loaded=true;opener.hidden=true;host.hidden=false;host.innerHTML=tpl.innerHTML;wire(host.querySelector('form'));var f=host.querySelector('#f-name');if(f)f.focus();}
opener.addEventListener('click',function(x){if(!x.isTrusted||!st2.human)return;load();});
d.querySelectorAll('a[href$="#get-started"]').forEach(function(a){a.addEventListener('click',function(){});});
function resetAll(){clearTimeout(st2.timer);clearTimeout(st2.closeT);host.innerHTML='';host.hidden=true;opener.hidden=false;opener.innerHTML=label;st2.loaded=false;}
function done(){window.dispatchEvent(new Event('aw-form:submitted'));if(window.gtag)gtag('event','generate_lead',{event_category:'form',event_label:panel.getAttribute('data-src')});
var f=host.querySelector('form');if(f)f.innerHTML='<p class="thanks">'+(es2?'¡Recibido! Le llamaremos pronto.':'Got it! We\'ll call you shortly.')+'</p>';
st2.closeT=setTimeout(function(){resetAll();thanks.textContent=es2?'Gracias. Su solicitud fue enviada.':'Thank you. Your request was sent.';thanks.hidden=false;clearTimeout(st2.thanksT);st2.thanksT=setTimeout(function(){thanks.hidden=true;thanks.textContent='';},12000);},3500);}
window.addEventListener('pageshow',function(x){if(x.persisted){resetAll();thanks.hidden=true;}});
function wire(form){var t0=Date.now(),err=form.querySelector('.ferr'),btn=form.querySelector('button[type=submit]');
function bad(m){err.textContent=m;return false;}
form.addEventListener('submit',function(ev){ev.preventDefault();err.textContent='';
var name=form.querySelector('#f-name').value.trim(),ph=form.querySelector('#f-phone').value.replace(/\D/g,''),em=form.querySelector('#f-email').value.trim(),sv=form.querySelector('#f-svc').value,msg=form.querySelector('#f-msg').value.trim(),hp=form.querySelector('#f-hp').value;
if(ph.length===11&&ph.charAt(0)==='1')ph=ph.slice(1);
if(!/^[A-Za-zÀ-ɏ][A-Za-zÀ-ɏ'’.\- ]{1,79}$/.test(name))return bad(es2?'Escriba su nombre completo.':'Please enter your full name.');
if(!/^[2-9]\d{9}$/.test(ph))return bad(es2?'Escriba un teléfono válido de 10 dígitos.':'Please enter a valid 10-digit phone number.');
if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)||em.length>100)return bad(es2?'Escriba un correo válido.':'Please enter a valid email address.');
if(!sv)return bad(es2?'Elija el servicio que necesita.':'Please choose the service you need.');
if(/https?:\/\/|www\./i.test(msg))return bad(es2?'Sin enlaces web, por favor.':'Please leave out web links.');
try{if(Date.now()-(+localStorage.getItem('aw_last')||0)<60000)return bad(es2?'Su solicitud ya fue enviada. Espere un minuto.':'Your request was just sent. Please wait a minute.');}catch(x){}
if(hp||Date.now()-t0<2500){return done();}
btn.disabled=true;btn.textContent=es2?'Enviando...':'Sending...';
var body={contactName:name,contactPhone:'+1'+ph,contactEmail:em,requester_name:name,requester_email:em,webhook_service:sv,webhook_message:msg,webhook_source:panel.getAttribute('data-src'),webhook_page:location.pathname,webhook_elapsed:String(Math.round((Date.now()-t0)/1000)),webhook_human:'awv4'};
fetch(WH,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}).then(function(r){if(r.status>=200&&r.status<300){try{localStorage.setItem('aw_last',String(Date.now()));}catch(x){}done();}else throw 0;}).catch(function(){btn.disabled=false;btn.textContent=es2?'Enviar solicitud':'Send my request';bad(es2?'Algo salió mal. Llame al (240) 669-8558.':'Something went wrong. Please call (240) 669-8558.');});});}
})();