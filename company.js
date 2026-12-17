// Presentation only. The legacy study renderers and persistence stay in charge.
const TownPal=(()=>{
 // Dialogue only, in the existing partner order.
 const voices=[
 [
  "我、我叫쪼。拉好手哦，我走前面！",
  "你来啦！我给你留了颗大草莓。",
  "嘘……这条小路，只有咱俩知道。",
  "怕水吗？我的游泳圈分你一半！",
  "딸기！咦，怎么还剩一颗？给你呀。",
  "耶！……嘘，小小声的耶。",
  "刚刚那两个好像呀。一起再看看？",
  "写好了！我的小手也跟着画了一遍。",
  "我把最难的那张翻过来了，偷偷瞄一眼？",
  "你念，我凑近一点听。",
  "哎呀，我也指了这个。再找找？",
  "这次记住啦！草莓尖尖归你！"
 ],
 [
  "嘿，我叫도쥬니！猜猜我藏在哪儿？",
  "你看你看！我先发现一条线索！",
  "嘘，最后一个字好像动了一下！",
  "我找到了！快问我藏在哪儿！",
  "찰칵！刚才那个姿势酷不酷？",
  "哇，被你先找到了！平手，再来！",
  "咦？这两个长得像双胞胎。找不同吗？",
  "嘿嘿，我在空中也写了一个！",
  "侦探搭档来啦！先查哪张？",
  "我有个小发现，看看最后一个字！",
  "差一点点！它换了哪一笔呀？",
  "破案啦！这次换我给你盖章！"
 ],
 [
  "我是기쥬니。来，咱俩一人一支笔。",
  "我排了两张椅子。你坐我旁边！",
  "수박！两块一样大，你先挑。",
  "铅笔排排坐，橡皮坐哪儿呢？",
  "我数到三再翻页哦。一、二……",
  "咔哒！最后一块也拼上啦！",
  "一小块一小块来，我等你呀。",
  "一笔一笔排得好认真呀！",
  "我摊好词卡啦，先翻最上面那张？",
  "一个音节一小块，咱们分着念。",
  "慢一点嘛，小方块要排好队。",
  "好啦！这一张也可以收好啦。"
 ],
 [
  "我是한빛。你伸手，我有小叶子送你。",
  "我给你留了座位，窗边暖乎乎的。",
  "快看，桌上有块小太阳！",
  "咔嚓！你的笑跑进相机里啦。",
  "四片叶子，一片、两片……真的有四片！",
  "别动别动，想拍下你笑的样子。",
  "想不起来呀？我陪你翻回去看看。",
  "这行小字，我想用叶子框起来。",
  "看，小叶子还夹在上次那一页呢。",
  "闭上眼睛，那张词卡跑回来了吗？",
  "没关系呀，我帮你按着这页。",
  "咔嚓！这一张放在相册第一格！"
 ],
 [
  "我是햄탱이！你也闻到小蛋糕了吗？",
  "我带地图了！一起走，不许偷偷先吃哦。",
  "左边是面包，右边是蛋糕……两边都去！",
  "你猜我最爱哪一口？有草莓的那口！",
  "我自己找到路啦！夸夸我嘛。",
  "猜对啦！最后一口奶油给你！",
  "唔，走岔了。咱俩牵好手再找。",
  "这个字圆圆的地方像不像小饼干？",
  "摊开地图！上回咱们在哪儿转错弯了？",
  "我先捂住答案，你想好再点哦。",
  "哎呀，两条路长得好像。看看路牌？",
  "找到啦！我的小鼻子都没你灵！"
 ],
 [
  "我是햇피！你拍手，我跳给你看！",
  "等你好久啦！小脚丫都快跳起来了！",
  "하나, 둘！哎哟，转多了一圈！",
  "你拍一下，我就蹦一下！",
  "水母也在跳舞，扭呀扭呀！",
  "哇！对啦对啦！和我碰个小手！",
  "刚刚跳快啦。慢一点，再来嘛！",
  "你写最后一笔，我也刚好停住！",
  "有几个小节拍跑掉了，一起捉回来吧！",
  "你念一个字，我拍一下手！",
  "咚、咚……这次我慢慢打拍子。",
  "接住啦！转个圈圈再走！"
 ]
]
 voices.forEach(([intro,home,a,b,c,good,miss,ink,...review],i)=>{
  Object.assign(friends[i],{intro,home,idle:[a,b,c],good,miss,ink})
  prompts[i]=review
 })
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
 const corners=['top-left','bottom-right','bottom-left','top-right']
 let nextCorner=Math.floor(Math.random()*4)
 const waiting=new Set()
 const peekObserver=window.IntersectionObserver&&new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries){
   if(!isIntersecting)continue
   peekObserver.unobserve(target)
   waiting.delete(target)
   target.classList.add('palArrived')
  }
 },{threshold:0.15})
 function bubble(text,pose='idle'){
  const box=document.createElement('aside')
  box.className='pal'
  box.dataset.corner=corners[nextCorner++%4]
  if(peekObserver){
   waiting.add(box)
   peekObserver.observe(box)
  }
  box.style.setProperty('--pal',colors[p])
  box.innerHTML=`<button type=button aria-label="和${names[p]}打招呼">${figure(p,pose)}</button><div><b>${names[p]} ♡</b> <span></span></div>`
  box.querySelector('div > span').textContent=text
  box.querySelector('button').onclick=()=>{
   box.dataset.corner=corners[(corners.indexOf(box.dataset.corner)+1)%4]
   box.classList.remove('palArrived')
   react(box)
   box.classList.add('palArrived')
  }
  return box
 }
 const lines={
 "제 친구예요": [
  "wave",
  "那、那我也可以是你的朋友吗？",
  "新朋友！猜猜我们俩谁先笑？",
  "三个人，西瓜要切三块才行。",
  "挤一挤嘛，我想拍到我们三个。",
  "等一下！还少一把小勺子！",
  "哇，三个朋友可以手拉手转圈圈！"
 ],
 "여기가 교실이에요": [
  "book",
  "我有一点点怕……一起推门好不好？",
  "猜我坐哪儿？只给你看书包一角！",
  "铅笔有了，橡皮有了……咦，我的书呢？",
  "窗边有两个空位，咱们坐那儿吧。",
  "我记得这儿！拐个弯就闻到面包香了！",
  "嘘——进教室啦，我踮着脚尖走。"
 ],
 "오늘은 휴일이에요": [
  "cheer",
  "放假啦……要不要偷偷去摘草莓？",
  "嘿嘿，闹钟响之前我就把它关啦！",
  "今天这一格，我画了个大枕头。",
  "小太阳都晒到被子上啦，再躺一会儿？",
  "今天不用上课？那可以吃两次点心吗？",
  "放假啦！我的脚丫先跑出去玩了！"
 ],
 "같이 사진을 찍을까요": [
  "wave",
  "拍照时，我能拉着你的袖子吗？",
  "我数到二就拍！嘿，骗你的。",
  "一个挨一个，别挤掉最边边那个呀。",
  "我按完快门就跑过来，给我留个缝！",
  "等等，我嘴角还有奶油吗？",
  "数到三一起蹦！一、二——"
 ],
 "하나도 안 매워요": [
  "surprise",
  "真的不辣？那我就舔一小下。",
  "不辣？那你怎么眼睛水汪汪的呀？",
  "西瓜切好啦，辣了就咬一口。",
  "给，水杯我帮你捧着。",
  "不辣也可以吃冰激凌吧？",
  "你先吃！我的舌头上回都跳起来啦！"
 ],
 "아직 안 끝났어요": [
  "think",
  "还没好呀？那我在这儿蹲一会儿。",
  "我就知道，还藏着最后一关！",
  "还剩一点点，分我一半好啦。",
  "我帮你按住这一页，不急着翻哦。",
  "我还没吃到最后一口呢！",
  "还差一拍！咚——这下齐啦！"
 ]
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
 "이름이 뭐예요": "想知道我的名字呀？我贴在小口袋上啦！",
 "취미가 뭐예요": "你最喜欢玩什么？能带上我吗？",
 "오늘 메뉴가 뭐예요": "今天吃什么呀？我踮脚也看不到菜单。",
 "이거 주세요": "就这个！我指的这个小小的！",
 "표 두 장 주세요": "两张票？有一张是给我的吗？",
 "물 좀 주세요": "也给我一小口水嘛，啊——",
 "커피를 좋아해요": "咖啡闻着香香的，怎么喝着苦苦的？",
 "음악을 좋아해요": "我也爱听歌！能分我一只耳机吗？",
 "저도 운동을 좋아해요": "你也喜欢运动？那咱俩一队！",
 "집에 가요": "回家咯！我能踩着你的影子走吗？",
 "은행에 가요": "去银行呀？我攒了一罐小硬币！",
 "내일 부산에 가요": "明天就去釜山？贝壳会等我们吗？",
 "빵을 먹어요": "掰开面包，呼——热气跑出来啦！",
 "뭘 먹어요": "让我闻闻，碗里藏了什么呀？",
 "같이 점심을 먹어요": "午饭坐我旁边嘛，我给你占好位子啦！",
 "창문을 열까요": "开一条小缝，让风钻进来好不好？",
 "언제 만날까요": "几点见呀？我怕我早到一百分钟！",
 "제가 도와드릴까요": "给我拿一个嘛，我力气可大了！",
 "쉬고 싶어요": "累啦？我的小垫子分你一半。",
 "뭐 먹고 싶어요": "你想吃什么？我猜是甜的！",
 "한국에 가고 싶어요": "去韩国的话，第一站你想去哪儿呀？",
 "출구가 어디예요": "出口在哪儿？我只看到一只小箭头！",
 "집이 어디예요": "你家附近也有小秋千吗？",
 "약속 장소가 어디예요": "说好在哪儿碰头呀？大树底下吗？",
 "이름을 써 주세요": "写大一点嘛，我想认得你的名字！",
 "문을 닫아 주세요": "门轻轻关哦，咔哒，就这样。",
 "사진을 찍어 주세요": "要拍啦？等一下，我还没摆好！",
 "학교에 있어요": "在学校呀！那我在校门口挥挥手。",
 "가방에 물이 있어요": "水瓶盖拧紧了吗？书本不会游泳呀。",
 "집에 누가 있어요": "家里有谁呀？我听到小脚步了！",
 "물만 마셔요": "只喝水呀？那果汁先放冰箱里。",
 "오늘만 쉬어요": "就休息今天？今天能不能长一点点？",
 "저만 알아요": "只有你知道？我把耳朵捂起来啦。",
 "두 명이에요": "两个！你一个，我一个，刚刚好。",
 "몇 명이에요": "几个人呀？别忘了数最矮的我！",
 "학생이 열 명이에요": "十个同学，要用两只手才数得完！",
 "오늘 안 가요": "今天不去呀？那我把鞋鞋脱掉啦。",
 "커피는 안 마셔요": "不喝咖啡呀？我有一盒牛奶！",
 "별로 안 비싸요": "不太贵？我数数口袋里的硬币哦。",
 "언제 왔어요": "什么时候来的？我怎么没听见脚步声？",
 "문자가 왔어요": "叮！谁发来的呀？",
 "어제 비가 왔어요": "怪不得今天有水坑可以踩！",
 "많이 드세요": "可以多吃点？那我再夹一小块！",
 "차 좀 드세요": "呼呼，茶要吹凉了再喝。",
 "먼저 드세요": "你先吃嘛，我帮你拿着勺子。",
 "천장에 손이 닿아요": "手能碰到天花板？你是不是长高啦！",
 "바닥에 발이 안 닿아요": "脚踩不到底呀？快拉住我！",
 "손이 닿아요": "还差一点点吗？我去搬小凳子！",
 "상자 안에 뭐가 있어요": "箱子里是什么呀？先让我摇一摇！",
 "차 안에 있어요": "原来在车里！我都找了三圈啦。",
 "주머니 안에 넣어요": "放进口袋，拍拍，嗯，还在！",
 "하나도 안 아파요": "真的一点都不疼？那我不皱眉头啦。",
 "하나도 안 어려워요": "一点也不难？我也要试试！",
 "돈이 하나도 없어요": "口袋翻过来了，连一枚硬币都没有！",
 "앞으로 가세요": "往前走！我先迈一小步。",
 "이 길로 가세요": "走这条呀？我记得路边有小花！",
 "출구로 가세요": "看，出口的小箭头在带路呢！",
 "밖에서 소리가 나요": "外面咚的一声，是谁回来啦？",
 "어디에서 소리가 나요": "嘘，听听看，声音从哪边跑来的？",
 "차에서 이상한 소리가 나요": "车车怎么咕噜咕噜的？先停下来看看吧。",
 "물이 없어요": "水没有啦？我去接，你帮我拿盖子！",
 "자리가 없어요": "没座位啦？咱们站一起等一会儿。",
 "오늘은 수업이 없어요": "今天没课！书包也可以睡懒觉啦！",
 "손부터 씻어요": "先洗手！我的小指头还没洗到呢。",
 "저부터 할게요": "你先来，我乖乖排第二！",
 "숙제부터 해요": "先写作业吧，写完就能玩啦！",
 "도서관은 조용해요": "图书馆里，连翻书都要轻轻的。",
 "밤에는 조용해요": "夜里好静呀，能听见我眨眼吗？",
 "교실이 조용해요": "教室安静吗？我听见铅笔沙沙沙。",
 "택시를 탔어요": "坐上出租车啦！咔哒，安全带扣好。",
 "몇 번 버스를 탔어요": "几路车呀？我帮你盯着车牌。",
 "처음 비행기를 탔어요": "第一次坐飞机，有没有摸到云呀？",
 "같이 공부해요": "一起学嘛，你读一句我跟一句。",
 "같이 걸어요": "一起走！我迈两步就追上你啦。",
 "내일 같이 가요": "明天一起去哦，拉钩！",
 "여름에 바다에 갔어요": "夏天去海边啦？鞋子里有没有偷偷跟来的沙子？",
 "주말에 쉬었어요": "周末睡饱了吗？我睡到太阳晒脚丫！",
 "아침에 사진을 찍었어요": "早上拍的呀！阳光像蜂蜜一样。",
 "꿈 같아요": "像做梦？那让我再闭一会儿眼睛。",
 "인형 같아요": "像小玩偶？你在说我呀？",
 "가족 같아요": "像家人一样……那我可以抱抱你吗？",
 "앉아도 돼요": "可以坐呀，我往旁边挪一挪。",
 "사진을 찍어도 돼요": "要拍照吗？等我问声「可以吗」！",
 "전화해도 돼요": "现在可以打电话吗？我练好说「喂」啦！",
 "아직 안 먹었어요": "还没吃呀？快去吧，我帮你看着书。",
 "아직 안 잤어요": "还没睡呀？再念一句就晚安哦。",
 "수업이 아직 안 끝났어요": "还没下课？我在走廊数地砖等你。"
}
 const tones=[
 [
  "那个……",
  "唔，",
  "欸……",
  "小声说哦，"
 ],
 [
  "嘿嘿，",
  "叮！",
  "嘿，",
  "嘻嘻，"
 ],
 [
  "嗯嗯，",
  "唔，",
  "嗯，",
  "好啦，"
 ],
 [
  "悄悄说哦，",
  "嗯，",
  "欸，",
  "我想呀，"
 ],
 [
  "嘿，",
  "唔，",
  "对啦，",
  "诶嘿，"
 ],
 [
  "呀！",
  "哇，",
  "嘿咻！",
  "哒哒，"
 ]
]
 const personal=[
 [
  "我先小小声念哦",
  "我、我可以问吗",
  "拉着手念嘛"
 ],
 [
  "我找到两截啦",
  "猜猜我要问什么",
  "嘿，逮到你啦"
 ],
 [
  "一半给你，一半给我",
  "这一面写问题哦",
  "小词卡排好啦"
 ],
 [
  "我想把这句拍下来",
  "凑近点，想听你说",
  "这句夹片小叶子"
 ],
 [
  "一口一小块",
  "让我也问问嘛",
  "这句像颗小糖"
 ],
 [
  "一人一拍哦",
  "轮到你接啦",
  "拍拍手，跟我念"
 ]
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
   return [[note+'……我先试着说一遍，是'+hint+'的意思呀。','抓到线索！'+note+' 让我想起了'+hint+'。','把'+note+'和'+hint+'放一块儿，排排坐。','我想把'+note+'圈起来，旁边用小字写上'+hint+'。','捡到一颗单词糖！'+note+'，记得它是'+hint+'吗？',note+'！我念韩语，下一拍你来念，'+hint+'！'][p],'book']
  }
  const index=question?1:tokens.length>2?0:2
  const parts=tokens.length>1?tokens.slice(0,Math.ceil(tokens.length/2)).join(' ')+' / '+tokens.slice(Math.ceil(tokens.length/2)).join(' '):key
  return [personal[p][index]+'：「'+(question?key+'?':parts)+'」',question?'think':index?'wave':'book']
 }
 const say={
 "notes": [
  "我帮你按着本子，风就翻不走啦。",
  "随便挑个字，我来找它躲在哪页！",
  "小星星放一排，记住的放一排。",
  "你翻页，我来夹小叶子。",
  "这本子像菜单！今天点哪个词？",
  "翻一页，啪！再翻一页，啪！"
 ],
 "kept": [
  "小星星亮啦！我悄悄看一眼。",
  "嘿，被我逮住啦！",
  "咔哒，小词卡坐好啦！",
  "咔嚓！又多了一张。",
  "收好啦，跟糖果放一起！",
  "叮！新队员来报到！"
 ],
 "write": [
  "我捂住嘴巴，等你写哦。",
  "我闭眼啦……只偷看一小眼！",
  "笔给你，橡皮我帮你拿着。",
  "我坐这儿，不碰你的笔尖。",
  "我不催，我小口小口吃。",
  "嘘，我的小脚也不动啦。"
 ],
 "done": [
  "写好啦？念给我听听嘛。",
  "让我瞧瞧，有没有藏小秘密？",
  "我们从第一个字数过去吧。",
  "这句我想听你轻轻念。",
  "轮到我听啦，耳朵竖好咯！",
  "你念，我来配小鼓声！"
 ],
 "good": [
  "我忍不住要大声说耶啦！",
  "你怎么比小侦探还快呀！",
  "每一格都对上啦，嘿嘿。",
  "笑一笑嘛，咔嚓！",
  "对啦！奖励你蛋糕上那颗樱桃！",
  "耶——接住我的小击掌！"
 ],
 "miss": [
  "我在呢。咱们挨着再写一遍？",
  "哪一笔躲猫猫啦？一起找！",
  "拆成小块块，先看第一块。",
  "我帮你指着，慢慢看哦。",
  "像切蛋糕那样，分开看嘛。",
  "咚、哒！这回我慢一点陪你。"
 ],
 "grammar": [
  "我、我也会念",
  "抓到啦！原来是",
  "这儿贴个小标签",
  "小叶子夹在这里啦",
  "我挑中这一口啦",
  "跟我拍手念"
 ]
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
  for(const box of waiting)if(!box.isConnected){
   peekObserver.unobserve(box)
   waiting.delete(box)
  }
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
    show(anchor,'grammar','book','「'+pattern+'」。'+(pattern.includes(tail)||tail===pattern?'':'咱俩来找找「'+cue+'」吧。'))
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
