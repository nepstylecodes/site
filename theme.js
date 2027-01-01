(function(){var k='bakayaro-theme';function cur(){return document.documentElement.dataset.theme||'dark'}
function label(){var b=document.getElementById('themeToggle');if(b){b.textContent=cur()==='dark'?'☀ Light':'☾ Dark';b.setAttribute('aria-label','Switch to '+(cur()==='dark'?'light':'dark')+' mode')}}
document.addEventListener('DOMContentLoaded',function(){label();var b=document.getElementById('themeToggle');
if(b)b.addEventListener('click',function(){var n=cur()==='dark'?'light':'dark';document.documentElement.dataset.theme=n;
try{localStorage.setItem(k,n)}catch(e){}label()})});
try{matchMedia('(prefers-color-scheme: light)').addEventListener('change',function(e){
if(!localStorage.getItem(k)){document.documentElement.dataset.theme=e.matches?'light':'dark';label()}})}catch(e){}
})();
