let round
const spellings={'을/를':['을','를'],'넷/네':['넷','네'],'과/와':['과','와']}
Object.assign(spellings,{
 '하십니까?':['하십니까'],'처음 뵙겠습니다.':['처음 뵙겠습니다'],'그래요?':['그래요'],'웬일이세요?':['웬일이세요'],'아니에요?':['아니에요'],'1층':['일 층','일층'],'-거나':['거나'],
 '지난 주':['지난주'],'지난 달':['지난달'],'다음 달':['다음달'],'놀이 공원':['놀이공원'],'춤 추기':['춤추기'],
 '월(월요일)':['월요일','월'],'화(화요일)':['화요일','화'],'수(수요일)':['수요일','수'],'목(목요일)':['목요일','목'],'금(금요일)':['금요일','금'],'토(토요일)':['토요일','토'],'일(일요일)':['일요일','일']
})
function practicePage(){
 $('#desk').innerHTML=`<h2>✎ 选择练习</h2>${scopeSelect()}
 <select id=pool aria-label=范围><option>整册</option><option>已学习</option><option>已收藏</option><option>已记住</option><option>历史默写错题</option></select>
 <select id=amount aria-label=题量>${[1,5,10,20,50].map(x=>'<option '+(x===5?'selected':'')+' value='+x+'>'+x+' 题</option>').join('')}</select>
 <p>已学习包含翻过释义、闯关作答、练过书写或记住的词。题量不足时按实际数量出题。</p>
 <button onclick="begin(false)">键盘默写</button> <button onclick="begin(true)">手写自评</button><p id=empty role=status></p>
 <h3>最近练习</h3>${logbook.history.slice(-10).reverse().map(h=>new Date(h.time).toLocaleDateString()+'　答对 '+(h.total-h.bad.length)+' / '+h.total).join('<br>')||'来完成第一轮吧！'}`
 $('#volume').value=b
}
function begin(hand){
 const group=$('#pool').selectedIndex
 const pool=unique.filter(w=>inVolume(w)&&[true,seen(w),hasStar(w),mastered(w),logbook.errors.includes(w.key)][group])
 if(!pool.length){$('#empty').textContent='这里还没有词，换个范围试试吧。';return}
 for(let i=pool.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[pool[i],pool[j]]=[pool[j],pool[i]]}
 startRound(hand,pool.slice(0,+$('#amount').value))
}
function startRound(hand,list){
 round={hand,list,bad:[],index:0}
 askWord()
}
function askWord(){
 const {hand,list,index}=round,w=list[index]
 round.scored=false
 $('#desk').innerHTML=`<button onclick="practicePage()">重选范围</button>　${index+1} / ${list.length}
 <h2>${w.zh}</h2><small>${where(w)} · ${w.pos} · ${w.ko.includes('/')?'任写一种':w.ko.length+' 字符（含空格）'}</small>
 ${hand?`<p>写好后自己对照答案评分</p><canvas width=900 height=600></canvas><div id=tools><button id=undo>撤销</button> <button id=wipe>清空</button> <button onclick="revealInk()">查看答案</button></div>`:`<form><input required autocomplete=off autocorrect=off spellcheck=false lang=ko placeholder="输入韩语原形"><button>提交答案</button></form>`}
 <div id=outcome role=status></div>`
 if(hand)return sketch()
 const input=$('#desk input')
 input.onfocus=()=>setTimeout(()=>input.scrollIntoView({block:'center'}),300)
 let composing=false
 input.oncompositionstart=()=>composing=true;input.oncompositionend=()=>composing=false
 input.form.onsubmit=e=>{
 e.preventDefault()
 const s=input.value.trim().normalize('NFC')
 if(!s||composing||round.scored)return
 input.disabled=true;input.form.querySelector('button').disabled=true
 grade([w.ko,...(spellings[w.ko]||[])].some(a=>a.normalize('NFC')===s))
 }
}
function sketch(){
 const c=$('#desk canvas'),pen=c.getContext('2d'),lines=[]
 let pointer=null
 function paint(){
 pen.clearRect(0,0,900,600);pen.strokeStyle='#734937';pen.lineWidth=9;pen.lineCap=pen.lineJoin='round'
 for(const points of lines){pen.beginPath();for(const xy of points)pen.lineTo(...xy);pen.stroke()}
 }
 function move(e){
 if(pointer!==e.pointerId)return
 const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*900/r.width,y=(e.clientY-r.top)*600/r.height
 lines[lines.length-1].push([x,y],[x+.1,y]);paint()
 }
 c.onpointerdown=e=>{if(pointer===null){pointer=e.pointerId;c.setPointerCapture(pointer);lines.push([]);move(e)}}
 c.onpointermove=move;c.onlostpointercapture=e=>{if(e.pointerId===pointer)pointer=null}
 $('#undo').onclick=()=>{if(pointer===null){lines.pop();paint()}}
 $('#wipe').onclick=()=>{if(pointer===null){lines.length=0;paint()}}
}
function solution(w){
 const ex=w.samples.values().next().value
 return `<h3>${w.ko} · ${w.zh}</h3>${reading(w.ko)}${audioButton(w.ko)}${starButton(...w.refs[0])}<div id=voiceHint></div>${lineCard(ex)}`
}
function revealInk(){
 $('#desk canvas').style.pointerEvents='none'
 $('#tools').innerHTML=''
 $('#outcome').innerHTML=solution(round.list[round.index])+'<button onclick="grade(true)">我写对了</button> <button onclick="grade(false)">再练一次 · 记错</button>'
}
function grade(ok){
 if(round.scored)return
 round.scored=true
 const {list,index,bad}=round,w=list[index],last=index+1===list.length
 if(!ok){bad.push(w.key);if(!logbook.errors.includes(w.key))logbook.errors.push(w.key)}
 if(!logbook.seen.includes(w.key))logbook.seen.push(w.key)
 if(last)logbook.history.push({time:Date.now(),total:list.length,bad})
 save()
 $('#outcome').innerHTML=`<b>${ok?'✓ 正确 · '+friends[p].good:'✎ 已加入默写错题 · '+friends[p].miss}</b>${solution(w)}<button class=primary onclick="${last?'results()':'round.index++;askWord()'}">${last?'查看结果':'下一题'} ▶</button>`
 $('#outcome').scrollIntoView({block:'nearest'})
}
function results(){
 const {bad,list,hand}=round,total=list.length,right=total-bad.length
 $('#desk').innerHTML=`<h2>★ 正确率 ${Math.round(right/total*100)}%</h2>共 ${total} 题 · 正确 ${right} · 错误 ${bad.length}
 ${bad.map(k=>lineCard([catalog.get(k).ko,catalog.get(k).zh,'本次错词'])).join('')}
 <p><button ${bad.length?'':'disabled'} onclick="startRound(round.hand,round.bad.map(k=>catalog.get(k)))">重新练习错题</button> <button onclick="go(2)">返回学习</button></p>`
}
