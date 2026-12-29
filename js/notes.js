const $=s=>document.querySelector(s)
$('#mode').onclick=()=>{
  const root=document.documentElement
  root.dataset.mode=root.dataset.mode==='dark'?'light':'dark'
  try{localStorage.setItem('ccro-theme',root.dataset.mode)}catch{}
}
const buttons=document.querySelectorAll('.filters button'),stories=document.querySelectorAll('.story'),more=$('.more')
function show(topic,expand){
  stories.forEach((a,i)=>a.hidden=topic?topic!==a.dataset.topic:!expand&&i>=10)
  if(more)more.hidden=!!topic||expand
}
buttons.forEach((b,i)=>b.onclick=()=>{
  buttons.forEach(el=>el.setAttribute('aria-pressed',el===b))
  show(i?b.textContent:'',false)
})
if(more)more.onclick=()=>show('',true)
let data
const dialog=$('dialog'),results=$('#results'),q=$('#q')
function render(){
  const needle=q.value.trim().toLowerCase()
  results.replaceChildren()
  for(const [title,url,topic,date,desc] of data){
    if(![title,topic,date,desc].join(' ').toLowerCase().includes(needle))continue
    const a=document.createElement('a'),stamp=document.createElement('small')
    a.href=url;stamp.textContent=topic+' · '+date;a.append(title,stamp);results.append(a)
  }
  if(!results.children.length)results.textContent='没有找到相关文章，试试其他关键词。'
}
$('#search').onclick=async()=>{
  dialog.showModal();q.value='';q.focus()
  results.textContent='正在读取索引…'
  try{data??=await fetch('/catalog.json').then(r=>r.json());render()}
  catch{results.textContent='暂时无法读取索引，请稍后重试。'}
}
$('#close').onclick=()=>dialog.close()
q.oninput=()=>{if(data)render()}
document.addEventListener('keydown',e=>{
  if(e.key==='/'&&!dialog.open&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&!e.target.closest('input,textarea,[contenteditable]')){e.preventDefault();$('#search').click()}
})
