const liveUrl = "https://lzl2lzl.github.io/tsukumo99-live/";

const extraPostcards = [
  "assets/postcard-cos-extra-1.webp",
  "assets/postcard-cos-extra-2.webp",
  "assets/postcard-cos-extra-3.webp"
];
const postcardShelves = [
  { orientation: "landscape", cards: [] },
  { orientation: "landscape", cards: [] },
  {
    orientation: "portrait",
    cards: [
      { image: "assets/postcard-yuchuan-snow.webp", title: "在玩雪哦", sponsored: true },
      { image: "assets/postcard-yuchuan-holiday.webp", title: "MERRY CHRISTMAS~", sponsored: true },
      { image: "assets/postcard-cos-1.webp", title: "你才搞Cosplay呢？", secret: true },
      { image: "assets/postcard-cos-2.webp", title: "你才搞Cosplay呢？", secret: true }
    ]
  },
  {
    orientation: "landscape",
    cards: [
      { image: "assets/postcard-lanlan-orange.webp", title: "月云鸟牌音响", sponsored: true },
      { image: "assets/postcard-lanlan-ducks.webp", title: "绿头鸭", sponsored: true },
      { image: "assets/postcard-night.webp", title: "宇都木的屁股", credit: "感谢@Abram 接稿" }
    ]
  }
];

const recitalRule = {
  text:"在 CP33 现场大声念出羞耻台词",
  hint:"随机抽取或自选一段台词，在摊位前大声念出来！\n如果手机没电了，请找坐摊的老师获取纸质版~",
  link:"打开念台词小工具",
  href:"#event"
};

const creationRule = {
  text:"创作过 ŹOOĻ 相关同人作品",
  hint:"请向坐摊的老师展示自己的作品"
};

const gameRule = {
  text:"摊位线上游戏通关",
  hint:"玩一局可能要几分钟，可以先通关再来摊位。记得把通关画面截图给坐摊的老师看。",
  link:"去玩游戏 →",
  href:"#games"
};

const messageRule = {
  text:"写下留言",
  hint:"来到摊位，向坐摊的老师展示准备发布的内容，然后当场发布~",
  link:"去写留言 →",
  href:"#cp33/write"
};

const purchaseRule = {
  text:"任意消费",
  hint:"不知道如何在这个全是无料的摊位消费？",
  note:"询问坐摊的老师！"
};

const giveaway = {
  title:"求一下月云了可能会悄悄给你",tag:"无料 · 随便拿",paragraphs:[],
  captions:["有人发现隔壁摊位是里芭蕾，进行一个激情加印","印量不多，不会摆放在摊位上，需要现场问北极天鹅"]
};
const items = {
  pass: {
    ...giveaway,cover:"assets/pass-1.jpg",secondPass:"assets/pass-2.jpg",
    specs:{"尺寸":"85 × 54 mm","工艺":"光膜"}
  },
  pins: {
    ...giveaway,cover:"assets/pins.jpg",
    specs:{"款式":"三款","直径":"58 mm","工艺":"亮膜","背面":"铁底安全针"}
  },
  live: {
    tag: "无料 · 随便拿",
    title: "DIŹ WORLD TOUR 2026",
    slogan: "“Once and for all, dice away.”",
    subtitle: "ŹOOĻ 乐队 paro 传单",
    credits: {"主视觉":"兰澜","网页设计":"lzl2lzl","音效":"夏一页"},
    specs: {"尺寸":"A5","纸张":"铜版纸"},

    cover: "assets/live-front.png",
    backCover: "assets/live-back.png",
    paragraphs: [
      "在平行世界里，ŹOOĻ 的 4 位成员和 2 位经纪人共同组建了 TSUKUMO99 乐队。",
      "扫码进入乐队官网，模拟购票、听歌、阅读成员故事。"
    ],
    link: { label: "进入 TSUKUMO99 LIVE", url: liveUrl }
  },
  stickers: {
    tag: "售卖 · 0.99",
    title: "震惊！本摊位唯一制品！",
    specs: {"尺寸":"6 × 9 cm","材质":"双透明不干胶"},
    credit: "感谢@靈蛇 接稿",
    keywords: ["士了"],
    cover: "assets/shiryo-stickers.webp",
    paragraphs: []
  },
  glassBird: {
    blurb: "有的鸟跳上树顶，鳞片一样的羽毛泛着玻璃质感的光。\n它们吸收了周围的色彩，散发着令人厌恶的光污染，让天空和湖水\n也一并成为了反光的一部分。\n这种颜色就像是舞台炫目的光线，吵闹得让人头晕目眩。",
    keywords: ["月云了个人向","意识流"],
    specs: {"开本":"A6","篇幅":"24P · 6k 字","封面":"珠光","内页":"黑白"},
    tag: "无料 · 有条件",
    title: "玻璃鸟",
    englishTitle: "Iridescence",
    cover: "assets/glass-bird.webp",
    paragraphs: ["*注：宇都木士郎仅为剧情需要出场200字，无 CP 属性。"],
    conditions: [
      gameRule,
      recitalRule,
      messageRule,
      purchaseRule,
      {text:creationRule.text,hint:"CPP 可添加的同人创作类别都算",note:"请向坐摊的老师展示！"},
      {text:"消费过 ŹOOĻ 经纪人的官谷或同人制品",hint:"月云了或宇都木士郎相关任意消费，需要购买记录或实物自证",note:"请向坐摊的老师展示！"},
      {text:"无料本互换",hint:"可跨 IP，啥都吃",note:"现场咨询 @并不知道什么叫做可爱"},
      {addon:true,text:"非要买的话也可以，和泉三月",hint:"满足前七项中的任意一项后，才可以加购复数"}
    ],
    link: { label: "全文试阅", url: "http://xhslink.com/o/231inFi2ijg" }
  },
  notFriends: {
    title:"Not Friends",
    keywords:["士了","短篇集"],
    specs:{"开本":"A5","篇幅":"2 万字","装订":"骑马订"},
    cover:"assets/not-friends.png",
    notice:"滑铲失败，哈哈！下次见！",
    paragraphs:[],
    credits:{"封面画师":"郁川拾","封面设计":"无人问津"},
    stories:[
      {title:"这完全彻底一点也不公平"},
      {title:"因为恋人完全没有什么了不起",preview:"https://xhslink.com/o/5J9MGCVhBjo"},
      {title:"永恒的争吵和不会放弃的心"}
    ],
    link:{label:"试阅",url:"http://xhslink.com/o/6Rv0DeTv1Ej"}
  },
  zero: {
    keywords: ["士了"],
    specs: {"开本":"A5","篇幅":"2.5 万字","工艺":"纯手工制作！！！"},
    tag: "无料 · 有条件",
    title: "谎言会在零点破碎",
    paragraphs: [],
    conditions: [
      {text:"无料本互换",hint:"请带上自己的无料本，到摊位交换"},
      creationRule,
      recitalRule
    ]
  },
  hearts: {
    keywords: ["天悠"],
    specs: {"开本":"A5","篇幅":"6.5k 字","工艺":"纯手工制作！！！"},
    blurb: "一觉醒来亥清悠和他宿命般的宿敌交换了身体？究竟发生了什么让他们在黑暗狭小空间里直面心里，用灵魂对抗枷锁破除诅咒。最终在舞台绽放独特光芒。",
    tag: "无料 · 有条件",
    title: "心意相通，从此刻开始",
    paragraphs: [],
    conditions: ["给摊位上的努努拍张照，就可以领取这本无料"]
  },
  zool: {
    authorUrl: "https://xhslink.com/m/7LqE3KtmJw5",
    blurb: "特摄梗+声优梗+？\n动物园激情做梦\n白天睡觉最香了",
    keywords: ["ŹOOĻ","一般向","搞笑","特摄梗","声优梗"],
    specs: {"开本":"A5","篇幅":"28P"},
    title: "睡到哪里就组哪里噜！",
    cover: "assets/zool-cover.webp",
    consigned: true,
    tag: "售卖 · 15r",
    paragraphs: [],
    preview: [
      "assets/zool-preview-1.webp",
      "assets/zool-preview-2.webp",
      "assets/zool-preview-3.webp",
      "assets/zool-preview-4.webp"
    ]
  },
  detective: {
    authorUrl: "https://xhslink.com/m/8aeyuDV4ive",
    blurb: "无敌侦探和他强劲的对手\n还有会倒垃圾的狗\nCP33，与你见面！",
    keywords: ["千百","一般向"],
    specs: {"开本":"A5","篇幅":"52P"},
    title: "Detective Zzz 睡梦名侦探",
    cover: "assets/detective-cover.webp",
    consigned: true,
    tag: "售卖 · 15r",
    paragraphs: [],
    link: { label: "微博试阅", url: "https://weibo.com/1314287991/5332756361642447" }
  }
};


const gameItems = [
  { id:"missingRoom", cover:"assets/game-missing-room.webp", title:"并不存在的房间", description:"你路过月云事务所的|原社长办公室。\n门口放着一个紫色的游戏机，|没有人知道它的来历。", duration:"预计通关时间 5–8 分钟", url:"https://tsukumoryo.netlify.app/" },
  { id:"fish", cover:"assets/game-fishing.png", title: "钓鱼了了", description: "月云了获得了一个|可以捕捉偶像的鱼竿\n钓到的偶像会被捉进鱼篮里\n遇见……可怕的事……", duration:"预计通关时间 8–12 分钟", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/idol-fishing" },
  { id:"row", cover:"assets/game-rowing.png", title: "我讨厌划船", duration:"预计通关时间 ∞ 分钟", description: "这个游戏的意义是什么……\n这条河流究竟|什么时候才会有尽头？？？", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/i-hate-rowing" }
];
const liveGame = { id:"live", icon: "♪", title: "TSUKUMO99 LIVE", description: "ŹOOĻ 乐队paro，|扫码进入乐队官网，\n模拟购票、听歌、阅读成员故事。", url: liveUrl };
const onlineItems = [
  { id:"room", cover:"assets/game-ryocube.png", portrait:"room", title: "霸道了了在房间", description: "桌宠简易版，轻量陪伴网页，\n支持手机&平板使用。", url: "https://ryocube.netlify.app/" },
  { id:"pet", cover:"assets/game-desktop-pet.png", portrait:"pet", title: "霸道桌宠他姓月", description: "月云了桌宠，仅支持\nWindows & macOS 电脑使用。", url: "https://lzl2lzl.github.io/tsukumo99-download/" }
];

const detailTitle = document.querySelector("#item-title");
const detailBody = document.querySelector("#item-content");
function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (typeof text==="string" && text.includes("ŹOOĻ")) {
    for(const part of text.split(/(ŹOOĻ)/)){
      if(part!=="ŹOOĻ"){el.append(part);continue}
      const name=document.createElement("span");
      name.className="zool-name";
      name.textContent=part;
      el.append(name);
    }
  } else if (text) el.textContent = text;
  return el;
}

function heartsCover(title) {
  const book=makeElement("span","hearts-cover");
  book.setAttribute("aria-hidden","true");
  const cut=title.indexOf("，")+1;
  book.append(makeElement("span","",title.slice(0,cut)),makeElement("span","",title.slice(cut)));
  return book;
}

// Media files are generated at build time. Entries: detail file, size, optional tile file.
const media = {"detective-cover.webp":["detective-cover.webp",680,1020,"thumb-detective-cover-d67ee0f6e9.webp"],
  "game-desktop-pet.png":["game-game-desktop-pet-d8d0ad9593.webp",400,436],
  "game-fishing.png":["game-game-fishing-568d20355b.webp",218,243],
  "game-rowing.png":["game-game-rowing-04cf5c37c4.webp",218,214],
  "game-ryocube.png":["game-game-ryocube-1658192570.webp",218,238],
  "glass-bird.webp":["glass-bird.webp",940,670,"thumb-glass-bird-30a7ebc2a4.webp"],
  "live-art.webp":["game-live-art-9563e95209.webp",218,291],
  "live-back.png":["detail-live-back-6c966fe401.webp",960,1324],
  "live-front.png":["detail-live-front-e6abe1a269.webp",600,800,"thumb-live-front-8b5b8793cf.webp"],
  "not-friends.png":["detail-not-friends-e182a19866.webp",1360,942,"thumb-not-friends-b6482a416a.webp"],
  "pass-1.jpg":["detail-pass-1-0af9bdaf67.webp",270,430,"detail-pass-1-0af9bdaf67.webp"],
  "pass-2.jpg":["detail-pass-2-9bdb96fe18.webp",270,430,"detail-pass-2-9bdb96fe18.webp"],
  "pins.jpg":["detail-pins-fcc802ce7b.webp",547,254,"detail-pins-fcc802ce7b.webp"],
  "postcard-cos-1.webp":["detail-postcard-cos-1-f5b72bb5b0.webp",800,1200,"thumb-postcard-cos-1-307552ba13.webp"],
  "postcard-cos-2.webp":["detail-postcard-cos-2-6e4adbf722.webp",800,1200,"thumb-postcard-cos-2-dbbfa263c6.webp"],
  "postcard-cos-extra-1.webp":["detail-postcard-cos-extra-1-a212da5890.webp",960,540],
  "postcard-cos-extra-2.webp":["detail-postcard-cos-extra-2-a098fa705e.webp",960,540],
  "postcard-cos-extra-3.webp":["detail-postcard-cos-extra-3-f0e7cf84fe.webp",960,540],
  "postcard-lanlan-ducks.webp":["detail-postcard-lanlan-ducks-e6f9a9e31e.webp",820,615,"thumb-postcard-lanlan-ducks-6cc91560d8.webp"],
  "postcard-lanlan-orange.webp":["detail-postcard-lanlan-orange-8ef02dd918.webp",820,615,"thumb-postcard-lanlan-orange-ae3bd838ca.webp"],
  "postcard-night.webp":["detail-postcard-night-1c7ab3484a.webp",820,582,"thumb-postcard-night-e94810c643.webp"],
  "postcard-yuchuan-holiday.webp":["detail-postcard-yuchuan-holiday-646cc88675.webp",800,1200,"thumb-postcard-yuchuan-holiday-6193678d6e.webp"],
  "postcard-yuchuan-snow.webp":["detail-postcard-yuchuan-snow-c417488478.webp",820,1093,"thumb-postcard-yuchuan-snow-10868955a7.webp"],
  "shiryo-stickers.webp":["shiryo-stickers.webp",458,711,"thumb-shiryo-stickers-5c1e353474.webp"],
  "zool-cover.webp":["zool-cover.webp",680,1020,"thumb-zool-cover-d7fd3ea4cf.webp"],
  "zool-preview-1.webp":["page-zool-preview-1-61e51adaed.webp",1000,1402],
  "zool-preview-2.webp":["page-zool-preview-2-b6b9e76d0f.webp",1000,1402],
  "zool-preview-3.webp":["page-zool-preview-3-1213b40f6c.webp",1000,1402],
  "zool-preview-4.webp":["page-zool-preview-4-8711a6a102.webp",1000,1402]};
const loadedPictures = new Set();
const cards = new Map();
function watchPreview(plate){
  const images=Array.from(plate.querySelectorAll("img"));
  function update(){
    if(images.some(img=>img.naturalWidth)){
      delete plate.dataset.preview;
    }else{
      plate.dataset.preview=images.every(img=>img.hasAttribute("src")&&img.complete)?"failed":"loading";
    }
  }
  for(const img of images){
    // The catalog link already carries the accessible product name.
    img.alt="";
    img.addEventListener("load",update);
    img.addEventListener("error",update);
  }
  update();
}
let tileFrame=0;
const tileObserver=typeof IntersectionObserver==="function"
  ? new IntersectionObserver(scheduleTiles) : null;
function scheduleTiles(){
  if(tileFrame || document.hidden)return;
  tileFrame=requestAnimationFrame(()=>{
    tileFrame=0;
    if(current!=="catalog"||document.hidden)return;
    for(const card of document.querySelectorAll("#grid .product")){
      const rect=card.getBoundingClientRect();
      if(rect.bottom<=0 || rect.top>=innerHeight)continue;
      // Let the browser prioritize visible thumbnails independently of slow earlier requests.
      tileObserver?.unobserve(card);
      for(const img of card.querySelectorAll("img[data-tile]")){
        img.fetchPriority=rect.top<innerHeight/3?"high":"low";
        const src=img.dataset.tile;
        delete img.dataset.tile;
        img.src=src;
      }
    }
  });
}
if(!tileObserver)window.addEventListener("scroll",scheduleTiles,{passive:true});
window.addEventListener("resize",scheduleTiles);
document.addEventListener("visibilitychange",scheduleTiles);

const pageObserver=typeof IntersectionObserver==="function"
  ? new IntersectionObserver(entries=>{
    for(const {target,isIntersecting} of entries){
      if(!isIntersecting||!target.isConnected||!target.dataset.page)continue;
      pageObserver.unobserve(target);
      target.src=target.dataset.page;
      delete target.dataset.page;
    }
  }):null;

function makeImage(src,alt,className,mode="detail"){
  const img=makeElement("img",className);
  const asset=media[src.slice(7)];
  const [file,width,height,tile]=asset||[];
  const url=asset?"assets/"+(mode==="tile"&&tile?tile:file):src;
  if(className==="cover"){
    // Keep the description for screen readers without printing it over a pending image.
    img.alt="";
    img.setAttribute("aria-label",alt);
    img.addEventListener("load",()=>{img.alt=alt});
    img.addEventListener("error",()=>{img.alt=img.style.backgroundImage?"":"图片加载失败"});
  }else img.alt=alt;
  img.decoding="async";
  img.addEventListener("load",()=>{
    loadedPictures.add(url);
    img.classList.remove("image-failed");
    img.style.removeProperty("background-image");
  });
  img.addEventListener("error",()=>{
    img.classList.add("image-failed");
    if(!img.dataset.retried && navigator.onLine){
      img.dataset.retried="1";
      setTimeout(()=>retryImage(img),2200);
    }
  });
  if(mode==="tile"){
    img.dataset.tile=url;
    return img;
  }
  if(asset&&(mode==="page"||className==="cover")){
    img.width=width;
    img.height=height;
    if(className==="cover")img.style.setProperty("--ratio",width/height);
    if(tile&&tile!==file&&loadedPictures.has("assets/"+tile)){
      img.style.backgroundImage='url("assets/'+tile+'")';
    }
  }
  if(mode==="page"&&pageObserver){
    img.dataset.page=url;
    pageObserver.observe(img);
  }else{
    if(className==="cover")img.fetchPriority="high";
    img.src=url;
  }
  return img;
}
function retryImage(img){
  const plate=img.closest(".plate");
  if(!img.isConnected||!(plate||img).offsetWidth||!img.classList.contains("image-failed"))return;
  if(plate?.dataset.preview==="failed")plate.dataset.preview="loading";
  img.src=img.src;
}
window.addEventListener("online",()=>{
  document.querySelectorAll("img.image-failed").forEach(retryImage);
  scheduleTiles();
});


function makePostcardDisclosure(actions) {
  const disclosure = makeElement("section", "postcard-disclosure");
  disclosure.setAttribute("aria-label","明信片小剧场");
  function scene(step) {
    const line = makeElement("p","ink-line",{
      first:"你真的要吃吗？", again:"你真的要吃吗？？？？",
      stop:"哦", reveal:"实际上我还有一些……"
    }[step]);
    const asking = step === "first" || step === "again";
    if (asking) line.replaceChildren(makeElement("span","ink-pause","……"),makeElement("span","ink-question",line.textContent));
    line.tabIndex = -1;
    disclosure.replaceChildren(line);
    if (step === "reveal") {
      const note = makeElement("p","postcard-note","如果有老师想吃的话可以偷偷联系@北极天鹅（当天COS月云了），ta会偷偷拿出来……怪不好意思的！！！");
      const gallery = makeElement("div","postcard-extras");
      extraPostcards.forEach((image,index) => {
        gallery.append(makeImage(image, `另外三张 Cosplay 明信片的第 ${index + 1} 张`,null,"page"));
      });
      disclosure.append(note,gallery);
      actions.append(action("围观正片","http://xhslink.com/o/As1vPEBVIUS",true));
    } else if (asking) {
      const choices = makeElement("div","ink-choices");
      function choice(text,next) {
        const button = makeElement("button",null,text);
        button.type = "button";
        button.onclick = () => scene(next);
        choices.append(button);
      }
      choice("是的",step === "first" ? "again" : "reveal");
      choice("不是","stop");
      choice("你猜","stop");
      disclosure.append(choices);
    }
    if (disclosure.isConnected) {
      line.focus({preventScroll:true});
      line.scrollIntoView({block:"nearest"});
    }
  }
  scene("first");
  return disclosure;
}

function addPreview(actions, item) {
  const previewLabel = "站内试阅";
  const previewButton = makeElement("button", "item-action", previewLabel);
  previewButton.type = "button";
  previewButton.setAttribute("aria-controls", "manga-preview");
  previewButton.setAttribute("aria-expanded", "false");

  const preview = makeElement("section", "manga-preview");
  preview.id = "manga-preview";
  preview.hidden = true;
  previewButton.addEventListener("click", () => {
    if (preview.hidden && !preview.hasChildNodes()) {
      item.preview.forEach((src, index) => {
        const page = makeImage(src, `${item.title}试阅第 ${index + 1} 页`,null,"page");
        preview.append(page);
      });
    }
    preview.hidden = !preview.hidden;
    previewButton.setAttribute("aria-expanded", String(!preview.hidden));
    previewButton.textContent = preview.hidden ? previewLabel : "收起试阅";
    if (!preview.hidden) preview.scrollIntoView({ block: "start" });
  });

  actions.append(previewButton);
  detailBody.append(preview);
}

const $ = s => document.querySelector(s);
const authors = ["并不知道什么叫做可爱","不愿透露姓名的狗丸透真粉丝","天悠酱崛起","幽霊霊霊","妹妹头いいね！","郁川拾","兰澜","lzl2lzl","北极天鹅"];
// 展品展示权重，数值越大越靠前。按编号设置，筛选不会改变相对顺序。
const displayWeights = {
  live: 170, glassBird: 160, zero: 150, hearts: 140,
  zool: 130, detective: 120, notFriends: 110, stickers: 100,
  card0: 90, card1: 80, card4: 70, card5: 60, card6: 50,
  card2: 40, card3: 30, // 两张 Cosplay 明信片
  pass: 20, pins: 10   // 小卡、吧唧
};
const catalog = [];
function register(id, author, kind, type, item=items[id]){
  const group=["文本","漫本"].includes(kind)?"同人本":kind==="明信片"?"明信片":"其他";
  catalog.push({...item,id,author:authors[author],kind,group,type,weight:displayWeights[id] ?? 0});
}
register("live",null,"传单","无料");
register("glassBird",7,"文本","无料");
register("zero",1,"文本","无料");
register("hearts",2,"文本","无料");
register("zool",3,"漫本","售卖");
register("detective",4,"文本","售卖");
register("notFriends",0,"文本","非卖品");
register("stickers",0,"贴纸","售卖");
register("pass",null,"小卡","无料");
register("pins",null,"吧唧","无料");
postcardShelves.flatMap(s=>s.cards).forEach((card,i)=>{
  register("card"+i, [5,5,0,0,6,6,0][i],"明信片","无料",{
    ...card,tag:"无料 · 有条件",cover:card.image,
    conditions:[{
      text:"对上过眼神，是搞爱娜娜的人",
      hint:"询问坐摊的老师能不能吃，只要是不讨厌月云了的娜人就会同意"
    }],
    paragraphs:[]
  });
});
catalog.sort((a,b)=>b.weight-a.weight);
const byId = id => catalog.find(it=>it.id===id);
function selectButtons(selector,labels,selected,change){
  const box=$(selector);
  box.replaceChildren(...labels.map(label=>{
    const b=makeElement("button","",label);
    b.type="button";
    b.setAttribute("aria-pressed",selected.includes(label));
    b.onclick=()=>{
      const next=selected.includes(label)?selected.filter(x=>x!==label):[...selected,label];
      change(next);

    };
    return b;
  }));
}
function remember(state){
  history.replaceState({...history.state,...state},"");
}
function productLabel(it){
  if(it.type==="非卖品")return ["display-only","非卖品"];
  if(it.type==="售卖")return ["sale",it.consigned?"寄售":"制品"];
  if(it.type==="待定")return ["pending","领取待定"];
  if(it.tag==="无料 · 有条件")return ["limited","有条件无料"];
  if(it.tag==="无料 · 随便拿")return ["free","无条件无料"];
  return ["pending","无料 · 条件待定"];
}
function giveawayArt(it,mode){
  const art=makeElement("span","giveaway "+it.id);
  if(it.secondPass){
    art.append(makeImage(it.cover,"大神万理 STAFF PASS · 白衣",null,mode),makeImage(it.secondPass,"大神万理 STAFF PASS · 西装",null,mode));
  }else{
    for(let i=1;i<=3;i++){
      const pin=makeElement("span","pin");
      pin.append(makeImage(it.cover,"吧唧第 "+i+" 款",null,mode));
      art.append(pin);
    }
  }
  return art;
}
const stockView=(()=>{
  let badges={},timer,request,failed=false,wait=15000,lastSuccess=0;
  const active=()=>!document.hidden&&(current==="catalog"||current==="item");
  function paint(){
    if(current==="catalog"){
      for(const card of document.querySelectorAll("#grid .product")){
        const label=badges[card.dataset.itemId]||"";
        const stamp=card.querySelector(".stock-stamp");
        if(stamp.textContent===label)continue;
        stamp.textContent=label;
        card.classList.toggle("is-unavailable",!!label);
        card.setAttribute("aria-label",label?label+"，"+card.dataset.description:card.dataset.description);
      }
    }
    if(current==="item"){
      const label=badges[detailBody.dataset.itemId]||"";
      const tag=detailBody.querySelector(".stock-tag");
      if(tag){tag.textContent=label;tag.hidden=!label}
      const notice=detailBody.querySelector(".reading-notice");
      if(notice)notice.hidden=!!label;
    }
    const hint=document.querySelector('[data-screen="'+current+'"] .stock-hint');
    if(hint)hint.hidden=!failed;
  }
  async function sync(){
    clearTimeout(timer);
    if(!active()||request)return;
    const controller=new AbortController();
    request=controller;
    const timeout=setTimeout(()=>controller.abort(),6500);
    try{
      const res=await fetch(new URL("/cp33/stock",boardUrl),{signal:controller.signal,cache:"no-store",credentials:"omit",referrerPolicy:"no-referrer"});
      if(!res.ok)throw Error();
      const next=await res.json();
      if(!next||Array.isArray(next)||typeof next!=="object"||
        !Object.values(next).every(s=>typeof s==="string"&&s.length<=8))throw Error();
      if(request!==controller)return;
      badges=next;
      failed=false;
      lastSuccess=Date.now();
      wait=15000;
    }catch{
      if(request!==controller)return;
      failed=true;
      wait=Math.min(wait*2,60000);
    }finally{
      clearTimeout(timeout);
      if(request===controller){
        request=null;
        if(active()){
          paint();
          timer=setTimeout(sync,wait);
        }
      }
    }
  }
  function stop(){
    clearTimeout(timer);
    request?.abort();
    request=null;
  }
  function route(){
    if(!active())return stop();
    paint();
    if(failed||Date.now()-lastSuccess>=2000)sync();
    else if(!request){clearTimeout(timer);timer=setTimeout(sync,15000)}
  }
  document.addEventListener("visibilitychange",()=>document.hidden?stop():sync());
  window.addEventListener("online",sync);
  window.addEventListener("pagehide",stop);
  window.addEventListener("pageshow",e=>{if(e.persisted)sync()});
  return {paint,route};
})();
function filter(){
  const {kinds=[]}=history.state?.selections||{};
  const set=values=>{remember({selections:{kinds,...values}});filter()};
  selectButtons("#kinds",["同人本","明信片","其他"],kinds,v=>set({kinds:v}));
  const found=catalog.filter(it=>
    (!kinds.length||kinds.includes(it.group)));
  $("#count").textContent="共 "+found.length+" 件";
  tileObserver?.disconnect();
  const grid=$("#grid");
  const matches=found.map(it=>{
    if(cards.has(it.id))return cards.get(it.id);
    const a=makeElement("a","product");
    a.href="#item/"+it.id;
    a.dataset.type=it.type;a.dataset.itemId=it.id;
    const [tone,label]=productLabel(it);
    const price=tone==="sale"?it.tag.split(" · ")[1].replace(/r$/i,""):"";
    const visibleTerms=it.keywords||[];
    a.setAttribute("aria-label",[it.title,it.englishTitle,it.subtitle,it.kind==="明信片" ? (it.sponsored ? "感谢 @"+it.author+" 友情赞助" : "") : it.author,it.kind,...visibleTerms,label,price].filter(Boolean).join("，"));
    const img=it.id==="pass"||it.id==="pins"?giveawayArt(it,"tile"):it.id==="hearts"?heartsCover(it.title):it.cover?makeImage(it.cover,"",null,"tile"):makeElement("span","placeholder",it.title);

    if(it.id==="notFriends")img.classList.add("right-front");
    const plate=makeElement("span","plate");
    const badge=makeElement("span","badge "+tone,label);
    if(price)badge.append(makeElement("span","price",price));
    const artwork=it.id==="glassBird"?makeElement("span","a6-front"):img;
    if(artwork!==img)artwork.append(img);
    plate.append(artwork,badge,makeElement("span","kind-label",it.kind));
    if(it.group==="同人本" && visibleTerms.length){
      const tags=makeElement("span","attributes");
      tags.append(...visibleTerms.map(text=>makeElement("span",text===it.keywords[0]?"tag-subject":"tag-feature",text)));
      plate.append(tags);
    }
    if(it.cover)watchPreview(plate);
    const stamp=makeElement("span","stock-stamp","");
    stamp.setAttribute("aria-hidden","true");
    plate.append(stamp);
    a.dataset.description=a.getAttribute("aria-label");
    a.append(plate);
    cards.set(it.id,a);
    if(it.kind==="明信片")a.classList.add("postcard");
    return a;
  });
  if(matches.length!==grid.childElementCount||matches.some((node,i)=>grid.children[i]!==node))grid.replaceChildren(...matches);
  for(const card of matches)if(card.querySelector("[data-tile]"))tileObserver?.observe(card);
  scheduleTiles();stockView.paint();
  if(!found.length)$("#grid").append(makeElement("p","empty","没有符合条件的展品，试试重置筛选。"));
}
function appendRuleDetails(container,rule,tag="span"){
  if(rule.hint){
    for(const line of rule.hint.split("\n")){
      const hint=makeElement(tag,"rule-hint");
      const parts=line.split(/(一段台词，|在摊位前|获取纸质版~|当场发布~)/);
      parts.forEach((part,i)=>hint.append(i%2?makeElement("span","keep-together",part):part));
      container.append(hint);
    }
  }
  if(rule.note)container.append(makeElement("small","rule-note",rule.note));
  if(rule.link)container.append(action(rule.link,rule.href));
}
function action(text,url,external=false){
  const a=makeElement("a","item-action",text);
  a.href=url;
  if(external){a.target="_blank";a.rel="noopener"}
  return a;
}
function gameUrl(url,source){
  const u=new URL(url);
  u.searchParams.set("cp33",source);
  return u.href;
}

function showItem(it){
  detailBody.dataset.itemId=it.id;
  detailBody.classList.toggle("tour-page",it.id==="live");
  detailTitle.textContent=it.title;
  if(it.id==="live"){
    const [logo,...tour]=it.title.split(" ");
    detailTitle.replaceChildren(makeElement("em","tour-logo",logo)," "+tour.join(" "));
  }
  if(it.subtitle)detailTitle.append(makeElement("span","item-subtitle",it.subtitle));
  if(it.englishTitle){
    const subtitle=makeElement("span","english-title"," "+it.englishTitle);
    subtitle.lang="en";
    detailTitle.append(subtitle);
  }
  const tags=makeElement("div","item-tags");
  const [tone,method]=productLabel(it);
  const terms=it.keywords||[];
  const acquisition=makeElement("span","tag-method "+tone,method);
  if(tone==="sale")acquisition.append(makeElement("span","price",it.tag.split(" · ")[1]));
  const stockTag=makeElement("span","stock-tag","");
  stockTag.hidden=true;stockTag.setAttribute("role","status");
  tags.append(stockTag,makeElement("span","tag-kind",it.kind),acquisition);
  const [subject,...features]=terms;
  if(subject)tags.append(makeElement("span","tag-subject",subject));
  for(const term of features)tags.append(makeElement("span","tag-feature",term));
  detailBody.replaceChildren(tags);
  if(it.author && !it.credits && it.kind!=="明信片"){
    const author=makeElement("div","item-author");
    author.append(makeElement("span","","作者"),document.createTextNode(it.author));
    detailBody.prepend(author);
  }
  if(it.notice){
    const notice=makeElement("aside","reading-notice");
    notice.append(makeElement("strong","","纸本仅限现场翻阅"),makeElement("p","",it.notice));
    detailBody.append(notice);
  }
  if(it.specs){
    const section=makeElement("section","book-specs");
    const list=makeElement("dl");
    for(const [key,value] of Object.entries(it.specs)){
      const pair=makeElement("div");
      pair.append(makeElement("dt","",key),makeElement("dd","",value));
      list.append(pair);
    }
    section.append(list);
    detailBody.append(section);
  }
  if(it.id==="hearts") detailBody.append(heartsCover(it.title));
  if(it.id==="pass"||it.id==="pins") detailBody.append(giveawayArt(it));
  else if(it.backCover){
    const spread=makeElement("figure","flyer-spread");
    spread.append(makeImage(it.cover,it.title+" 正面 · 乐队插画","cover"),makeImage(it.backCover,it.title+" 背面 · LIVE 二维码","cover"));
    detailBody.append(spread);
  }else if(it.cover) detailBody.append(makeImage(it.cover,it.title,"cover"));
  for(const line of it.captions||[]) detailBody.append(makeElement("p","sponsor-credit giveaway-caption",line));
  if(it.stories){
    const contents=makeElement("section","book-contents");
    const list=makeElement("ol");
    for(const story of it.stories){
      const line=makeElement("li");
      const name="《"+story.title+"》";
      if(story.preview){
        const link=action(name,story.preview,true);
        link.className="story-preview";
        link.append(makeElement("span","","试阅 ↗"));
        line.append(link);
      }else line.textContent=name;
      list.append(line);
    }
    contents.append(makeElement("h3","","收录篇目"),list);
    detailBody.append(contents);
  }
  if(it.slogan){
    const slogan=makeElement("p","tour-slogan");
    slogan.lang="en";
    const split=it.slogan.indexOf(", ")+1;
    slogan.append(makeElement("span","",it.slogan.slice(0,split))," ",makeElement("span","",it.slogan.slice(split+1)));
    detailBody.append(slogan);
  }
  if(it.credits){
    const credits=makeElement("dl",it.stories?"book-credits":"tour-credits");
    const roles=it.author?{"作者":it.author,...it.credits}:it.credits;
    for(const [role,name] of Object.entries(roles)){
      const credit=makeElement("div",role==="作者"?"item-author":"");
      credit.append(makeElement("dt","",role),makeElement("dd","",name));
      credits.append(credit);
    }
    detailBody.append(credits);
  }
  if(it.blurb){
    const blurb=makeElement("p",it.id==="glassBird"?"book-blurb book-excerpt":"book-blurb");
    for(const line of it.blurb.split("\n")){
      if(blurb.childElementCount)blurb.append("\n");
      blurb.append(makeElement("span","",line));
    }
    detailBody.append(blurb);
  }
  for(const p of it.paragraphs) if(p!==it.author+"。")detailBody.append(makeElement("p","",p));
  const credit=it.credit || (it.sponsored ? "感谢 @"+it.author+" 友情赞助" : "");
  if(credit) detailBody.append(makeElement("p","sponsor-credit",credit));

  if(it.conditions){
    const box=makeElement("div","paper");
    const multiple=it.conditions.length>1;
    const heading=makeElement("div","rules-heading");
    heading.append(makeElement("h3","","领取条件"));
    if(multiple) heading.append(makeElement("span","",it.id==="glassBird"?"01–07 任选一项":"任选一项"));
    box.append(heading);
    const list=multiple?makeElement("ol","rule-list"):box;
    if(multiple) box.append(list);
    it.conditions.forEach(entry=>{
      const rule=typeof entry==="string"?{text:entry}:entry;
      const row=makeElement(multiple?"li":"p");
      if(rule.addon)row.classList.add("rule-addon");
      row.append(makeElement("span","rule-title",rule.text));
      appendRuleDetails(row,rule);
      list.append(row);
    });
    if(it.kind==="明信片"){
      box.classList.add("postcard-rules");
      if(it.sponsored) box.append(makeElement("p","mail-note","如果你有想塞给画师@"+it.author+"的无料，可以塞给摊主后续邮寄"));
    }
    detailBody.append(box);
  }
  if(it.notes?.length)detailBody.append(makeElement("h3","note-heading","补充说明"));
  for(const p of it.notes||[]) detailBody.append(makeElement("p","note",p));
  const actions=makeElement("div","row");
  if(it.secret) detailBody.append(makePostcardDisclosure(actions));
  detailBody.append(actions);
  if(it.link) actions.append(action(it.link.label,it.id==="live"?gameUrl(liveUrl,"item/live"):it.link.url,true));
  if(it.preview)addPreview(actions,it);
  if(it.authorUrl)actions.append(action("联系作者",it.authorUrl,true));
}
function links(selector,entries,source){
  $(selector).replaceChildren(...entries.map(it=>{
    const a=action("",it===liveGame?gameUrl(it.url,"games"):source?gameUrl(it.url,source):it.url,true);
    a.className="game";
    a.dataset.game=it.id;
    const art=it.cover?makeImage(it.cover,"",onlineItems.includes(it)?"":"game-cover"):it.url===liveUrl?makeImage("assets/live-art.webp",""):makeElement("i","",it.icon);
    if(art.tagName==="I"){
      const symbols=["<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"m18 3 4 10 11 1-8 8 2 11-9-6-10 6 3-11-8-8 11-1Z\"/></svg>","<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"M4 16 18 4l14 12M8 14v17h7V21h6v10h7V14\"/></svg>"];
      art.innerHTML=symbols[onlineItems.indexOf(it)]||"";
    }
    const copy=makeElement("span","game-copy");
    const description=makeElement("small","game-description");
    for(const line of it.description.split("\n")){
      const row=makeElement("span","game-line");
      for(const phrase of line.split("|"))row.append(makeElement("span","game-phrase",phrase));
      description.append(row);
    }
    const heading=makeElement("strong","game-title",it.title);
    const arrow=makeElement("span","game-arrow","↗");
    arrow.setAttribute("aria-hidden","true");
    heading.append(arrow);
    copy.append(heading,description);
    if(it.duration)copy.append(makeElement("small","game-duration",it.duration));
    if(it.portrait){
      const frame=makeElement("span","game-portrait portrait-"+it.portrait);
      frame.append(art);
      a.append(frame,copy);
    }else a.append(art,copy);
    return a;
  }));
}
function renderGames(archive){
  const source=history.state?.from?.endsWith("/glassBird")?"item/glassBird":"games";
  $("#game-types").replaceChildren(...["摊位游戏","历史发布"].map((label,i)=>{
    const button=makeElement("button","",label);
    button.setAttribute("aria-pressed",Boolean(i)===archive);
    button.onclick=()=>{remember({archive:Boolean(i)});renderGames(Boolean(i))};
    return button;
  }));
  $("#game-credits").hidden=!!archive;
  links("#games-list",archive?onlineItems:[liveGame,...gameItems],archive?null:source);
}
const recitalUrl=new URL("recital.js",document.currentScript.src);
recitalUrl.search=new URL(document.currentScript.src).search;
let recitalModule;
function renderRecital(){
  const area=$("#recital");
  if(!recitalModule){
    $("#recital-title").textContent="念台词小游戏";
    area.replaceChildren(makeElement("p","note","正在打开台本…"));
    recitalModule=import(recitalUrl.href);
  }
  recitalModule.then(({showRecital})=>{
    if(current==="draw")showRecital({el:makeElement,render,remember});
  }).catch(error=>{
    recitalModule=null;
    console.error("无法打开台本",error);
    if(current!=="draw")return;
    const retry=makeElement("button","","重新加载");
    retry.onclick=renderRecital;
    area.replaceChildren(makeElement("p","note","台本暂时没有加载成功。"),retry);
  });
}

history.scrollRestoration="manual";
let current="",poll;

let copyTimer;
document.querySelectorAll(".booth-team button").forEach(button=>{
  const handle=button.textContent.slice(1);
  button.setAttribute("aria-label","复制小红书账号 "+handle);
  button.onclick=async()=>{
    const status=$("#copy-status");
    try{
      await navigator.clipboard.writeText(handle);
      status.textContent="已复制 "+button.textContent;
    }catch{
      const range=document.createRange();
      range.selectNodeContents(button);
      const selection=window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent="请长按名字或账号复制";
    }
    clearTimeout(copyTimer);
    copyTimer=setTimeout(()=>status.textContent="",2500);
  };
});

// Clear this message to reopen the stamp guide.
const stampPause="严肃滑跪，忘记带印章了 (>_<)";
if(stampPause){
  $("#stamp-label").textContent="集章暂停";
  for(const el of [$("#about-stamp"),$("#stamp-status")]){
    el.textContent=stampPause;
    el.hidden=false;
  }
  $("#about-stamp").append(makeElement("span","","看印章预览 →"));
  $("#stamp-guide").hidden=true;
}
const stampWays=[
  purchaseRule,
  {...gameRule,text:"线上游戏通关"},
  {...recitalRule,text:"现场念台词",link:recitalRule.link+" →"},
  messageRule
];
function stampGuide(choice=0){
  const box=$("#stamp-guide");
  const way=stampWays[choice];
  const heading=makeElement("h3","","集章条件"); heading.append(makeElement("small","","四选一")); box.replaceChildren(heading);
  const buttons=makeElement("div","ways");
  stampWays.forEach((rule,i)=>{
    const b=makeElement("button","",rule.text);
    b.setAttribute("aria-pressed",i===choice);
    b.onclick=()=>{
      history.replaceState({...history.state,choice:i},"");
      stampGuide(i); box.querySelectorAll("button")[i].focus({preventScroll:true});
      $("#next-step").scrollIntoView({block:"nearest"});
    };
    buttons.append(b);
  });
  box.append(buttons);
  if(!way)return;
  const step=makeElement("div","paper");
  step.id="next-step";
  appendRuleDetails(step,way,"p");
  box.append(step);
}
function render(){
  const raw=location.hash.slice(1);
  let page=({extras:"games",guide:"catalog",desk:"catalog",booth:"catalog",guestbook:"cp33/guestbook","guide/postcards":"catalog",paid:"catalog"})[raw]||raw;
  if(page.startsWith("draw/"))page="draw";
  const item=/^(guide|item)\//.test(page)&&byId(page.split("/")[1]);
  if(page==="receipt"&&$("#receipt-link").hidden)page="cp33/guestbook";
  if(item)page="item";
  else if(!["catalog","games","about","event","draw","cp33/write","stamp","receipt","cp33/guestbook"].includes(page))page="entrance";
  if(page!=="cp33/write"&&review.open)review.close("edit");
  current=page;
  document.documentElement.classList.remove("direct");
  pageObserver?.disconnect();
  if(page!=="catalog")tileObserver?.disconnect();
  stopBoard();
  $("main").hidden=page==="entrance";
  document.querySelectorAll("[data-screen]").forEach(el=>el.hidden=el.dataset.screen!==page);
  if(page==="stamp"&&!stampPause)stampGuide(history.state?.choice);
  if(item)showItem(item);
  $("main nav a[href=\"#catalog\"]").hidden=page!=="item";
  if(page==="catalog"){
    if(!history.state?.selections){
      remember({selections:{kinds:raw==="guide/postcards"?["明信片"]:[]}});
    }
    filter();
  }
  if(page==="draw")renderRecital();
  else $("#recital dialog[open]")?.close();
  if(page==="games")renderGames(history.state?.archive??(raw==="extras"));
  if(page==="cp33/guestbook"){
    selectedTargets=history.state?.targets||[];
    clearBoard();
    showMessages();
    loadMessages();
  }
  if(page==="entrance")loadCount();
  stockView.route();
  window.boothPage=item?"item/"+item.id:page;
  window.dispatchEvent(new Event("cp33-route"));
  document.title=(page==="entrance"?"月云社长才不会这么可爱！":document.querySelector("[data-screen]:not([hidden]) h2").textContent)+" · 叁U23 · CP33";
  window.scrollTo(0,history.state?.y||0);
}
function back(){
  if(history.state?.from)history.back();
  else {history.replaceState({}, "",current==="item"?"#catalog":current==="cp33/write"?"#cp33/guestbook":"#entrance");render()}
}
$("#back").onclick=back;
document.addEventListener("click",e=>{
  const a=e.target.closest("a[href^='#']");
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();
  if(current==="cp33/write"&&note.readOnly)return;
  if(a.hash===location.hash)return;
  if(a.hash==="#cp33/write"){
    postResult.textContent="";
    if(!note.value.trim()){
      const target=current==="cp33/guestbook"&&selectedTargets.length===1?selectedTargets[0]:null;
      noteForm.querySelectorAll("input[type=radio]").forEach(r=>r.checked=r.name==="recipient"&&r.value===target);
      $("#success").textContent="";
      updateNotePrompt();
    }else postResult.textContent="已保留草稿，请确认收件人和留言内容。";
  }
  history.replaceState({...history.state,y:scrollY},"");
  history.pushState({from:location.hash||"#entrance"},"",a.hash);
  render();
});
window.addEventListener("popstate",render);
window.addEventListener("pageshow",e=>{if(e.persisted)render()});
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&current==="entrance")loadCount();
  if(current==="cp33/guestbook"){
    if(document.hidden)stopBoard();
    else loadMessages();
  }
});

const boardUrl = "https://tsukumo-table-cp33.netlify.app/cp33/messages";
const noteForm = document.querySelector("#note-form");
const note = document.querySelector("#note");
const noteLimit=Number(note.dataset.limit);
const noteLength=text=>Array.from(text.trim()).length;
function updateNoteCount(){
  const length=noteLength(note.value);
  const counter=$("#note-count");
  counter.classList.toggle("too-long",length>noteLimit);
  counter.textContent=length+" / "+noteLimit+(length>noteLimit?" · 超出 "+(length-noteLimit)+" 字":"");
}
note.addEventListener("input",updateNoteCount);
window.addEventListener("pageshow",updateNoteCount);
const postResult = document.querySelector("#post-result");
const loadResult = document.querySelector("#load-result");
const messages = document.querySelector("#messages");
const nickname=$("#nickname");
const recipientLabel=value=>value==="摊主"?"摊位":value;
const recipient=()=>noteForm.elements.recipient.value;
const visibility=()=>noteForm.elements.visibility.value;
function updateNotePrompt(){
  const mode=visibility();
  if(mode==="public")note.placeholder="写下想说的话，发布后所有人都能看见！";
  else if(mode==="private")note.placeholder="仅摊主不定期后台查看，不会公开！";
  else note.removeAttribute("placeholder");
}
noteForm.addEventListener("change",e=>{
  if(e.target.name==="visibility")updateNotePrompt();
});
window.addEventListener("pageshow",updateNotePrompt);
updateNotePrompt();
const targets=Array.from(noteForm.elements.recipient,r=>r.value);
let selectedTargets=[];
let entriesCache=null;
let pending;
let requestNumber=0;
let successTimer;
function showMessages(preserve=false){
  const previous=[...messages.children].find(el=>el.getBoundingClientRect().bottom>60);
  const oldTop=previous?.getBoundingClientRect().top;
  const setTargets=next=>{
    selectedTargets=next;
    remember({targets:next});
    clearBoard();
    showMessages();
    loadMessages();
  };
  $("#reset-targets").hidden=!selectedTargets.length;
  $("#reset-targets").onclick=()=>setTargets([]);
  selectButtons("#recipients-filter",targets,selectedTargets,setTargets);
  $("#recipients-filter").lastElementChild.textContent="摊位";
  if(!entriesCache)return;
  const visible=entriesCache.filter(e=>!selectedTargets.length||selectedTargets.includes(e.to));
  loadResult.textContent=boardTotal+" 条公开留言";
  moreMessages.hidden=entriesCache.length>=boardTotal;
  messages.replaceChildren();
  if(!visible.length)messages.append(makeElement("p","note",selectedTargets.length?"还没有写给所选收件人的公开留言。":"还没有公开留言。"));
  for(const entry of visible){
    const article=makeElement("article","message");
    article.dataset.id=entry.id;
    const time=new Date(entry.time).toLocaleString("zh-CN",{dateStyle:"medium",timeStyle:"short"});
    const heading=makeElement("header"); heading.append(makeElement("strong",null,entry.name||"匿名")); if(entry.to)heading.append(" 写给 ",makeElement("strong",null,recipientLabel(entry.to)));
    article.append(heading,
      makeElement("p",null,entry.text),makeElement("time",null,time));
    messages.append(article);
  }
  if(preserve&&previous&&scrollY>150){
    const next=[...messages.children].find(el=>el.dataset.id===previous.dataset.id);
    if(next)scrollBy(0,next.getBoundingClientRect().top-oldTop);
  }
}
let lastCount=0, boardVersion="", boardTotal=0, pauseMs=10000, countPending=false;
const moreMessages=makeElement("button","item-action","查看更多留言");
moreMessages.hidden=true;
moreMessages.id="more-messages";messages.after(moreMessages);
moreMessages.onclick=()=>loadMessages("next");
function updateCount(total){
  if(!Number.isInteger(total))return;
  lastCount=Date.now();
  $("#total").textContent=total||"";
}
async function loadCount(){
  if(countPending||Date.now()-lastCount<30000||document.hidden)return;
  countPending=true;
  const started=Date.now();
  try{
    const response=await fetch(boardUrl+"?view=count",{priority:"low",signal:AbortSignal.timeout(8000)});
    if(!response.ok)throw Error();
    const result=await response.json();
    if(lastCount<started)updateCount(Array.isArray(result)?result.length:result.total);
  }catch{
    if(lastCount<started)$("#total").textContent="";
  }finally{countPending=false}
}
function clearBoard(){
  entriesCache=null;
  boardVersion="";
  messages.replaceChildren();
  moreMessages.hidden=true;
  loadResult.textContent="正在读取留言…";
}
function stopBoard(){
  clearTimeout(poll);
  requestNumber++;
}
async function loadMessages(mode="check"){
  if(current!=="cp33/guestbook"||document.hidden)return;
  clearTimeout(poll);
  const number=++requestNumber;
  const url=new URL(boardUrl);
  url.searchParams.set("view","page");
  for(const to of selectedTargets)url.searchParams.append("to",to);
  const more=mode==="next"&&entriesCache?.length;
  if(more){
    url.searchParams.set("offset",entriesCache.length);
    url.searchParams.set("version",boardVersion);
  }else if(boardVersion)url.searchParams.set("since",boardVersion);
  moreMessages.disabled=true;
  try{
    const response=await fetch(url,{signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Error();
    const result=await response.json();
    if(number!==requestNumber)return;
    pauseMs=10000;
    if(result.unchanged&&entriesCache)return;
    // An older deployment returns an array. It can still serve the same UI.
    const rows=Array.isArray(result)?result.filter(e=>!selectedTargets.length||selectedTargets.includes(e.to)):result.entries;
    if(!Array.isArray(rows))throw Error();
    updateCount(Array.isArray(result)?result.length:result.total);
    boardTotal=result.count??rows.length;
    boardVersion=result.version||"";
    entriesCache=more&&result.start===entriesCache.length?entriesCache.concat(rows):rows;
    showMessages(true);
  }catch{
    if(number!==requestNumber)return;
    pauseMs=Math.min(60000,pauseMs*2);
    clearBoard();
    loadResult.textContent="网络不稳定，稍后自动重试。";
  }finally{
    if(number===requestNumber){
      moreMessages.disabled=false;
      if(!document.hidden&&current==="cp33/guestbook")poll=setTimeout(loadMessages,pauseMs);
    }
  }
}
window.addEventListener("online",()=>{
  if(current==="cp33/guestbook")loadMessages();
  if(current==="entrance")loadCount();
});

function sent(){
  postResult.textContent="";
  noteForm.querySelectorAll('[name="visibility"]').forEach(radio=>radio.checked=false);
  updateNotePrompt();
  if(current!=="cp33/write")return;
  const success=$("#success");
  success.textContent="已送达";
  clearTimeout(successTimer);
  successTimer=setTimeout(()=>success.textContent="",4500);
  if(history.state?.from==="#cp33/guestbook")history.back();
  else{
    history.replaceState({...history.state,y:0,targets:[]},"","#cp33/guestbook");
    render();
  }
}

noteForm.addEventListener("input",()=>{
  if(note.readOnly)return;
  postResult.textContent="";
  noteForm.querySelectorAll("[aria-invalid]").forEach(el=>{
    el.removeAttribute("aria-invalid");
    el.removeAttribute("aria-describedby");
  });
});
let temporaryBoardKey;
function getBoardKey(){
  const key="cp33.board.key";
  try{
    const saved=localStorage.getItem(key);
    if(saved&&/^([0-9a-f]{8}-)([0-9a-f]{4}-){3}[0-9a-f]{12}$/.test(saved))return saved;
    temporaryBoardKey??=crypto.randomUUID();
    localStorage.setItem(key,temporaryBoardKey);
    return temporaryBoardKey;
  }catch{return temporaryBoardKey??=crypto.randomUUID()}
}
const review=$("#send-review");
const previewText=$("#review-text");
function updatePreviewScroll(){
  if(!review.open)return;
  const more=previewText.scrollHeight-previewText.clientHeight;
  $("#review-more").hidden=more-previewText.scrollTop<2;
  previewText.tabIndex=more>1?0:-1;
}
previewText.addEventListener("scroll",updatePreviewScroll,{passive:true});
if("ResizeObserver" in window)new ResizeObserver(updatePreviewScroll).observe(previewText);
$("#edit-note").onclick=()=>review.close("edit");
$("#confirm-note").onclick=()=>review.close("send");
function confirmNote(name,to,text,mode){
  const audience=mode==="public"?"公开留言 · 所有人都能看见":"不公开留言 · 仅摊主不定期查看";
  const target=to==="摊主"?"摊位":to;
  if(!review.showModal){
    return window.confirm(["确认发给"+target+"吗？",audience,text,"署名　"+name,$("#review-rules").textContent].join("\n\n"));
  }
  $("#review-to").textContent=target;
  $("#review-name").textContent=name;
  previewText.textContent=text;
  $("#review-visibility").textContent=audience;
  review.returnValue="";
  review.showModal();
  review.querySelector(".review-content").scrollTop=0;
  previewText.scrollTop=0;
  updatePreviewScroll();
  return new Promise(resolve=>{
    review.addEventListener("close",()=>{
      previewText.textContent=$("#review-name").textContent="";
      resolve(review.returnValue==="send");
    },{once:true});
  });
}
noteForm.addEventListener("submit", async event => {
  event.preventDefault();
  if(note.readOnly||review.open||current!=="cp33/write")return;
  const text = note.value.trim();
  const name=nickname.value.trim();
  const to=recipient();
  const mode=visibility();
  function warn(field,message){
    postResult.textContent=message;
    field.focus();
    field.setAttribute("aria-invalid","true");
    field.setAttribute("aria-describedby","post-result");
  }
  if(!name||name.length>30)return warn(nickname,"请填写名字，最多 30 个字。");
  if(!targets.includes(to))return warn(noteForm.elements.recipient[0],"请选择收件人。");
  if(!["private","public"].includes(mode))return warn(noteForm.elements.visibility[0],"请选择公开留言或不公开留言。");
  if(!text)return warn(note,"请填写留言。");
  if(noteLength(text)>noteLimit)return warn(note,"留言最多 "+noteLimit+" 字，请精简后再发送。");
  postResult.textContent="";
  if(!await confirmNote(name,to,text,mode))return;
  if(current!=="cp33/write"||note.readOnly)return;
  if(name!==nickname.value.trim()||to!==recipient()||text!==note.value.trim()||mode!==visibility()){
    postResult.textContent="留言已修改，请重新确认。";
    return;
  }
  const hiddenPost=mode==="private";
  if(pending?.visibility!==mode||pending.text!==text||pending.name!==name||pending.to!==to)
    pending={id:crypto.randomUUID(),name,to,text,visibility:mode};
  nickname.readOnly=note.readOnly=true;
  noteForm.querySelectorAll("fieldset").forEach(f=>f.disabled=true);
  const button = noteForm.querySelector("button[type=submit]");
  button.disabled = true;
  postResult.textContent = "正在发送……";
  try {
    const response = await fetch(hiddenPost?new URL("/cp33/private",boardUrl):boardUrl, {
      method: "POST", headers: { "Content-Type": "application/json" },
      credentials:"omit",referrerPolicy:"no-referrer",body: JSON.stringify({...pending,boardKey:getBoardKey()}), signal: AbortSignal.timeout(15000)
    });
    if(response.status===400){postResult.textContent="请核对留言内容和字数后再发送。";return}
    if(response.status===429){postResult.textContent="发送太频繁，请稍后再试。";return}
    if (!response.ok || (await response.json()).id !== pending.id) throw new Error();
    $("#sent-time").textContent=new Date().toLocaleString("zh-CN");
    $("#receipt-link").hidden=false;
    pending = null;
    nickname.value = note.value = "";
    updateNoteCount();
    window.dispatchEvent(new Event("cp33-success"));
    sent();
  } catch {
    postResult.textContent = "暂时无法确认是否发送成功。请稍等，或用原文重试。";
  } finally {
    nickname.readOnly=note.readOnly=false;
    noteForm.querySelectorAll("fieldset").forEach(f=>f.disabled=false);
    button.disabled = false;
  }
});


render();

// Keep the worker scoped to this Pages project. Never install on the admin origin.
if("serviceWorker" in navigator && ["/tsukumo-table/","/tsukumo-table/index.html"].includes(location.pathname)){
  window.addEventListener("load",async()=>{
    try{
      await navigator.serviceWorker.register("./sw.js",{scope:"./"});
      const registration=await navigator.serviceWorker.ready;
      const paths=performance.getEntriesByType("resource").map(r=>new URL(r.name))
        .filter(u=>u.origin===location.origin&&u.pathname.startsWith("/tsukumo-table/assets/"))
        .map(u=>u.pathname);
      registration.active?.postMessage({type:"warm",paths});
    }catch{/* Private modes and unsupported storage fall back to HTTP caching. */}
  },{once:true});
}
