// Presentation only. The legacy study renderers and persistence stay in charge.
const TownPal=(()=>{
 const poses=new Set(['idle','wave','peek','think','book','mail','cheer','surprise'])
 // Per-character pose overrides may return a complete inline SVG. Missing poses use pet(i).
 const art=names.map((_,i)=>({paw:['#fff','#858488','#fff0b9','#fffaeb','#fff','#fff'][i],
   grip:[258,267,250,285,264,295][i],overrides:{}}))
 function figure(i,pose){
  const original=pet(i)
  const cfg=art[i]
  if(Object.prototype.hasOwnProperty.call(cfg.overrides,pose)){
   try{return cfg.overrides[pose]()||original}catch{return original}
  }
  if(!poses.has(pose))return original
  let prop=''
  if(pose==='book'||pose==='mail'){
   const paper=pose==='book'?
   '<path fill="#f599b1" d="M-92 -42Q-36 -48 0 -24Q36 -48 92 -42V51Q38 42 0 60Q-38 42 -92 51Z"/><path fill="#fff9e5" d="M-82 -53Q-38 -56 0 -34Q38 -56 82 -53V32Q38 29 0 47Q-38 29 -82 32Z"/><path d="M0 -34V46M-60 -26L-22 -16M-60 -5L-22 5M22 -16L60 -26M22 5L60 -5"/>':
   '<rect x="-88" y="-45" width="176" height="98" rx="12" fill="#fff3d7"/><path fill="#ffcfdb" d="M-84 -38L0 21L84 -38Z"/><path fill="#fa809e" d="M0 4C-18 -21 -37 9 0 29C37 9 18 -21 0 4Z"/>'
   prop=`<g transform="translate(150 ${cfg.grip})" stroke="#b17860" stroke-width="5" stroke-linejoin="round">${paper}<g fill="${cfg.paw}" stroke="#caab96"><ellipse cx="-81" cy="12" rx="23" ry="20"/><ellipse cx="81" cy="12" rx="23" ry="20"/></g></g>`
  }
  if(pose==='surprise'||pose==='cheer')prop='<path stroke="#c68049" stroke-width="6" fill="#ffe365" d="M258 15L266 38L290 46L266 54L258 77L250 54L226 46L250 38Z"/>'
  return '<span class="palArt" data-pose="'+pose+'">'+original.slice(0,-6)+prop+'</svg></span>'
 }
 function react(el){
  if(!el)return
  el.classList.remove('palMove');void el.offsetWidth;el.classList.add('palMove')
  clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('palMove'),850)
 }
 function bubble(text,pose='idle'){
  const box=document.createElement('aside')
  box.className='pal'
  box.style.setProperty('--pal',colors[p])
  box.innerHTML=`<button type=button aria-label="和${names[p]}打招呼">${figure(p,pose)}</button><div><b>${names[p]} ♡</b> <span></span></div>`
  box.querySelector('div > span').textContent=text
  box.querySelector('button').onclick=()=>react(box)
  return box
 }
 const lines={
 '제 친구예요':['wave','朋、朋友……介绍我的时候，也可以这么说吗？','新朋友？让我猜猜，你们是在哪里认识的？','来，给新朋友也留个位子，西瓜切三块。','我来拍张合照，把认识的这一天收好。','是你的朋友呀！那我去拿第三把甜品勺。','那我也要加入！我们三个一起跳吧！'],
 '여기가 교실이에요':['book','教室到了……我陪你一起推门吧。','找到教室啦！猜猜我把书包藏在哪张桌子旁？','课本、铅笔、橡皮，进教室前都带齐了吗？','光正好照在课桌上，我想记住这个早晨。','我知道这间教室！出门右转就到面包店。','教室到啦！嘘，我把舞步调成静音啦。'],
 '오늘은 휴일이에요':['cheer','放假了，去没什么人的小路散步好吗？','假日侦察开始！今天去哪儿打卡？','今天的计划表，我特意留了一格给休息。','假日的第一张照片，就拍窗边的阳光吧。','放假啦！要不要按我的地图去找限定布丁？','今天放假！把闹钟换成舞曲吧！'],
 '같이 사진을 찍을까요':['wave','拍照的时候，我能挨着你站吗？','镜头给我！这回我来找最酷的角度。','排好队，倒数三秒再按快门。','我把相机架好啦，这次我们都要入镜。','拍之前等一下，我脸上还有奶油吗？','跳起来拍！一、二、三！'],
 '하나도 안 매워요':['surprise','真、真的一点也不辣？我先试一小口。','咦？那你眼里的泪花是哪来的？','先试一口，西瓜就在手边。','要是辣了就告诉我，水在这儿。','不辣的话，甜点还可以照常吃吧？','一点也不辣？我可要再确认一次！'],
 '아직 안 끝났어요':['think','还没结束呀……那我留在这儿等你。','最后一条线索还没找完，对不对？','没收尾也没关系，最后一项慢慢来。','我先不合上相册，给结尾留一页。','甜点还没上桌，当然不算结束啦！','音乐还没停！最后一拍交给我！']
 }
 // Scene vocabulary anchors the reply to the specific line. The six voices follow friends[] order.
 const topicsPal=[
 [/사진|찍어|찍을|찍었|카메라/,'wave','我站在你身边就不怕镜头了。','这个角度上镜！手机借我一下。','我来排好位置，大家都能入镜。','快门交给我，你只管笑就好。','我把蛋糕拍好再切，好不好？','拍一张跳在半空的吧！'],
 [/우산|비가|눈이 오|바람|날씨|춥|추워|더워|여름|겨울|봄에|가을/,'peek','我先看看窗外，再陪你出门。','窗外就是线索，猜猜要穿几件？','出门前先看天气，我把伞放门口了。','想把今天的天空夹进相册。','我在地图上圈了个能躲雨的小店。','今天的天气适合哪支舞呢？'],
 [/먹|마셔|마시|빵|딸기|케이크|푸딩|수박|커피|우유|밥|식당|메뉴|주스|고기|김치|아이스크림/,'cheer','我有点怕自己点餐，你先说，我跟着说。','这家店的位置，我先在手机上标颗星。','我把餐具摆好了，咱们慢慢吃。','一起坐窗边吧，我想记住这顿饭。','探店地图又派上用场啦！甜点我来选。','吃饱了才有力气跳舞，辣的那份留给你！'],
 [/버스|지하철|역이|택시|출구|오른쪽|왼쪽|어디|길을|길로|어디로|기차|공항/,'peek','我先去问问路……你在旁边就好。','路线侦探上线！先找最近的标志。','先确认方向，再对一下路线。','拍下路牌吧，回来的时候就认得了。','摊开地图，让我找找附近的地标。','我走在前面打拍子，跟上呀！'],
 [/학교|교실|수업|학생|선생님|숙제|공부|교과서|도서관/,'book','上课时如果要举手，我陪你一起。','这句要是出现在考试里，我就认得它啦。','我给这节课贴了张小书签。','把这一页折个小角，下课一起温习。','下课铃响之前，再读一遍吧。','把句尾念出节拍，上课也能很有趣！'],
 [/전화|통화|문자|메시지|연락/,'wave','电话有点紧张，我先陪你小声排练。','手机交给我，看看这条消息藏了什么线索。','我把联系人的名字记好了。','慢慢说，我在电话这头听着呢。','要是约我出门，记得发个定位哦。','叮铃铃！来电铃声我都能跟着跳！'],
 [/춤|노래|음악|콘서트/,'cheer','人多我会紧张，先在这里练一遍吧。','打开手机录一段，这个节奏有点酷。','先数好拍子，再来一次。','这段声音我想好好留着。','听完这首，陪我去找甜点吧。','하나, 둘！我等的就是这个节拍！'],
 [/없어요|찾아|어디에|안에|있어요/,'peek','我陪你仔细看看，不着急。','让我找找，线索说不定就在眼前。','东西放回固定的位置，下次就好找了。','我拍张照，下次我们就记得了。','换我来找，探店时练出来的眼力可好了。','等一下，我也凑过来看看！']
 ]
 const replies={
  "제 친구예요": "我可以把你介绍给新朋友吗",
  "여기가 교실이에요": "教室的第一排还空着呢",
  "오늘은 휴일이에요": "今天的闹钟可以关掉了",
  "이름이 뭐예요": "要不要把我的名字也写在名牌上？",
  "취미가 뭐예요": "交换一个爱好，就能聊起来了！",
  "오늘 메뉴가 뭐예요": "今天的菜单里有没有草莓？",
  "이거 주세요": "指着喜欢的那一件说就行啦。",
  "표 두 장 주세요": "两张票，另一张是我的吧？",
  "물 좀 주세요": "说到水，我也有点渴了。",
  "커피를 좋아해요": "你喜欢咖啡里的苦味吗？",
  "음악을 좋아해요": "我们可以交换一首喜欢的歌。",
  "저도 운동을 좋아해요": "原来你也喜欢运动！要一起热身吗？",
  "집에 가요": "回家的时候，我们走同一条路吧。",
  "은행에 가요": "去银行的话，记得先取号码牌。",
  "내일 부산에 가요": "明天去釜山，能看到海吗？",
  "빵을 먹어요": "刚烤好的面包，掰开还会冒热气呢。",
  "뭘 먹어요": "让我猜猜，你碗里装的是什么？",
  "같이 점심을 먹어요": "午饭一起吃的话，给我留个座位呀。",
  "창문을 열까요": "开一点窗，让风钻进来吧。",
  "언제 만날까요": "约几点呢？我可不想让你等。",
  "제가 도와드릴까요": "这句话一出口，就像伸出了一只手。",
  "쉬고 싶어요": "累了就歇一歇，我替你记住这一页。",
  "뭐 먹고 싶어요": "今天想吃咸的还是甜的？",
  "한국에 가고 싶어요": "到了韩国，你最想先去哪里？",
  "출구가 어디예요": "找出口的时候，抬头看看箭头！",
  "집이 어디예요": "说住在哪一带就好，不用报门牌哦。",
  "약속 장소가 어디예요": "见面的地方，要挑一个好认的地标。",
  "이름을 써 주세요": "名字写在第一行，我就能认出你的本子了。",
  "문을 닫아 주세요": "轻轻把门带上，别夹到手指。",
  "사진을 찍어 주세요": "等我数到三，再请人按快门。",
  "학교에 있어요": "原来你在学校，那我去校门口等。",
  "가방에 물이 있어요": "包里的水瓶要拧紧，别弄湿书页。",
  "집에 누가 있어요": "猜猜是谁先跑来开门？",
  "물만 마셔요": "只喝水的话，果汁就先收起来。",
  "오늘만 쉬어요": "只休息今天，那这一天要好好过呀。",
  "저만 알아요": "只有你知道？我会替你守口如瓶。",
  "두 명이에요": "两个人刚好坐一桌！",
  "몇 명이에요": "数人数的时候，可别漏了我。",
  "학생이 열 명이에요": "十个同学，刚好分成五组搭档。",
  "오늘 안 가요": "今天不去的话，我们改天再约。",
  "커피는 안 마셔요": "不喝咖啡的话，热牛奶怎么样？",
  "별로 안 비싸요": "不太贵……那也先看看钱包。",
  "언제 왔어요": "刚刚才到，还是已经等了一会儿？",
  "문자가 왔어요": "手机亮了一下，看看谁发来了消息。",
  "어제 비가 왔어요": "难怪今天路边还有小水洼！",
  "많이 드세요": "听到这句，我就敢再夹一口了。",
  "차 좀 드세요": "茶还冒着热气，慢点喝。",
  "먼저 드세요": "你先动筷吧，我等大家坐好。",
  "천장에 손이 닿아요": "手都能碰到天花板？这么高！",
  "바닥에 발이 안 닿아요": "脚碰不到底，先别松开扶手哦。",
  "손이 닿아요": "够得着吗？要不要我帮忙递一下？",
  "상자 안에 뭐가 있어요": "等一下，让我猜猜箱子里的东西！",
  "차 안에 있어요": "在车里呀，难怪刚才没看到。",
  "주머니 안에 넣어요": "放进口袋后，轻轻拍一下确认还在。",
  "하나도 안 아파요": "一点也不疼？那我就放心啦。",
  "하나도 안 어려워요": "原来一点都不难，换我也试一次。",
  "돈이 하나도 없어요": "钱包空空，今天就散步不购物吧。",
  "앞으로 가세요": "往前走，我帮你看着路口。",
  "이 길로 가세요": "这条路我记下了，回程也走这里吧。",
  "출구로 가세요": "跟着出口标志走就不会绕圈啦。",
  "밖에서 소리가 나요": "外面那声响，是谁回来了？",
  "어디에서 소리가 나요": "先安静一秒，听听声音从哪边来。",
  "차에서 이상한 소리가 나요": "车子声音怪怪的，停下来检查一下吧。",
  "물이 없어요": "水喝完了，我陪你去接水。",
  "자리가 없어요": "没有空位，我们等等下一桌吧。",
  "오늘은 수업이 없어요": "今天没课，书包也能放个假。",
  "손부터 씻어요": "先洗手，指缝也要洗到哦。",
  "저부터 할게요": "你先来？好，那我排第二。",
  "숙제부터 해요": "作业先做完，玩起来就更安心啦。",
  "도서관은 조용해요": "图书馆里，我们用气声说话。",
  "밤에는 조용해요": "夜里这么安静，连翻页声都听得见。",
  "교실이 조용해요": "教室里静不静？听听有没有写字声。",
  "택시를 탔어요": "坐上出租车，先系好安全带。",
  "몇 번 버스를 탔어요": "告诉我几路车，我来对照站牌。",
  "처음 비행기를 탔어요": "第一次坐飞机，有没有看到云海？",
  "같이 공부해요": "一起学习的话，我负责翻页。",
  "같이 걸어요": "一起走吧，你走多快我就走多快。",
  "내일 같이 가요": "明天一起出发，别忘了约好时间。",
  "여름에 바다에 갔어요": "夏天去看海，鞋子里是不是装满了沙？",
  "주말에 쉬었어요": "周末休息过了，精神回来了吗？",
  "아침에 사진을 찍었어요": "早晨的光线软软的，拍出来一定很漂亮。",
  "꿈 같아요": "像做梦一样？那先别叫醒我。",
  "인형 같아요": "像玩偶……你在说我吗？",
  "가족 같아요": "像家人一样，听着就觉得好温暖。",
  "앉아도 돼요": "当然可以坐，这边给你留着呢。",
  "사진을 찍어도 돼요": "先问能不能拍照，再拿出相机。",
  "전화해도 돼요": "打电话之前先问一句，真贴心。",
  "아직 안 먹었어요": "还没吃呀？先去吃饭，我在这里等你。",
  "아직 안 잤어요": "还没睡吗？读完这句就道晚安吧。",
  "수업이 아직 안 끝났어요": "还没下课，那我在走廊轻轻等。"
}
 const tones=[
 ['那个……','小声告诉你，','我想了想……','唔，'],
 ['叮！','我猜呀，','嘿嘿，','等一下，'],
 ['嗯，','慢慢来，','听我说，','想好啦，'],
 ['悄悄说，','我在想呀，','嗯嗯，','轻轻提醒你，'],
 ['嘿，','让我想想……','对啦，','有主意啦，'],
 ['呀！','哇哦，','하나, 둘！','嘿咻，']
 ]
 const personal=[
 ['我先小声说说','我鼓起勇气，想问你','这句话我想陪你一起说'],
 ['线索找到了','手机里的采访问题来了','猜猜这句在哪儿能用上'],
 ['这一句我分成了两小段','把这个问题放在卡片正面','这句我收在今天的复习格里'],
 ['这一幕我想拍下来','我想听听你的回答','这句话，想留在相册边上'],
 ['我的小地图上又多了个记号','换你来当向导啦','我想把这句写在探店手账里'],
 ['跟着我念第一拍','轮到你接下一拍啦','把这句跟着节拍拍出来吧']
 ]
 function response(ko){
  const key=ko.trim().replace(/[.?!！。？]+$/,'')
  const item=lines[key]
  if(item)return [item[p+1],item[0]]
  const tone=tones[p][Array.from(key).reduce((v,ch)=>v+ch.charCodeAt(0),0)%4]
  if(replies[key])return [tone+replies[key],ko.includes('?')?'think':/처음|천장|꿈|인형|소리가/.test(key)?'surprise':/친구|만나|같이|드세요/.test(key)?'wave':/수업|공부|책|숙제/.test(key)?'book':/안|없|아직|조용/.test(key)?'peek':'cheer']
  const group=topicsPal.find(([re])=>re.test(key))
  const tokens=key.match(/[가-힣]+/g)||[]
  const focus=tokens.find(t=>group?.[0].test(t))||tokens.find(t=>t.length>1&&matchTerm(t,ko))||tokens[0]||key
  if(group)return ['「'+focus+'」… '+group[2+p],group[1]]
  const question=ko.includes('?')
  const word=matchTerm(focus,ko)
  if(word&&!question&&word.zh.length<13&&!(mode===3&&!reveal)){
   const note='「'+focus+'」'
   const hint='「'+word.zh+'」'
   return [[note+'……我先试着说一遍，是'+hint+'的意思呀。','抓到线索！'+note+' 让我想起了'+hint+'。','把'+note+'和'+hint+'收到同一张词卡里吧。','我想把'+note+'圈起来，旁边用小字写上'+hint+'。','尝到关键词啦！'+note+'，记得它是'+hint+'吗？',note+'！我念韩语，你接下一拍，'+hint+'！'][p],'book']
  }
  const index=question?1:tokens.length>2?0:2
  const parts=tokens.length>1?tokens.slice(0,Math.ceil(tokens.length/2)).join(' ')+' / '+tokens.slice(Math.ceil(tokens.length/2)).join(' '):key
  return [personal[p][index]+'：「'+(question?key+'?':parts)+'」',question?'think':index?'wave':'book']
 }
 const say={
  notes:['把词卡交给我吧，我会好好守着。','侦探到位！输入一个词，看看藏在哪一页。','已记住和已收藏，我帮你分开摆好啦。','像翻相册一样，来找找以前见过的词吧。','今天先翻到最喜欢的那一页？','翻一页，读一遍，跟上我的节拍！'],
  kept:['我把它藏在草莓书签旁啦。','嘿，又收集到一条线索！','这张词卡归好位啦。','咔嚓！这份记忆收好啦。','又攒下一颗单词糖！','叮！这张词卡也加入队伍啦！'],
  write:['慢慢写，我在旁边等你。','我先不剧透，你来找词。','先想好词，再把它们排成一句。','你写，我替你留着这一页。','先写最想说的那一口甜。','我把音乐调小，等你落笔。'],
  done:['你写好啦，我陪你读一遍。','线索齐了？再看一眼句尾吧。','再按顺序读读你写的词吧。','把这句话轻轻读给自己听吧。','读一遍，尝尝这句话的味道。','来！给这句话打个拍子吧。'],
  good:['拼对了！我也敢大声读啦！','破案！每个音节都找对了。','整整齐齐，一个字都没错。','想拍下你写对的这一刻！','全对！这颗糖送给你。','答对啦！来一小段庆祝舞！'],
  miss:['我陪你再写一次，不急。','对照原词，找找不同的那一笔。','把音节一个个排开，慢慢对照。','看看原词，记住刚才没看清的地方。','像切蛋糕一样，分小块再记一次。','放慢一拍，跟我再念一次。'],
  grammar:['我先小声读一次','今天的线索藏在','这一页我用书签标出了','想把这个说法留在相册里','今天来尝尝这个句型','和我念一拍']
 }
 function show(anchor,kind,pose,suffix='',animate=false){
  if(!anchor)return
  let old=anchor.nextElementSibling
  if(old?.dataset.palKind===kind&&!animate)return
  const el=bubble(say[kind][p]+suffix,pose)
  el.dataset.palKind=kind
  if(old?.dataset.palKind)old.replaceWith(el)
  else anchor.after(el)
  if(animate)react(el)
 }
 function place(host,ko,append=false){
  if(!host||host.dataset.withPal||!ko)return
  host.dataset.withPal='1'
  const el=bubble(...response(ko))
  if(append)host.append(el)
  else host.after(el)
 }
 function decorate(){
  // Stop only the original periodic pet dance during study. Manual play() still works.
  if(mode>=1&&mode<=4&&$('.hero:not(.quietPal)')){
   clearInterval(idle)
   $('.hero').classList.add('quietPal')
  }
  for(const line of document.querySelectorAll('.wordStrip:not([data-with-pal]) > b[lang=ko]'))place(line.parentElement,line.textContent,true)
  for(const line of document.querySelectorAll('.exampleLine:not([data-with-pal]) .sentence'))place(line.closest('.exampleLine'),line.textContent,true)
  for(const line of document.querySelectorAll('.strip article:not([data-with-pal]) .say .sentence'))place(line.closest('article'),line.textContent,true)
  for(const line of document.querySelectorAll('.explain details:not([data-with-pal])')){
   const ko=Array.from(line.childNodes).filter(x=>x.nodeType===3||x.matches?.('.tok')).map(x=>x.textContent).join('').match(/[가-힣][가-힣 ,.?!]*/)?.[0]
   place(line,ko,true)
  }
  if(mode===9&&!$('#bulk')?.nextElementSibling?.dataset.palKind)show($('#bulk'),'notes','peek')
  if(mode===4||mode===5){
   const anchor=mode===5?$('.key'):$('.flash > strong')
   if(anchor){
    const pattern=mode===5?course[day][12]:lessons[b][n][0]
    const form=mode===5?course[day][11]:lessons[b][n][2]
    const tail=form.replace(/[.?!]+$/,'').split(' ').pop()
    const cue=pattern.includes('을/를')?'사과를':pattern.includes('에 가다')?'학교에':form.includes(pattern)?pattern:tail
    show(anchor,'grammar','book','「'+pattern+'」。'+(pattern.includes(tail)||tail===pattern?'':'在原句里找找「'+cue+'」吧。'))
   }
  }
  if(mode===5&&$('#feedback')&&!$('#feedback').nextElementSibling)show($('#feedback'),'write','book')
  if(mode===10){
   const result=$('#outcome > b')
   if(result)show(result,result.textContent.startsWith('✓')?'good':'miss',result.textContent.startsWith('✓')?'cheer':'think')
  }
  if($('#entry[open] textarea')&&!$('#ink').nextElementSibling)show($('#ink'),'write','book')
 }
 const observer=new MutationObserver(records=>{
  for(const {target} of records){
   if(target.id==='feedback'&&target.textContent&&$('#attempt')?.value.trim())show(target,'done','wave','',true)
   if(target.id==='outcome'&&target.firstElementChild?.tagName==='B'&&!target.querySelector('[data-pal-kind]')){
    const ok=target.firstElementChild.textContent.startsWith('✓')
    show(target.firstElementChild,ok?'good':'miss',ok?'cheer':'think','',true)
   }
  }
  decorate()
 })
 for(const el of [$('main'),$('#entry')])observer.observe(el,{childList:true,subtree:true})
 document.addEventListener('focusout',e=>{
  if(e.target.matches('#entry textarea')&&e.target.value.trim())show($('#ink'),'done','wave','',true)
 })
 document.addEventListener('click',e=>{
  const btn=e.target.closest('[data-star]')
  if(!btn)return
  if(!hasStar(catalog.get(btn.dataset.star))){
   const old=btn.closest('#sheets')?$('#bulk')?.nextElementSibling:btn.nextElementSibling
   if(old?.dataset.palKind==='kept')old.remove()
   return
  }
  const anchor=btn.closest('#sheets')?$('#bulk'):btn.closest('.wordStrip')||btn
  show(anchor,'kept','cheer','',true)
 })
 return {figure,bubble,react,art}
})()
