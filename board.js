const voicesTown=[
 ['我把信带来啦，一起静静读吧。','我先小声念给你听','给勇敢的你留一颗草莓。'],
 ['发现新线索！快来翻信封。','跟着我找找信里的线索','下一个发现就交给你啦！'],
 ['我按日期把信排好了。','我们一项项看','慢慢来，一次试一项就好。'],
 ['把今天的小镇消息收进相册吧。','想和你一起记下','送你一片幸运的四叶草。'],
 ['闻到了新消息的甜味！','这封信闻起来像刚出炉的蛋糕','读完啦，休息一下吃点甜的吧！'],
 ['噔噔！小镇邮差跳着舞来啦！','跟上节拍，来看看','一起转个圈庆祝吧！']
]
let news=[],mailState='正在取信…',readable=true,opened=new Set()
const mailKey='twimi.news.read'
try{
 const stored=JSON.parse(localStorage.getItem(mailKey)??'[]')
 if(!Array.isArray(stored)||!stored.every(id=>typeof id==='string'))throw Error()
 opened=new Set(stored)
}catch{readable=false}
function badge(){return news.some(m=>!opened.has(m.id))?'NEW':''}
function loadNews(){
 const s=document.createElement('script')
 s.src='./announcements.js?t='+Date.now()
 s.onload=()=>{
 const ids=new Set()
 news=(Array.isArray(window.townNews)?window.townNews:[]).filter(m=>{
 const legacy=m&&m.status===undefined&&typeof m.features==='string'
 if(!m||(!legacy&&m.status!=='published')||!['id','date','version','title','content','type'].every(k=>typeof m[k]==='string'&&m[k].trim())||ids.has(m.id))return false
 ids.add(m.id);return true
 }).sort((a,b)=>b.date.localeCompare(a.date))
 mailState='信箱里暂时没有新消息。'
 if($('#newsFlag'))$('#newsFlag').textContent=badge()
 if(mode===11)boardPage()
 }
 s.onerror=()=>{mailState='取信失败，请刷新重试。';if(mode===11)boardPage()}
 document.head.append(s)
}
function boardPage(){
 const [hello,prefix,end]=voicesTown[p]
 $('#desk').innerHTML=`<div class=postman><div>${TownPal.figure(p,"mail")}</div><div><b>${names[p]} ♡</b><br>${hello}</div></div><small id=warn></small><div class=mail><div class=postTitle>✦　TWIMI POST　✦</div></div>`
 function warn(){if(!readable)$('#warn').textContent='无法保存已读状态，仍然可以阅读。'}
 warn()
 if(!news.length)$('.mail').textContent=mailState
 for(const m of news){
 const card=document.createElement('details'),title=document.createElement('summary')
 const label=()=>title.textContent='📌 '+(opened.has(m.id)?'':'NEW · ')+m.title+'\n'+m.date+' · '+m.version+' · '+m.type
 label();card.append(title)
 for(const text of [names[p]+' ♡ '+prefix+'…',m.content,m.features,m.fixes?'修复 · '+m.fixes:''])if(text){
 const line=document.createElement('p');line.textContent=text;card.append(line)
 }
 card.append(TownPal.bubble(end,'wave'))
 card.ontoggle=()=>{
 if(!card.open)return
 TownPal.react(card.querySelector(".pal"))
 opened.add(m.id);label()
 if(readable)try{
 for(const id of JSON.parse(localStorage.getItem(mailKey)||'[]'))opened.add(id)
 localStorage.setItem(mailKey,JSON.stringify([...opened]))
 }catch{readable=false;warn()}
 }
 $('.mail').append(card)
 }
}
