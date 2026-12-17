// No automatic rewrite on load. Validate before every commit, including imports.
let snapshot=null,writable=true,firstWrite=true
function temporary(){
 writable=false
 if(!document.querySelector('#notice'))document.querySelector('header').insertAdjacentHTML('afterend','<center id="notice">存档无法安全写入，已保留原文件。当前更改仅在本页有效，请导出备份。</center>')
}
const natural=x=>Number.isSafeInteger(x)&&x>=0
const plain=x=>!!x&&typeof x==='object'&&!Array.isArray(x)
const ids=x=>Array.isArray(x)&&x.every(natural)
const wordKey=x=>typeof x==='string'&&/^\d+:\d+$/.test(x)
function validate(v){
 function check(ok){if(!ok)throw Error('格式或索引错误')}
 check(plain(v)&&natural(v.book)&&Array.isArray(v.done)&&v.done.every(ids)&&ids(v.pos))
 check(v.done.length===v.pos.length&&v.book<v.done.length&&v.book<words.length)
 check(v.pet==null||natural(v.pet)&&v.pet<names.length)
 words.forEach((book,j)=>{
 if(j<v.done.length)check(v.pos[j]<book.length&&v.done[j].every(k=>k<book.length))
 })
 if(v.album!==undefined)check(ids(v.album)&&v.album.every(i=>i<words[0].length))
 if(v.comics!==undefined)check(plain(v.comics)&&ids(v.comics.done)&&natural(v.comics.day))
 if(v.handwriting!==undefined)check(plain(v.handwriting)&&Object.values(v.handwriting).every(natural))
 if(v.misses!==undefined)check(plain(v.misses)&&Object.entries(v.misses).every(([k,r])=>String(+k)===k&&natural(+k)&&+k<words[0].length&&plain(r)&&natural(r.count)&&natural(r.wrong)&&r.wrong<words[0].length))
 if(v.studyV2!==undefined){
 const t=v.studyV2;check(plain(t))
 for(let field of ['stars','seen','errors'])if(field in t)check(Array.isArray(t[field])&&t[field].every(wordKey))
 if('history' in t)check(Array.isArray(t.history)&&t.history.every(h=>plain(h)&&natural(h.time)&&natural(h.total)&&Array.isArray(h.bad)&&h.bad.every(wordKey)&&h.bad.length<=h.total))
 if('notes' in t)check(plain(t.notes)&&Object.entries(t.notes).every(([k,s])=>wordKey(k)&&typeof s==='string'))
 }
 return v
}
function decode(s){
 return validate(JSON.parse(s,(k,v)=>{if(['__proto__','prototype','constructor'].includes(k))throw Error('不支持的字段');return v}))
}
function loadGame(){
 try{
 snapshot=localStorage.getItem('twimi')
 if(snapshot!==null){
 const v=decode(snapshot)
 while(v.done.length<words.length){v.done.push([]);v.pos.push(0)}
 return v
 }
 }catch{temporary()}
 return {book:0,done:words.map(()=>[]),pos:words.map(()=>0),vol1:{previous:[],position:0}}
}
function commit(raw,restore=false){
 decode(raw)
 if(localStorage.getItem('twimi')!==snapshot)throw Error('其他页面更改了存档，请刷新')
 if(snapshot!==null&&(firstWrite||restore)){
 const key=restore?'twimi.backup.restore':'twimi.backup.beforeV2'
 if(restore||localStorage.getItem(key)===null){
 localStorage.setItem(key,snapshot)
 if(localStorage.getItem(key)!==snapshot)throw Error('备份失败')
 }
 }
 // Web Storage writes are atomic even on quota failure.
 localStorage.setItem('twimi',raw)
 snapshot=raw;firstWrite=false
}
function save(){if(writable)try{commit(JSON.stringify(data))}catch{temporary()}}
function downloadSave(raw,name){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}));a.download=name+'.json';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
}
function backups(){
 pop.innerHTML=`<h2>存档小箱子</h2><p>请将 JSON 存到自己的设备上。</p><button onclick="downloadSave(JSON.stringify(data),'Twimi-save')">导出当前存档</button>
 <button id=rawSave>导出浏览器原档</button><hr><label>选择要导入的 JSON<input id=restoreFile type=file accept=".json,application/json"></label><p id=fileMsg role=status></p><button onclick="pop.close()">关闭</button>`
 for(const [key,label] of [['twimi.backup.beforeV2','导出首次升级前备份'],['twimi.backup.restore','导出上次导入前备份']]){
 try{
 const raw=localStorage.getItem(key)
 if(raw===null)continue
 const button=document.createElement('button')
 button.textContent=label
 button.onclick=()=>downloadSave(raw,key)
 $('#rawSave').after(button)
 }catch{/* Keep the original export available when storage is blocked. */}
 }
 $('#rawSave').disabled=snapshot===null
 $('#rawSave').onclick=()=>downloadSave(snapshot,'Twimi-original')
 $('#restoreFile').onchange=async e=>{
 const file=e.target.files[0];if(!file)return
 const info=$('#fileMsg')
 try{
 if(file.size>6000000)throw Error()
 const raw=await file.text(),v=decode(raw)
 if(!writable){info.textContent='存档处于保护模式，不能覆盖。请先导出原档并检查读取权限。';return}
 if(!confirm('要恢复「'+(names[v.pet]||'未选择伙伴')+'」的存档吗？已掌握 '+v.done.flat().length+' 条。当前学习存档将被替换，建议先导出。'))return
 commit(raw,true);location.reload()
 }catch{info.textContent='导入失败。请检查文件、可用空间或其他标签页，原存档未更改。'}
 }
}
