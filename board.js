const voicesTown=[
 [
  "咚咚……我敲得太轻了吗？有你的信哦！",
  "我、我想念第一句",
  "看完啦。信封里的小草莓是我画的！"
 ],
 [
  "猜猜我在信箱里抓到了什么？",
  "嘘，拆开就知道啦",
  "嘿嘿，我第一个跑来告诉你，厉害吧？"
 ],
 [
  "信有好多页，我把小角角都抚平啦。",
  "来，咱们从第一行念起",
  "读完一封，叠好一封。我给你留个小书签！"
 ],
 [
  "给你的信！我一路捧着，没弄皱哦。",
  "我们靠近一点点看吧",
  "我在信纸背面画了四叶草，翻过来就送给你啦。"
 ],
 [
  "信来啦！我手上的饼干屑都拍掉了哦。",
  "让我瞧瞧里面藏了什么",
  "读到最后一行啦！嘘，我还给你留了半块饼干。"
 ],
 [
  "叮咚叮咚！是我按的门铃，快来收信呀！",
  "我坐好啦，开念",
  "念完啦！手手举高，送你一个大大的耶！"
 ]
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
