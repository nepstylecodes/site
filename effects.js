// Bakayaro effects: GSAP (https://gsap.com, standard no-charge license) premium motion + cursor.
(function(){
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
document.querySelectorAll('.rv').forEach(function(el){el.classList.add('in')});
if(window.gsap&&!reduced){
 gsap.from('.hero .eyebrow,.hero h1,.hero .tag,.quick .qbtn',{y:22,opacity:0,duration:.85,stagger:.09,ease:'power3.out',clearProps:'transform,opacity'});
 gsap.from('.panel',{y:26,opacity:0,duration:.8,stagger:.12,ease:'power3.out',delay:.15,clearProps:'transform,opacity'});
 document.addEventListener('mouseover',function(e){var r=e.target.closest('.file,.folder,.qbtn');if(r)gsap.to(r,{x:3,duration:.25,ease:'power2.out'})});
 document.addEventListener('mouseout',function(e){var r=e.target.closest('.file,.folder,.qbtn');if(r)gsap.to(r,{x:0,duration:.3,ease:'power2.out'})});
}
if(matchMedia('(pointer:coarse)').matches)return;
var c=document.createElement('div');c.id='cursor';document.body.appendChild(c);
var x=innerWidth/2,y=innerHeight/2,tx=x,ty=y;
addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY});
(function loop(){x+=(tx-x)*.22;y+=(ty-y)*.22;c.style.left=x+'px';c.style.top=y+'px';requestAnimationFrame(loop)})();
document.addEventListener('mouseover',function(e){c.classList.toggle('big',!!e.target.closest('a,button,.folder,.file,input,select,li,summary'))});
})();
