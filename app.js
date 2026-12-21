const liveUrl = "https://lzl2lzl.github.io/tsukumo99-live/";

const yuchuanCredit = "感谢 @郁川拾 友情赞助";
const lanlanCredit = "感谢 @兰澜 赞助";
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
      { image: "assets/postcard-yuchuan-snow.webp", title: "雪景明信片", credit: yuchuanCredit },
      { image: "assets/postcard-yuchuan-holiday.webp", title: "节日明信片", credit: yuchuanCredit },
      { image: "assets/postcard-cos-1.webp", title: "Cosplay 明信片一", secret: true },
      { image: "assets/postcard-cos-2.webp", title: "Cosplay 明信片二", secret: true }
    ]
  },
  {
    orientation: "landscape",
    cards: [
      { image: "assets/postcard-lanlan-orange.webp", title: "乐队明信片", credit: lanlanCredit },
      { image: "assets/postcard-lanlan-ducks.webp", title: "鸭子明信片", credit: lanlanCredit },
      { image: "assets/postcard-night.webp", title: "月夜明信片" }
    ]
  }
];

const items = {
  live: {
    tag: "无料 · 随便拿",
    title: "TSUKUMO99 LIVE — DICE AWAY",
    deskLabel: "TSUKUMO99 红海报",
    thumbnail: "assets/live-art.webp",
    cover: "assets/live-poster.webp",
    paragraphs: [
      "ŹOOĻ的4位成员+2位经纪人，在平行世界组成了乐队TSUKUMO99……",
      "现场的红色海报没有任何条件，随便拿。摊位也有电脑可以试玩。",
      "可以模拟买票、买周边，填自己的名字并下载 PNG 电子票据和购物明细，也可以看乐队成员的人设资料。"
    ],
    link: { label: "进入 TSUKUMO99 LIVE", url: liveUrl }
  },
  stickers: {
    tag: "售卖 · 0.99r",
    title: "士了贴纸",
    cover: "assets/shiryo-stickers.webp",
    paragraphs: ["6 × 9 厘米。"]
  },
  glassBird: {
    tag: "无料 · 有条件",
    title: "《玻璃鸟》",
    cover: "assets/glass-bird.webp",
    paragraphs: [
      "CP33 首发。月云了意识流个人向无料文本，6k 字。宇都木士郎有出场，剧情作用，无 CP 属性。",
      "A6，珠光封面，黑白内页 24P。",
    ],
    conditions: [
      "参与任意摊位小游戏",
      "任意摊位消费",
      "自证有 ŹOOĻ 相关产出",
      "展示月云了或宇都木士郎官方周边的购买记录或实物",
      "无料本互换，任意我搞过的坑都吃。"
    ],
    notes: [
      "3r 仅适用于代无法到场、且既不满足相关产出条件也不满足官方周边条件的朋友领取第二本。"
    ],
    link: { label: "全文试阅", url: "http://xhslink.com/o/231inFi2ijg" }
  },
  zero: {
    tag: "无料 · 有条件",
    title: "《谎言会在零点破碎》",
    paragraphs: [
      "一位不愿透露姓名的狗丸透真粉丝。",
      "士了，A5，2.5W。无料本纯手搓形态。"
    ],
    notes: [
      "无料本互换、自证有为zool产过粮、CP33在现场大喊羞耻台词（有机会）。"
    ]
  },
  hearts: {
    tag: "领取待定",
    title: "《心意相通，从此刻开始》",
    paragraphs: ["天悠酱崛起。", "天悠，A5。领取方式待定。"]
  },
  zool: {
    title: "《睡到哪里就组哪里噜！》",
    cover: "assets/zool-cover.webp",
    tag: "寄售 · 15r",
    paragraphs: ["幽霊霊霊。", "zool一般向搞笑黑白漫画，A5 28P（特摄梗+声优梗较多）。"],
    preview: [
      "assets/zool-preview-1.webp",
      "assets/zool-preview-2.webp",
      "assets/zool-preview-3.webp",
      "assets/zool-preview-4.webp"
    ]
  },
  detective: {
    title: "《Detective Zzz 睡梦名侦探》",
    cover: "assets/detective-cover.webp",
    tag: "寄售 · 15r",
    paragraphs: ["妹妹头いいね！", "千百本，A5 一般向小说，52P。"],
    link: { label: "微博试阅", url: "https://weibo.com/1314287991/5332756361642447" }
  }
};


const gameItems = [
  { icon: "✦", title: "钓鱼了了", description: "拿起鱼竿，把偶像钓进鱼篮。", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/idol-fishing" },
  { icon: "≈", title: "我讨厌划船", description: "SHIRYO99 划船小游戏。", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/i-hate-rowing" }
];
const liveGame = { icon: "♪", title: "TSUKUMO99 LIVE", description: "模拟买票、买周边，下载写着自己名字的电子票。", url: liveUrl };
const onlineItems = [
  { icon: "□", title: "霸道了了在房间", description: "给用 iPad 画画的亲友做的轻量陪伴网页。", url: "https://ryocube.netlify.app/" },
  { icon: "◇", title: "霸道桌宠他姓月", description: "月云了桌宠，提供 Windows 和 macOS 下载。", url: "https://lzl2lzl.github.io/tsukumo99-download/" }
];

const detailTitle = document.querySelector("#item-title");
const detailBody = document.querySelector("#item-content");
function makeElement(tag, className, text) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}

function makeImage(src, alt, className) {
  const img = makeElement("img", className);
  img.src = src;
  img.alt = alt;
  img.decoding = "async";
  return img;
}

function makePostcardDisclosure() {
  const disclosure = makeElement("details", "postcard-disclosure");
  const gallery = makeElement("div", "postcard-extras");
  const note = makeElement("p", "postcard-note", "如果有老师想吃的话可以偷偷跟我说，我再偷偷拿出来，怪不好意思的。");
  disclosure.append(makeElement("summary", null, "实际上……"), gallery, note);
  disclosure.addEventListener("toggle", () => {
    if (!disclosure.open || gallery.hasChildNodes()) return;
    extraPostcards.forEach((image, index) => {
      gallery.append(makeImage(image, `另外三张 Cosplay 明信片的第 ${index + 1} 张`));
    });
  });
  return disclosure;
}

function addPreview(actions, item) {
  const previewButton = makeElement("button", "item-action", "试阅");
  previewButton.type = "button";
  previewButton.setAttribute("aria-controls", "manga-preview");
  previewButton.setAttribute("aria-expanded", "false");

  const preview = makeElement("section", "manga-preview");
  preview.id = "manga-preview";
  preview.hidden = true;
  previewButton.addEventListener("click", () => {
    if (preview.hidden && !preview.hasChildNodes()) {
      item.preview.forEach((src, index) => {
        const page = makeImage(src, `${item.title}试阅第 ${index + 1} 页`);
        page.loading = "lazy";
        preview.append(page);
      });
    }
    preview.hidden = !preview.hidden;
    previewButton.setAttribute("aria-expanded", String(!preview.hidden));
    previewButton.textContent = preview.hidden ? "试阅" : "收起试阅";
    if (!preview.hidden) preview.scrollIntoView({ block: "nearest" });
  });

  actions.append(previewButton);
  detailBody.append(preview);
}

const $ = s => document.querySelector(s);
const authors = ["本摊","不愿透露姓名的狗丸透真粉丝","天悠酱崛起","幽霊霊霊","妹妹头いいね！","郁川拾","兰澜"];
const catalog = [];
function register(id, author, kind, type, item=items[id]){
  catalog.push({...item,id,author:authors[author],kind,type});
}
register("stickers",0,"贴纸","售卖");
register("glassBird",0,"本子","无料");
register("zero",1,"本子","无料");
register("hearts",2,"本子","待定");
register("zool",3,"本子","寄售");
register("detective",4,"本子","寄售");
register("live",0,"海报","无料");
postcardShelves.flatMap(s=>s.cards).forEach((card,i)=>{
  register("card"+i, [5,5,0,0,6,6,0][i],"明信片","无料",{
    ...card,tag:"无料 · 领取待定",cover:card.image,
    paragraphs:["约 10 × 15 cm · "+(i<4?"竖版":"横版")+"。领取方式待定。"]
  });
});
const byId = id => catalog.find(it=>it.id===id);
function options(el, values){
  el.replaceChildren(...values.map(v=>new Option(v,v)));
}
function selectButtons(selector,labels,selected,change){
  const box=$(selector);
  box.replaceChildren(...labels.map(label=>{
    const b=makeElement("button","",label);
    b.type="button";
    b.setAttribute("aria-pressed",label==="全部"?!selected.length:selected.includes(label));
    b.onclick=()=>{
      const next=label==="全部"?[]:selected.includes(label)?selected.filter(x=>x!==label):[...selected,label];
      change(next);

    };
    return b;
  }));
}
function remember(state){
  history.replaceState({...history.state,...state},"");
}
function filter(){
  const {types=[],kinds=[]}=history.state?.selections||{};
  const set=values=>{remember({selections:{types,kinds,...values}});filter()};
  selectButtons("#types",["全部","无料","售卖","寄售"],types,v=>set({types:v}));
  selectButtons("#kinds",["全部","本子","明信片","贴纸","海报"],kinds,v=>set({kinds:v}));
  const found=catalog.filter(it=>(!types.length||types.includes(it.type))&&(!kinds.length||kinds.includes(it.kind)));
  $("#reset").disabled=!types.length&&!kinds.length;
  $("#reset").onclick=()=>set({types:[],kinds:[]});

  $("#count").textContent=found.length ? "共 "+found.length+" 件" : "没有符合条件的展品，试试重置筛选。";
  $("#grid").replaceChildren(...found.map(it=>{
    const a=makeElement("a","product");
    a.href="#item/"+it.id;
    a.dataset.type=it.type;
    const img=it.cover?makeImage(it.cover,""):makeElement("span","placeholder",it.title);
    const plate=makeElement("span","plate");
    plate.append(img);
    a.append(plate,makeElement("strong","",it.deskLabel||it.title),
      makeElement("small","",it.credit||it.author),makeElement("b","",it.tag));
    return a;
  }));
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
function info(title,body){
  const d=makeElement("details");
  d.append(makeElement("summary","",title),makeElement("p","",body));
  return d;
}
function showItem(it){
  detailTitle.textContent=it.title;
  detailBody.replaceChildren(makeElement("b","",it.tag+"　"+(it.credit||it.author)));
  if(it.cover) detailBody.append(makeImage(it.cover,it.title,"cover"));
  for(const p of it.paragraphs) if(p!==it.author+"。")detailBody.append(makeElement("p","",p));
  if(it.secret) detailBody.append(makePostcardDisclosure());
  if(it.conditions){
    const box=makeElement("div","paper");
    box.append(makeElement("h3","","领取条件 · 满足任一即可"));
    it.conditions.forEach((t,i)=>{
      const row=makeElement("p","",t+"　");
      if(i===0)row.append(action("去玩游戏 →","#games"));
      if(i===1)row.append(action("看售卖与寄售 →","#paid"));
      if(i===2)row.append(info("怎么自证？","可以打开自己发布的相关作品给摊主看。"));
      if(i===4)row.append(info("怎么交换？","带上自己的无料本来找摊主，具体作品可以当面聊。"));
      box.append(row);
    });
    detailBody.append(box);
  }
  for(const p of it.notes||[]) detailBody.append(makeElement("p","note",p));
  if(it.id==="zero")detailBody.append(action("查看念台词小游戏 →","#event"));
  const actions=makeElement("div","row");
  detailBody.append(actions);
  if(it.link) actions.append(action(it.link.label,it.id==="live"?gameUrl(liveUrl,"item/live"):it.link.url,true));
  if(it.preview)addPreview(actions,it);
}
function links(selector,entries,source){
  $(selector).replaceChildren(...entries.map(it=>{
    const a=action("",source?gameUrl(it.url,source):it.url,true);
    a.className="game";
    const art=it.url===liveUrl?makeImage("assets/live-art.webp",""):makeElement("i","",it.icon);
    if(art.tagName==="I"){
      const symbols=["<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"M3 18Q12 3 26 15l7-5v16l-7-5Q12 33 3 18ZM13 11q4 7 0 14\"/><circle cx=\"9\" cy=\"17\" r=\"1\"/></svg>","<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"M3 22h30l-5 7H9zM17 21V4L6 17h11m4-9 9 9h-9zM5 33h26\"/></svg>","<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"m18 3 4 10 11 1-8 8 2 11-9-6-10 6 3-11-8-8 11-1Z\"/></svg>","<svg viewBox=\"0 0 36 36\" width=\"28\" height=\"28\" fill=\"none\" stroke=\"currentColor\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-width=\"2.5\" aria-hidden=\"true\"><path d=\"M4 16 18 4l14 12M8 14v17h7V21h6v10h7V14\"/></svg>"];
      art.innerHTML=symbols[[...gameItems,...onlineItems].indexOf(it)]||"";
    }
    const copy=makeElement("span");
    copy.append(makeElement("strong","",it.title+" ↗"),makeElement("small","",it.description));
    a.append(art,copy);
    return a;
  }));
}
function renderGames(archive){
  const source=history.state?.from?.endsWith("/glassBird")?"item/glassBird":"games";
  $("#game-types").replaceChildren(...["本次参展游戏","历史发布"].map((label,i)=>{
    const button=makeElement("button","",label);
    button.setAttribute("aria-pressed",Boolean(i)===archive);
    button.onclick=()=>{remember({archive:Boolean(i)});renderGames(Boolean(i))};
    return button;
  }));
  links("#games-list",archive?onlineItems:[...gameItems,liveGame],archive?null:source);
}
const roles=["月云了","宇都木士郎","狗丸透真","亥清悠","枣巳波","御堂虎於","和泉一织","二阶堂大和","和泉三月","四叶环","逢坂壮五","六弥凪","七濑陆","八乙女乐","九条天","十龙之介","百","千","小鸟游纺","大神万理","姊鹭薰","冈崎凛人"];
const players=$("#players"),cast=$("#cast");
options(players,roles.map((_,i)=>(i+1)+" 人"));
function clearCast(){
  cast.replaceChildren();
  $("#script-panel").hidden=true;
  $("#lines").value="";
  $("#script-result").replaceChildren();
}
function pickLine(random){
  const lines=$("#lines").value.split("\n").map(t=>t.trim()).filter(Boolean);
  const result=$("#script-result");
  result.replaceChildren();
  if(!lines.length){result.textContent="请先填入候选台词。";return}
  const show=t=>result.replaceChildren(makeElement("p","paper",t));
  if(random)show(lines[Math.floor(Math.random()*lines.length)]);
  else for(const t of lines){
    const button=makeElement("button","",t);
    button.onclick=()=>show(t);
    result.append(button);
  }
}
$("#pick").onclick=()=>pickLine(true);
$("#manual").onclick=()=>pickLine(false);
$("#lines").oninput=()=>$("#script-result").replaceChildren();
function prepare(){
  clearCast();
  $("#roles").replaceChildren(...roles.slice(0,players.selectedIndex+1).map((_,i)=>{
    const l=makeElement("label","","第 "+(i+1)+" 位");
    const s=makeElement("select");
    options(s,["随机角色",...roles,"其他角色（自己定）"]);
    s.onchange=clearCast;
    l.append(s);
    return l;
  }));
}
players.onchange=prepare;
$("#again").onclick=()=>{players.selectedIndex=0;prepare();players.focus()};
prepare();
function assign(random){
  const fixed=[...document.querySelectorAll("#roles select")].map(s=>s.selectedIndex?s.value:"");
  if(!random&&fixed.includes("")){$("#script-panel").hidden=true;cast.textContent="请为每个人选好角色，或者点「抽取角色」补齐。";return}
  const pool=roles.filter(r=>!fixed.includes(r));
  const card=makeElement("div","paper");
  card.append(makeElement("h3","","今天，由你来配音！"));
  fixed.forEach((r,i)=>card.append(makeElement("p","","第 "+(i+1)+" 位　"+(r||pool.splice(Math.floor(Math.random()*pool.length),1)[0]))));
  card.append(makeElement("p","","选一句这个角色的台词，和摊主面对面念出来吧！台词可以自选，也可以在下方填写后抽取。"));
  cast.replaceChildren(card);
  $("#script-panel").hidden=false;
  $("#script-result").replaceChildren();
  cast.scrollIntoView({block:"nearest"});
}
$("#random").onclick=()=>assign(true);
$("#choose").onclick=()=>assign(false);

history.scrollRestoration="manual";
let current="",poll;

const stampWays=[
  ["任意消费","挑选本摊制品或寄售本，在摊位完成任意一笔消费。","查看售卖与寄售","#paid"],
  ["摊位线上游戏通关","选择摊位线上游戏，通关后保留通关画面给摊主看。","去线上游玩","#games"],
  ["台词复读","等摊主招呼后，选择人数和角色，在摊位念出台词。","去念台词小游戏","#event"],
  ["写下月云了相关留言","写下和月云了有关的留言，公开或不公开都可以。发送后可只出示回执。","给月云了留言","#cp33/write"]
];
function stampGuide(choice){
  const box=$("#stamp-guide");
  const way=stampWays[choice];
  box.replaceChildren(makeElement("h3","","集章条件 · 四选一"));
  const buttons=makeElement("div","ways");
  stampWays.forEach(([label],i)=>{
    const b=makeElement("button","",label);
    b.setAttribute("aria-pressed",i===choice);
    b.onclick=()=>{
      history.replaceState({...history.state,choice:i},"");
      stampGuide(i);
      $("#next-step").scrollIntoView({block:"nearest"});
    };
    buttons.append(b);
  });
  box.append(buttons);
  if(!way)return;
  const step=makeElement("div","paper");
  step.id="next-step";
  step.append(makeElement("p","",way[1]),action(way[2]+" →",way[3]));
  box.append(step);
}
function render(){
  const raw=location.hash.slice(1);
  let page=({extras:"games",guide:"catalog",desk:"catalog",booth:"catalog",guestbook:"cp33/guestbook","guide/postcards":"catalog",paid:"catalog"})[raw]||raw;
  const item=/^(guide|item)\//.test(page)&&byId(page.split("/")[1]);
  if(page==="receipt"&&$("#receipt-link").hidden)page="cp33/guestbook";
  if(item)page="item";
  else if(!["catalog","games","event","draw","cp33/write","about","stamp","receipt","cp33/guestbook"].includes(page))page="entrance";
  current=page;
  clearInterval(poll);
  $("main").hidden=page==="entrance";
  document.querySelectorAll("[data-screen]").forEach(el=>el.hidden=el.dataset.screen!==page);
  if(page==="stamp")stampGuide(history.state?.choice);
  if(item)showItem(item);
  $("main nav a[href=\"#catalog\"]").hidden=page!=="item";
  if(page==="catalog"){
    if(!history.state?.selections){
      remember({selections:{types:raw==="paid"?["售卖","寄售"]:[],kinds:raw==="guide/postcards"?["明信片"]:[]}});
    }
    filter();
  }
  if(page==="draw"&&history.state?.from==="#event")$("#again").click();
  if(page==="games")renderGames(history.state?.archive??(raw==="extras"));
  if(page==="cp33/guestbook"){
    selectedTargets=history.state?.targets||[];
    showMessages();
    loadMessages();
    poll=setInterval(()=>{if(!document.hidden&&!reading)loadMessages()},10000);
  }
  if(page==="entrance")loadMessages();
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
      const target=current==="stamp"?"月云了":current==="cp33/guestbook"&&selectedTargets.length===1?selectedTargets[0]:null;
      noteForm.querySelectorAll("input[type=radio]").forEach(r=>r.checked=r.name==="recipient"&&r.value===target);
      $("#success").textContent="";
      updateRecipient();
    }else postResult.textContent="已保留草稿，请确认收件人和留言内容。";
  }
  history.replaceState({...history.state,y:scrollY},"");
  history.pushState({from:location.hash||"#entrance"},"",a.hash);
  render();
});
window.addEventListener("popstate",render);
window.addEventListener("pageshow",e=>{if(e.persisted)render()});
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&["entrance","cp33/guestbook"].includes(current))loadMessages();
});

const boardUrl = "https://tsukumo-table-cp33.netlify.app/cp33/messages";
const noteForm = document.querySelector("#note-form");
const note = document.querySelector("#note");
const postResult = document.querySelector("#post-result");
const loadResult = document.querySelector("#load-result");
const messages = document.querySelector("#messages");
const nickname=$("#nickname");
const recipient=()=>noteForm.elements.recipient.value;
function updateRecipient(){
  note.placeholder=recipient()?"想对"+recipient()+"说……":"写下想说的话……";
}
noteForm.addEventListener("change",e=>{
  if(e.target.name!=="recipient")return;
  updateRecipient();
});
updateRecipient();
const visibility=()=>noteForm.elements.visibility.value;
const targets=Array.from(noteForm.elements.recipient,r=>r.value);
let selectedTargets=[];
let entriesCache=null;
let pending;
let requestNumber=0;
let reading=false;
let successTimer;
function showMessages(preserve=false){
  const previous=[...messages.children].find(el=>el.getBoundingClientRect().bottom>60);
  const oldTop=previous?.getBoundingClientRect().top;
  selectButtons("#recipients-filter",["全部",...targets],selectedTargets,next=>{
    selectedTargets=next;
    remember({targets:next});
    showMessages();
  });
  if(!entriesCache)return;
  const visible=entriesCache.filter(e=>!selectedTargets.length||selectedTargets.includes(e.to));
  loadResult.textContent=visible.length+" 条公开留言";
  messages.replaceChildren();
  if(!visible.length)messages.append(makeElement("p","note",selectedTargets.length?"还没有写给所选收件人的公开留言。":"还没有公开留言。"));
  for(const entry of visible){
    const article=makeElement("article","message");
    article.dataset.id=entry.id;
    const time=new Date(entry.time).toLocaleString("zh-CN",{dateStyle:"medium",timeStyle:"short"});
    article.append(makeElement("strong",null,(entry.name||"匿名")+(entry.to?" 对 "+entry.to+" 说":"")),
      makeElement("p",null,entry.text),makeElement("time",null,time));
    messages.append(article);
  }
  if(preserve&&previous&&scrollY>150){
    const next=[...messages.children].find(el=>el.dataset.id===previous.dataset.id);
    if(next)scrollBy(0,next.getBoundingClientRect().top-oldTop);
  }
}
async function loadMessages(){
  const number=++requestNumber;
  reading=true;
  try{
    const response=await fetch(boardUrl,{signal:AbortSignal.timeout(12000)});
    if(!response.ok)throw Error();
    const entries=await response.json();
    if(number!==requestNumber)return;
    $("#total").textContent=entries.length||"";
    const changed=JSON.stringify(entriesCache)!==JSON.stringify(entries);
    entriesCache=entries;
    if(current==="cp33/guestbook"&&(changed||loadResult.dataset.error))showMessages(true);
    delete loadResult.dataset.error;
  }catch{
    if(number===requestNumber){
      loadResult.dataset.error="1";
      loadResult.textContent="网络不稳定，稍后自动重试。";
    }
  }finally{if(number===requestNumber)reading=false}
}
function sent(){
  postResult.textContent="";
  noteForm.querySelectorAll('[name="visibility"]').forEach(radio=>radio.checked=false);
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
noteForm.addEventListener("submit", async event => {
  event.preventDefault();
  const text = note.value.trim();
  if(note.readOnly)return;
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
  if(!text||text.length>300)return warn(note,"请填写留言，最多 300 个字。");
  if(!["private","public"].includes(mode))return warn(noteForm.elements.visibility[0],"请选择公开留言或不公开留言。");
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
      body: JSON.stringify(pending), signal: AbortSignal.timeout(15000)
    });
    if (!response.ok || (await response.json()).id !== pending.id) throw new Error();
    $("#receipt-link").hidden=to!=="月云了";
    if(to==="月云了"){
      $("#sent-time").textContent=new Date().toLocaleString("zh-CN");
      $("#receipt-link").hidden=false;
    }
    pending = null;
    nickname.value = note.value = "";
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
