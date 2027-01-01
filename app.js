/* Bakayaro Library — navigation
   Home: solution subject cards (collapsed) + library drill-down.
   Library: Program -> Semester -> Subject -> Files (30 per page).
   Search shows matching results only, also 30 per page. No long lists. */
'use strict';
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmt=b=>{if(!b)return'';const u=['B','KB','MB','GB'];let i=0;while(b>=1024&&i<3){b/=1024;i++}return b.toFixed(b<10?1:0)+' '+u[i]};
const PAGE=30, VID=/\.(mp4|mkv|mov|webm|avi|m4v|flv)$/i;
const clean=n=>n.replace(/\.[A-Za-z0-9]{2,5}$/,'').replace(/[_-]+/g,' ').trim();
const icon=e=>{const x=(e[0].split('.').pop()||'').toLowerCase();
  return VID.test(e[0])?'VID':x==='pdf'?'PDF':['doc','docx'].includes(x)?'DOC':
  ['ppt','pptx'].includes(x)?'PPT':['xls','xlsx','csv'].includes(x)?'XLS':
  ['jpg','jpeg','png','gif','webp'].includes(x)?'IMG':['zip','rar','7z'].includes(x)?'ZIP':
  ['html','htm'].includes(x)?'HTML':e[5]==='Code'?'CODE':'FILE'};

/* ---------- Solutions: subject cards, collapsed ---------- */
async function loadSolutions(){
  try{
    const rows=await(await fetch('data/solutions.json?v=20270101f')).json();
    const groups={};
    rows.forEach(r=>{const k=(r.crumb.split('· ')[1]||'Solutions').trim();(groups[k]=groups[k]||[]).push(r)});
    $('sollist').innerHTML=Object.entries(groups).map(([k,rs])=>
      `<li class="solcard"><details><summary><span class="solname">${esc(k)}</span>
       <span class="solcount">${rs.length} file${rs.length>1?'s':''}</span></summary>
       <ul class="files">${rs.map(r=>`<li class="file"><span class="fic">${esc(r.icon)}</span>
         <div class="main"><div class="name" title="${esc(r.name)}">${esc(r.name)}</div></div>
         <div class="btns"><a class="btn primary" href="${r.read}">Read</a>
         <a class="btn" href="${r.open}" target="_blank" rel="noopener">Open</a>
         <a class="btn dl" href="${r.dl}" target="_blank" rel="noopener">Download</a></div></li>`).join('')}
       </ul></details></li>`).join('');
  }catch(e){$('sollist').innerHTML='<li class="file">Solutions could not load. <a href="index.html?v=20270101f">Tap to reload fresh</a>.</li>'}
}

/* ---------- Library drill-down ---------- */
const DATA_FILES=['data/bct.js','data/bei.js','data/bce.js','data/sagarmatha.js','data/codes.js','data/other.js'].map(f=>f+'?v=20270101f');
const loadScript=src=>new Promise((res,rej)=>{const t=document.createElement('script');t.src=src;t.onload=res;t.onerror=rej;document.head.appendChild(t)});
// Site-building junk never shown to users
const JUNK=/site assets|site files|link check|neon sensei (sem|site)|^(char \d|cursor|sora|source sans)/i;
let D=[],nav={prog:null,sem:null,subj:null},page=0,searching=false;

function pool(){ // current drill level rows, duplicates grouped
  let r=D.filter(e=>!JUNK.test(e[1])&&!JUNK.test(e[0]));
  if(nav.prog==='Videos')r=r.filter(e=>VID.test(e[0]));
  else if(nav.prog)r=r.filter(e=>e[2]===nav.prog);
  if(nav.sem!==null)r=r.filter(e=>String(e[3]||'')===String(nav.sem));
  if(nav.subj)r=r.filter(e=>(e[4]||'General')===nav.subj);
  return r;
}
function dedupe(rows){ // same title in same subject -> one row, "+N copies"
  const m=new Map();
  for(const e of rows){
    const k=(e[4]||'')+'|'+clean(e[0]).toLowerCase();
    const cur=m.get(k);
    if(!cur)m.set(k,{e,n:1});
    else{cur.n++;if((e[7]||0)>(cur.e[7]||0))cur.e=e}
  }
  return [...m.values()];
}
function fileRow({e,n}){
  const pdf=/\.pdf$/i.test(e[0]),html=/\.html?$/i.test(e[0]),vid=VID.test(e[0]);
  const main=vid?`player.html?id=${e[6]}&sec=${encodeURIComponent(e[2])}&subj=${encodeURIComponent(e[4]||'')}`
    :(pdf||html)?`viewer.html?id=${e[6]}&name=${encodeURIComponent(e[0])}&size=${e[7]||0}`
    :`https://drive.google.com/file/d/${e[6]}/preview`;
  const crumb=[e[2],e[3]?'Semester '+e[3]:'',e[4],e[5]].filter(Boolean).join(' · ');
  return `<li class="file"><span class="fic">${icon(e)}</span>
    <div class="main"><div class="name">${esc(clean(e[0]))}${n>1?` <span class="dup">+${n-1} cop${n>2?'ies':'y'}</span>`:''}</div>
    <div class="crumb">${esc(crumb)}${e[7]?' · '+fmt(e[7]):''}</div></div>
    <div class="btns"><a class="btn primary" href="${main}"${vid||pdf||html?'':' target="_blank" rel="noopener"'}>${vid?'Play':(pdf||html)?'Read':'Preview'}</a>
    <a class="btn" href="https://drive.google.com/file/d/${e[6]}/view" target="_blank" rel="noopener">Open</a>
    <a class="btn dl" href="https://drive.google.com/uc?export=download&id=${e[6]}" target="_blank" rel="noopener">Download</a></div></li>`;
}
function cards(items,onclick){ // items: [label, sublabel, value]
  return `<div class="folders">${items.map(([label,sub,v])=>
    `<button class="folder" data-v="${esc(v)}"><span class="fname">${esc(label)}</span>
     <span class="fcount">${esc(sub)}</span></button>`).join('')}</div>`;
}
function crumbs(){
  const parts=[['Library','home']];
  if(nav.prog)parts.push([nav.prog,'prog']);
  if(nav.sem!==null)parts.push([nav.sem===''?'General':'Semester '+nav.sem,'sem']);
  if(nav.subj)parts.push([nav.subj,'subj']);
  $('crumbs').innerHTML=searching?'<span>Search results</span>'
    :parts.map(([l,k],i)=>i<parts.length-1
      ?`<button class="crumbbtn" data-k="${k}">${esc(l)}</button><span class="sep">›</span>`
      :`<span class="here">${esc(l)}</span>`).join('');
  document.querySelectorAll('.crumbbtn').forEach(b=>b.onclick=()=>{
    if(b.dataset.k==='home')nav={prog:null,sem:null,subj:null};
    if(b.dataset.k==='prog'){nav.sem=null;nav.subj=null}
    if(b.dataset.k==='sem')nav.subj=null;
    page=0;render()});
}
function pager(total){
  const pages=Math.ceil(total/PAGE);
  $('pager').innerHTML=pages>1
    ?`<button class="btn" id="prev" ${page===0?'disabled':''}>← Prev</button>
      <span>Page ${page+1} of ${pages}</span>
      <button class="btn" id="next" ${page>=pages-1?'disabled':''}>Next →</button>`:'';
  const p=$('prev'),n=$('next');
  if(p)p.onclick=()=>{page--;render();$('library').scrollIntoView()};
  if(n)n.onclick=()=>{page++;render();$('library').scrollIntoView()};
}
function showFiles(rows,label){
  const items=dedupe(rows);
  $('count').textContent=`${label} · ${items.length.toLocaleString()} file${items.length===1?'':'s'}`;
  $('list').innerHTML=items.slice(page*PAGE,page*PAGE+PAGE).map(fileRow).join('')
    ||'<li class="file">Nothing here.</li>';
  pager(items.length);
}
function render(){
  crumbs();
  const q=$('q').value.trim().toLowerCase();
  searching=q.length>=2;
  if(searching){
    const r=D.filter(e=>!JUNK.test(e[1])&&!JUNK.test(e[0])&&
      (e[0]+' '+e[4]+' '+e[2]).toLowerCase().includes(q));
    crumbs();showFiles(r,'Search');return;
  }
  const r=pool();
  if(!nav.prog){ // Program cards
    const progs=['BCT','BEI','BCE','Sagarmatha','Codes','Videos'];
    $('count').textContent='Pick a program';
    $('list').innerHTML=`<li class="cardsli">${cards(progs.map(p=>{
      const n=p==='Videos'?r.filter(e=>VID.test(e[0])).length:r.filter(e=>e[2]===p).length;
      return [p,n.toLocaleString()+' files',p]}))}</li>`;
    pager(0);
    document.querySelectorAll('#list .folder').forEach(b=>b.onclick=()=>{nav.prog=b.dataset.v;page=0;render()});
  }else if(nav.sem===null){ // Semester cards
    const sems=[...new Set(r.map(e=>String(e[3]||'')))].sort();
    if(sems.length<=1){nav.sem=sems[0]||'';render();return}
    $('count').textContent='Pick a semester';
    $('list').innerHTML=`<li class="cardsli">${cards(sems.map(s=>{
      const n=r.filter(e=>String(e[3]||'')===s).length;
      return [s?'Semester '+s:'General',n.toLocaleString()+' files',s]}))}</li>`;
    pager(0);
    document.querySelectorAll('#list .folder').forEach(b=>b.onclick=()=>{nav.sem=b.dataset.v;page=0;render()});
  }else if(!nav.subj){ // Subject cards
    const subs=[...new Set(r.map(e=>e[4]||'General'))].sort();
    if(subs.length<=1){nav.subj=subs[0]||'General';render();return}
    $('count').textContent='Pick a subject';
    $('list').innerHTML=`<li class="cardsli">${cards(subs.map(s=>{
      const n=r.filter(e=>(e[4]||'General')===s).length;
      return [s,n.toLocaleString()+' files',s]}))}</li>`;
    pager(0);
    document.querySelectorAll('#list .folder').forEach(b=>b.onclick=()=>{nav.subj=b.dataset.v;page=0;render()});
  }else showFiles(r,nav.subj);
}

/* ---------- Wiring ---------- */
document.querySelectorAll('.topnav button').forEach(b=>b.onclick=()=>{
  const s=b.dataset.s;
  nav={prog:s==='All'?null:s,sem:null,subj:null};page=0;$('q').value='';
  document.querySelectorAll('.topnav button').forEach(x=>x.classList.toggle('on',x===b));
  render();$('library').scrollIntoView({behavior:'smooth'})});
const vq=document.querySelector('[data-quick="Videos"]');
if(vq)vq.onclick=()=>{nav={prog:'Videos',sem:null,subj:null};page=0;render()};
let deb;$('q').addEventListener('input',()=>{clearTimeout(deb);deb=setTimeout(()=>{page=0;render()},180)});
loadSolutions();
(async()=>{$('count').textContent='Loading library…';
  for(const f of DATA_FILES){try{await loadScript(f)}catch(e){}}
  D=window.DATA||[];if(!D.length){$('count').innerHTML='Library data could not load. <a href="index.html?v=20270101f">Tap to reload fresh</a>.';$('list').innerHTML='<li class="file">Check connection, then reload. Solutions above still work.</li>'}else render()})();
