const logbook=data.studyV2??={}
for(const field of ['seen','stars','errors','history'])logbook[field]??=[]
logbook.notes??={}
data.album??=[]
const catalog=new Map(),lookup=new Map(),aliases=new Map()
const library=[...words,bonus]
library.forEach((rows,j)=>rows.forEach(([ko,zh,pos],i)=>{
 const id=j+':'+i,identity=ko+'|'+(j===0&&[95,366,440,1015,325,367,888,244,887,664,894,434,251].includes(i)?zh:'')
 const key=aliases.get(identity)||id
 aliases.set(identity,key)
 if(!lookup.has(ko))lookup.set(ko,key)
 if(!catalog.has(key))catalog.set(key,{key,ko,zh,pos:pos||(['익숙하다','낯설다','타당하다','명확하다'].includes(ko)?'形':ko.endsWith('다')?'动':ko.endsWith('적')?'冠 / 名':'名'),refs:[],samples:new Map()})
 const item=catalog.get(key)
 item.refs.push([j,i])
 catalog.set(id,item)
}))
const unique=[...new Set(catalog.values())]
const at=(j,i)=>catalog.get(j+':'+i)
const hasStar=w=>logbook.stars.some(k=>catalog.get(k)===w)||w.refs.some(([j,i])=>!j&&data.album.includes(i))
const mastered=w=>w.refs.some(([j,i])=>data.done[j]?.includes(i))
const seen=w=>mastered(w)||logbook.seen.includes(w.key)||w.refs.some(([j,i])=>data.handwriting?.[j+'-'+i]||(!j&&data.misses[i]))
function rememberSeen(){
 const k=at(b,n).key
 if(!logbook.seen.includes(k)){logbook.seen.push(k);save()}
}
function starButton(j,i){
 const w=at(j,i)
 return `<button data-star="${w.key}" onclick="toggleStar(${j},${i})">${hasStar(w)?'★ 已收藏':'☆ 收藏'}</button>`
}
function updateStar(w,on){
 data.album=data.album.filter(i=>at(0,i)!==w)
 logbook.stars=logbook.stars.filter(k=>catalog.get(k)!==w)
 if(on){
 const first=w.refs.find(([j])=>!j)
 if(first)data.album.unshift(first[1]);else logbook.stars.push(w.key)
 }
}
function toggleStar(j,i){
 const w=at(j,i)
 updateStar(w,!hasStar(w));save()
 document.querySelectorAll('[data-star]').forEach(el=>el.textContent=hasStar(catalog.get(el.dataset.star))?'★ 已收藏':'☆ 收藏')
 if(mode===9)listNotes()
 if(mode===2&&$('#buddyHelp'))$('#buddyHelp').replaceChildren()
}
const forms=new Map()
for(const [lemma,variants] of Object.entries(inflect)){
 for(const token of variants.split(' '))if(lookup.has(lemma))forms.set(token,lookup.get(lemma))
}
function matchTerm(t,line=''){
 if(t==='볼'&&!line.includes('제 볼'))return
 if(t==='세')return line.includes('십팔 세')?at(0,929):at(0,232)
 if(t==='두')return at(0,231)
 if(t==='차를'&&line.includes('마셔'))return at(0,733)
 if(t==='네'&&line.includes('네 거'))return
 if(t==='네'&&line.includes('네 명'))return catalog.get(lookup.get('넷/네'))
 if(t==='눈을'&&line.includes('감았'))return at(0,894)
 if(t==='눈이'&&line.includes('아파'))return at(0,894)
 if(t==='눈이'&&/내려|왔어|와요|그쳤/.test(line))return at(0,790)
 if(t==='배가'&&line.includes('고파'))return at(0,384)
 if(t==='배를'&&line.includes('타고'))return at(0,664)
 if(t==='안'&&/안 (와요|먹|매워|끝|왔|추|가요|보|어려|자|잤|마|비싸|아파|펼)/.test(line))return at(0,244)
 if(t==='써'&&line.includes('이름'))return at(0,62)
 if(t==='써요'&&line.includes('커피'))return at(0,325)
 if(t==='저'&&/저 (코트|건물|사람)/.test(line))return at(0,95)
 if(t==='차'&&!line.includes('드세요'))return
 if(t==='돼요'&&line.includes('도 돼요'))return
 if(t==='한'&&lookup.has('하나'))return catalog.get(lookup.get('하나'))
 if(t==='볼까요'&&line.includes('영화'))return at(0,175)
 if(t==='보세요'&&/(타|입어|먹어|해|써|켜|가) 보세요/.test(line))return
 if(t==='돼요'&&line.includes('안 돼요'))return
 if(t==='오'&&line.includes('오월'))return at(0,370)
 if(t==='두고')return
 if(t==='일이'&&line.includes('많으면'))return at(0,178)
 if(t==='병에')return line.includes('소주')?at(0,377):line.includes('걸렸')?at(0,1015):undefined
 if(t==='이'&&line.includes('일, 이,'))return at(0,367)
 if(t==='이'&&line.includes('이 층'))return at(0,367)
 if(t==='일'&&line.includes('일 층'))return at(0,366)
 if(t==='이'&&/^이 /.test(line))return at(0,93)
 if(t==='써'&&line.includes('모자'))return
 if(t==='한'&&line.includes('대한'))return
 if(t==='네'&&/네 (시|개|권)/.test(line))return at(0,205)

 if(forms.has(t))return catalog.get(forms.get(t))
 if(['일','병','눈','배','이','저','쓰다','안','보다','도','에서'].includes(t))return
 const w=catalog.get(lookup.get(t))
 if(w)return w
 for(const end of ['이에요','예요','에도','에서','으로','부터','만','이','가','은','는','을','를','에','도','요']){
 if(!t.endsWith(end))continue
 const base=t.slice(0,-end.length),item=catalog.get(lookup.get(base))
 if(item&&/^(名|代|数)/.test(item.pos)&&!['일','병','눈','배','이','저','안','차','새'].includes(base))return item
 }
}
function linked(s){
 return s.replace(/[가-힣]+/g,t=>{
 const w=matchTerm(t,s)
 return w?`<button class=tok lang=ko onclick="showEntry(${w.key.replace(':',',')},false,this.textContent)">${t}</button>`:t
 })
}
function sample(ko,zh,use,key){
 const targets=new Set((ko.match(/[가-힣]+/g)||[]).map(t=>matchTerm(t,ko)))
 if(key)targets.add(catalog.get(key))
 for(const w of targets)if(w)putSample(w,ko,zh,use)
}
function putSample(w,ko,zh,use){
 const key=ko.replace(/[.,?!]/g,'').trim()
 if(!w.samples.has(key))w.samples.set(key,[ko,zh,use])
}
for(const [id,ko,zh,use] of daily)sample(ko,zh,use,id)
for(const rows of lessons)for(const [pat,rule,ko,zh] of rows)sample(ko,zh,pat+' · '+rule)
course.forEach((c,i)=>{
 for(const line of c.slice(4,7))sample(...line.split('|'),c[0]+' · 对话')
 for(const row of extra[i].lines)sample(...row)
})
function where(w){
 return [...new Set(w.refs.map(([j,i])=>j===6?'漫画会话':j?'旧版第 '+(j+1)+' 册':'第 '+(1+Math.floor(words[0][i][6]/4))+' 课 · '+topics[Math.floor(words[0][i][6]/4)]))].join(' / ')
}
function usage(w){
 let [j,i]=w.refs[0],v=library[j][i]
 const stem=/[动形]/.test(w.pos)&&w.ko.endsWith('다')?w.ko.slice(0,-1)+'- ＋ 다　':''
 return stem+(inflect[w.ko]&&w.key!=='0:95'&&w.key!=='0:887'&&w.key!=='0:244'?'常见形式 '+inflect[w.ko].split(' ').join(' · '):v[4]?.split('发音')[0]||where(w))
}
function audioButton(ko){return `<button onclick="speak('${ko}',this)">▷ 听读</button>`}
function lineCard([ko,zh,use]){
 return `<div class=wordStrip><b lang=ko>${linked(ko)}</b> ${audioButton(ko)}<br>${zh}<small>${use}</small></div>`
}
function showEntry(j,i,full=false,form=''){
 const w=at(j,i),el=$('#entry')
 el.innerHTML=`<button style="float:right" onclick="entry.close()">关闭 ×</button><h2 lang=ko>${w.ko}</h2>
 ${form&&form!==w.ko?'句中形式 '+form+' → '+w.ko+'<br>':''}〔${w.pos}〕${w.zh}${mastered(w)?' · ✓ 已掌握':''}
 ${reading(w.ko)}${audioButton(w.ko)} ${starButton(j,i)}<div class=hint role=status></div><p>${where(w)}</p>${usage(w)}
 ${full?`<h3>生活用法</h3>${[...w.samples.values()].slice(0,6).map(lineCard).join('')}
 <h3>我的记忆提示</h3><textarea maxlength=2000 aria-label=笔记></textarea><span role=status id=ink></span>`:`<p><button onclick="showEntry(${j},${i},true)">查看完整笔记 ▶</button></p>`}`
 if(full){
 const note=el.querySelector('textarea');note.value=logbook.notes[w.key]||''
 note.oninput=()=>{logbook.notes[w.key]=note.value;save();$('#ink').textContent=writable?'✓ 已保存':'仅本页有效';if(mode===9)listNotes()}
 }
 if(!el.open)el.showModal()
 el.onclose=()=>{if(mode===9)listNotes()}
 el.scrollTop=0
}
function volumeSelect(){return b?`<button onclick="b=data.book=0;save();render()">第 ${b+1} 册 · 回到第一册</button>`:'<b>延世韩国语 · 第一册</b>'}
function townMenu(){return `<nav class=vnav><button onclick="go(9)">📖 我的单词笔记本</button><button onclick="go(10)">✎ 单词默写</button><button onclick="go(11)">💌 小镇公告板 <i id=newsFlag>${badge()}</i></button></nav>`}
function vPage(){
 $('main').innerHTML=`<div class=bar><button onclick="go(0)">◀ 回小镇</button>${['我的单词笔记本','单词默写','小镇公告板'][mode-9]} ${star}</div><section class="panel journal" id=desk></section>`
 ;[notesPage,practicePage,boardPage][mode-9]()
 window.scrollTo(0,0)
}
function scopeSelect(){return `<select id=volume aria-label=册数><option value=-1>全部册数</option>${library.map((_,j)=>`<option value=${j}>${j===6?'漫画补充':(j?'旧版补充':'延世')+' · 第 '+(j+1)+' 册'}</option>`).join('')}</select>`}
function notesPage(){
 $('#desk').innerHTML=`<input type=search placeholder="韩文、中文或笔记" id=query>${scopeSelect()}<select id=kind aria-label=状态><option>我的收录</option><option>已收藏</option><option>已记住</option><option>全部词条</option><option>已收藏未掌握</option></select><button id=bulk>收藏本范围已记住的词</button><div id=sheets></div>`
 for(const el of document.querySelectorAll('#desk select,#query'))el.oninput=()=>listNotes(0)
 $('#bulk').onclick=()=>{for(const w of unique)if(inVolume(w)&&mastered(w)&&!hasStar(w))updateStar(w,true);save();listNotes(0)}
 listNotes(0)
}
function inVolume(w){return +$('#volume').value<0||w.refs.some(([j])=>j==$('#volume').value)}
let sheet=0
function listNotes(page=sheet){
 const list=unique.filter(w=>inVolume(w)&&(w.ko+w.zh+(logbook.notes[w.key]||'')).includes($('#query').value.trim().normalize())&&[hasStar(w)||mastered(w)||logbook.notes[w.key],hasStar(w),mastered(w),true,hasStar(w)&&!mastered(w)][$('#kind').selectedIndex])
 sheet=Math.min(page,Math.max(0,Math.ceil(list.length/10)-1))
 $('#sheets').innerHTML='<p>'+list.length+' 词 · 收藏和掌握分别记录</p>'+ (list.slice(sheet*10,sheet*10+10).map(w=>`<div class=wordStrip><button onclick="showEntry(${w.key.replace(':',',')},true)">${w.ko} · ${w.zh}</button> ${starButton(...w.refs[0])}<small>${where(w)} ${mastered(w)?'✓ 已掌握':''}</small></div>`).join('')||'还没有匹配的词，试试「全部词条」吧。')+`<p><button ${sheet?'':'disabled'} onclick="listNotes(sheet-1)">上一页</button> ${sheet+1} <button ${(sheet+1)*10>=list.length?'disabled':''} onclick="listNotes(sheet+1)">下一页</button></p>`
}
function gloss(t,s){
 const w=matchTerm(t,s)
 return w?[[w.ko,w.zh]]:[[t,'听读']]
}
for(const e of extensions)for(const row of e.rows)sample(...row)
for(const [,tip,rows] of shop)for(const row of rows)sample(...row)
let contextTip
for(const line of contexts.split('\n')){
 if(line.includes(' · ')){contextTip=line;continue}
 const cut=line.lastIndexOf(' ')
 sample(line.slice(0,cut),line.slice(cut+1),contextTip)
}
for(const [keys,ko,zh,tip] of moreScenes){
 for(const key of keys){
 const item=catalog.get(key)
 if(item)putSample(item,ko,zh,tip)
 }
}
