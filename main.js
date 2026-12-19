(function(){
var b=document.getElementById('burger'),n=document.getElementById('nav');
function tog(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Tutup menu':'Buka menu')}
b.addEventListener('click',function(){tog(!n.classList.contains('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a'))tog(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')tog(false)});
})();
(function(){
var H=window.HOURS||{},names=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
function now(){var p=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',weekday:'short',hour:'2-digit',minute:'2-digit',hour12:false}).formatToParts(new Date()),o={};p.forEach(function(x){o[x.type]=x.value});
 return {d:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].indexOf(o.weekday),m:(+o.hour%24)*60+(+o.minute)}}
function fmt(h){return ('0'+h).slice(-2)+'.00'}
function upd(){if(!Object.keys(H).length)return;var n=now(),t=H[n.d],txt,cls;
 if(t&&t[0]===0&&t[1]===24){txt='Buka 24 jam (menurut WhatsApp Business)';cls='open'}
 else if(t&&n.m>=t[0]*60&&n.m<t[1]*60){txt='Buka sekarang · tutup pukul '+fmt(t[1]);cls='open'}
 else{cls='closed';var k=n.d,add=0;
  if(t&&n.m<t[0]*60){txt='Tutup · buka hari ini pukul '+fmt(t[0])}
  else{do{k=(k+1)%7;add++}while(!H[k]&&add<8);txt='Tutup · buka '+(add===1?'besok':names[k])+' pukul '+fmt(H[k][0])}}
 document.querySelectorAll('.status').forEach(function(s){s.textContent=txt;s.className='status '+cls});
 document.querySelectorAll('.hours tr').forEach(function(r){r.classList.toggle('today',+r.dataset.d===n.d)})}
window.refreshStatus=upd;upd();setInterval(upd,60000);
})();

(function(){
var h=document.querySelector('.hd');function sc(){h.classList.toggle('solid',window.scrollY>40)}sc();window.addEventListener('scroll',sc,{passive:true});
var els=document.querySelectorAll('.rv-up');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(x){if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});els.forEach(function(e){io.observe(e)})}
else els.forEach(function(e){e.classList.add('in')});
})();
