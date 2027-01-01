const DATA_FILES=['data/bct.js','data/bei.js','data/bce.js','data/sagarmatha.js','data/codes.js','data/other.js'];
const loadScript=src=>new Promise((res,rej)=>{const t=document.createElement('script');t.src=src;t.onload=res;t.onerror=rej;document.head.appendChild(t)});
async function loadSolutions(){try{const rows=await(await fetch('data/solutions.json')).json();
const groups={};rows.forEach(r=>{const k=r.crumb.split('· ')[1]||'Solutions';(groups[k]=groups[k]||[]).push(r)});
document.getElementById('sollist').innerHTML=Object.entries(groups).map(([k,rs],gi)=>`<li class="solgroup"><details${gi===0?' open':''}><summary>${k}<span>${rs.length}</span></summary><ul class="files">`+rs.map(r=>`<li class="file"><span class="fic">${r.icon}</span><div class="main"><div class="name">${r.name}</div><div class="crumb">${r.crumb}</div></div><div class="btns"><a class="btn primary" href="${r.read}">Read</a><a class="btn" href="${r.open}" target="_blank" rel="noopener">Open</a><a class="btn dl" href="${r.dl}" target="_blank" rel="noopener">Download</a></div></li>`).join('')+'</ul></details></li>').join('');
}catch(e){document.getElementById('sollist').innerHTML='<li class="file">Solutions could not load. Refresh.</li>'}}
loadSolutions();
let D=[];let sec='All';const $=id=>document.getElementById(id);
const fmt=b=>{if(!b)return'';const u=['B','KB','MB','GB'];let i=0;while(b>=1024&&i<3){b/=1024;i++}return b.toFixed(b<10?1:0)+' '+u[i]};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function buildFolders(){const max=Math.max(...[1,2,3,4,5,6,7,8].map(n=>D.filter(e=>e[3]==String(n)).length),1);
$('semgrid').innerHTML=[1,2,3,4,5,6,7,8].map(n=>{const r=D.filter(e=>e[3]==String(n));
return `<button class="folder" data-sem="${n}"><span class="fcode">SEMESTER 0${n}</span><span class="fname">Semester ${n}</span><span class="fcount">${r.length.toLocaleString()} files · ${r.filter(e=>/\.pdf$/i.test(e[0])).length.toLocaleString()} PDFs · ${r.filter(e=>e[5]==='Video').length.toLocaleString()} videos</span><span class="fbar"><i style="width:${Math.round(r.length/max*100)}%"></i></span></button>`}).join('');
document.querySelectorAll('#semgrid .folder').forEach(t=>t.onclick=()=>{$('sem').value=t.dataset.sem;render();$('libtitle').scrollIntoView({behavior:'smooth'})});}
function render(){const q=$('q').value.toLowerCase(),sem=$('sem').value,typ=$('typ').value;
const r=D.filter(e=>{if(sec==='Online IOE'&&!['BCT','BEI','BCE'].includes(e[2]))return false;
if(sec==='Videos'&&!/\.(mp4|mkv|mov|webm|avi|m4v|flv)$/i.test(e[0]))return false;
if(!['All','Online IOE','Videos'].includes(sec)&&e[2]!==sec)return false;
if(sem&&e[3]!==sem)return false;if(typ&&e[5]!==typ)return false;
return !q||(e[0]+' '+e[1]+' '+e[4]).toLowerCase().includes(q)});
$('count').innerHTML='<b>'+r.length.toLocaleString()+'</b> files'+(r.length>200?' · showing first 200, refine search':'');
const icon=e=>{const x=(e[0].split('.').pop()||'').toLowerCase();
return /\.(mp4|mkv|mov|webm|avi|m4v|flv)$/i.test(e[0])?'VID':x==='pdf'?'PDF':['doc','docx'].includes(x)?'DOC':['ppt','pptx'].includes(x)?'PPT':['xls','xlsx','csv'].includes(x)?'XLS':['jpg','jpeg','png','gif','webp'].includes(x)?'IMG':['zip','rar','7z'].includes(x)?'ZIP':['html','htm'].includes(x)?'HTML':e[5]==='Code'?'CODE':'FILE'};
const clean=n=>n.replace(/\.[A-Za-z0-9]{2,5}$/,'').replace(/[_-]+/g,' ').trim();
const crumb=e=>[e[2],e[3]?'Semester '+e[3]:'',e[4],e[5]].filter(Boolean).join(' · ');
const groups={};r.slice(0,200).forEach(e=>{const k=[e[2],e[3]?'Semester '+e[3]:'',e[4]||'General'].filter(Boolean).join(' · ');(groups[k]=groups[k]||[]).push(e)});
$('list').innerHTML=Object.entries(groups).map(([k,rows])=>`<li class="grouphead">${esc(k)}<span>${rows.length}</span></li>`+rows.map(e=>{const pdf=/\.pdf$/i.test(e[0]),html=/\.html?$/i.test(e[0]),vid=/\.(mp4|mkv|mov|webm|avi|m4v|flv)$/i.test(e[0]);
const main=vid?'player.html?id='+e[6]+'&sec='+encodeURIComponent(e[2])+'&subj='+encodeURIComponent(e[4])
:(pdf||html)?'viewer.html?id='+e[6]+'&name='+encodeURIComponent(e[0])
:'https://drive.google.com/file/d/'+e[6]+'/preview';
return `<li class="file"><span class="fic">${icon(e)}</span><div class="main"><div class="name">${esc(clean(e[0]))}</div><div class="crumb">${esc(crumb(e))}${e[7]?' · '+fmt(e[7]):''}</div></div>
<div class="btns"><a class="btn primary" href="${main}"${vid||pdf||html?'':' target="_blank" rel="noopener"'}>${vid?'Play':(pdf||html)?'Read':'Preview'}</a>
<a class="btn" href="https://drive.google.com/file/d/${e[6]}/view" target="_blank" rel="noopener">Open</a>
<a class="btn dl" href="https://drive.google.com/uc?export=download&id=${e[6]}" target="_blank" rel="noopener">Download</a></div></li>`}).join('')).join('')
||'<li class="file">No files match. Clear search or filters.</li>'}
document.querySelector('[data-quick="Videos"]').onclick=()=>{sec='Videos';document.querySelectorAll('.topnav button').forEach(x=>x.classList.toggle('on',x.dataset.s==='Videos'));render()};
document.querySelectorAll('.topnav button').forEach(b=>b.onclick=()=>{sec=b.dataset.s;
document.querySelectorAll('.topnav button').forEach(x=>x.classList.toggle('on',x===b));render()});
['q','sem','typ'].forEach(id=>$(id).addEventListener('input',render));
(async()=>{document.getElementById('count').textContent='Loading library…';for(const f of DATA_FILES)await loadScript(f);D=window.DATA||[];buildFolders();render()})();
