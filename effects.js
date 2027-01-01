// Bakayaro v3 effects: custom cursor ring + reveal-on-scroll. No mascot.
(function(){if(matchMedia('(pointer:coarse)').matches)return;
var c=document.createElement('div');c.id='cursor';document.body.appendChild(c);
var x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});
(function loop(){x+=(tx-x)*.22;y+=(ty-y)*.22;c.style.left=x+'px';c.style.top=y+'px';requestAnimationFrame(loop)})();
document.addEventListener('mouseover',function(e){
c.classList.toggle('big',!!e.target.closest('a,button,.folder,.file,input,select,li'))});
var io=new IntersectionObserver(function(es){es.forEach(function(e){
if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
document.querySelectorAll('.rv').forEach(function(el){io.observe(el)})})();
