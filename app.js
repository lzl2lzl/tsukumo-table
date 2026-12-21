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
  postcards: {
    tag: "无料 · 待定",
    title: "无料明信片",
    paragraphs: ["领取方式待定。"],
    shelves: postcardShelves
  },
  "collection-box": {
    title: "收无料盒",
    paragraphs: ["想留给我们的无料，可以放在这里。"]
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
    placeholder: "多喝热水",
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
    placeholder: "多喝热水",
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

const deskBack = ["live", "postcards", "collection-box"];
const deskFront = ["stickers", "glassBird", "zero", "hearts", "zool", "detective"];

const gameItems = [
  { icon: "✦", title: "钓鱼了了", description: "拿起鱼竿，把偶像钓进鱼篮。", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/idol-fishing" },
  { icon: "≈", title: "我讨厌划船", description: "SHIRYO99 划船小游戏。", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/i-hate-rowing" }
];
const liveGame = { icon: "♪", title: "TSUKUMO99 LIVE", description: "模拟买票、买周边，下载写着自己名字的电子票。", url: liveUrl };
const onlineItems = [
  { icon: "□", title: "霸道了了在房间", description: "给用 iPad 画画的亲友做的轻量陪伴网页。", url: "https://ryocube.netlify.app/" },
  { icon: "◇", title: "霸道桌宠他姓月", description: "月云了桌宠，提供 Windows 和 macOS 下载。", url: "https://lzl2lzl.github.io/tsukumo99-download/" }
];

const dialog = document.querySelector("#item-dialog");
const detailTitle = document.querySelector("#item-title");
const detailBody = document.querySelector("#item-content");
const postcardDialog = document.querySelector("#postcard-dialog");
const postcardTitle = document.querySelector("#postcard-title");
const postcardBody = document.querySelector("#postcard-content");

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

function makePostcardPicture(card, alt) {
  const picture = makeElement("span", "postcard-picture");
  picture.append(makeImage(card.image, alt));
  if (card.credit) picture.append(makeElement("span", "postcard-credit", card.credit));
  return picture;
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

function showPostcard(card) {
  postcardTitle.textContent = card.secret ? "其实还有三张" : card.title;
  postcardDialog.dataset.secret = String(Boolean(card.secret));
  const content = card.secret
    ? makePostcardDisclosure()
    : makePostcardPicture(card, card.title);
  postcardBody.replaceChildren();
  postcardBody.append(content);
  postcardDialog.showModal();
  postcardDialog.scrollTop = 0;
}

function makePostcardRack(shelves) {
  const rack = makeElement("div", "postcard-rack");
  shelves.forEach((shelf, index) => {
    const row = makeElement("div", `postcard-row ${shelf.orientation}`);
    if (!shelf.cards.length) {
      row.className += " empty";
      row.setAttribute("aria-hidden", "true");
      rack.append(row);
      return;
    }
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", `第 ${index + 1} 层`);
    shelf.cards.forEach(card => {
      const button = makeElement("button", "postcard");
      button.type = "button";
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-label", card.credit ? `${card.title}，${card.credit}` : card.title);
      const picture = makePostcardPicture(card, "");
      picture.setAttribute("aria-hidden", "true");
      button.append(picture);
      button.addEventListener("click", () => showPostcard(card));
      row.append(button);
    });
    rack.append(row);
  });
  return rack;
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

function showItem(item) {
  detailTitle.textContent = item.title;
  detailBody.replaceChildren();
  if (item.tag) detailBody.append(makeElement("strong", "detail-tag", item.tag));
  if (item.conditions) {
    const group = makeElement("section", "conditions");
    group.append(makeElement("h3", null, "领取条件 · 满足任一即可"));
    item.conditions.forEach((text, index) => {
      const line = makeElement("p", null, text);
      if (index === 0) {
        const link = makeElement("a", null, "去玩游戏 →");
        link.href = "#games";
        line.append(link);
      }
      group.append(line);
    });
    detailBody.append(group);
  }
  item.notes?.forEach(text => detailBody.append(makeElement("p", "detail-note", text)));
  if (item.cover) detailBody.append(makeImage(item.cover, `${item.title}封面`, "item-cover"));
  if (item.placeholder) detailBody.append(makeElement("div", "cover-placeholder", item.placeholder));

  item.paragraphs?.forEach(text => detailBody.append(makeElement("p", null, text)));
  if (item.shelves) detailBody.append(makePostcardRack(item.shelves));

  if (item.link || item.preview) {
    const actions = makeElement("div", "item-actions");
    detailBody.append(actions);
    if (item.link) {
      const link = makeElement("a", "item-action", item.link.label);
      link.href = item.link.url;
      link.target = "_blank";
      link.rel = "noopener";
      actions.append(link);
    }
    if (item.preview) addPreview(actions, item);
  }

  dialog.showModal();
  dialog.scrollTop = 0;
}

function renderDesk(selector, ids) {
  const row = document.querySelector(selector);
  ids.forEach(id => {
    const item = items[id];
    if (id === "collection-box") {
      const box = makeElement("button", "collection-box", item.title);
      box.type = "button";
      box.dataset.item = id;
      box.addEventListener("click", () => navigateTo(`guide/${id}`));
      row.append(box);
      return;
    }

    const spot = makeElement("button", "spot");
    spot.type = "button";
    spot.dataset.item = id;
    const visual = makeElement("span", "spot-visual");
    visual.setAttribute("aria-hidden", "true");
    const image = item.thumbnail || item.cover;
    if (image) {
      const thumbnail = makeImage(image, "");
      thumbnail.loading = "lazy";
      visual.append(thumbnail);
    } else if (item.placeholder) {
      visual.append(makeElement("span", "cover-placeholder", item.placeholder));
    } else {
      visual.append(makeElement("span", "rack-placeholder"));
    }
    spot.append(visual, makeElement("span", "spot-label", item.deskLabel || item.title));
    if (item.tag) spot.append(makeElement("span", "spot-tag", item.tag));
    spot.addEventListener("click", () => navigateTo(`guide/${id}`));
    row.append(spot);
  });
}

function backOrHome(fallback = "entrance") {
  if (window.history.state?.cp33Previous) window.history.back();
  else navigateTo(fallback);
}

function closeDetail() {
  if (window.history.state?.cp33Previous === "guide") window.history.back();
  else navigateTo("guide");
}

document.querySelector("#close-detail").addEventListener("click", closeDetail);
dialog.addEventListener("cancel", event => {
  event.preventDefault();
  closeDetail();
});
document.querySelector("#close-postcard").addEventListener("click", () => postcardDialog.close());
renderDesk("#desk-back", deskBack);
renderDesk("#desk-front", deskFront);

function renderLinks(selector, entries) {
  const list = document.querySelector(selector);
  entries.forEach(item => {
    const link = makeElement("a", "online-link");
    link.href = item.url;
    link.target = "_blank";
    link.rel = "noopener";
    const icon = makeElement("span", "online-icon", item.icon);
    icon.setAttribute("aria-hidden", "true");
    link.append(icon, makeElement("strong", null, item.title), makeElement("span", "online-description", item.description));
    list.append(link);
  });
}

renderLinks("#online-items", onlineItems);
renderLinks("#games-list", gameItems);
renderLinks("#live-list", [liveGame]);
const screens = Array.from(document.querySelectorAll("[data-screen]"));
const routes = screens.map(screen => screen.dataset.screen);
const reveal = document.querySelector("#booth-reveal");
const landscape = window.matchMedia("(orientation: landscape)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const rotatePrompt = document.querySelector("#rotate-prompt");
const deskDisplay = document.querySelector("#desk-display");
const tabletopWrap = document.querySelector("#tabletop-wrap");

const guideStatus = document.querySelector("#guide-step");
const guidePrevious = document.querySelector("#guide-previous");
const guideNext = document.querySelector("#guide-next");
const guideTargets = Array.from(tabletopWrap.querySelectorAll("[data-item]"));
let currentRoute;
let introTimer;
let guideIndex = 0;
let selectedId;

function cancelReveal() {
  window.clearTimeout(introTimer);
  introTimer = undefined;
  reveal.hidden = true;
}

function selectGuideItem(index) {
  guideIndex = index;
  if (currentRoute === "guide") {
    history.replaceState({ ...history.state, guideIndex }, "");
  }
  const target = guideTargets[index];
  guideTargets.forEach(spot => spot.removeAttribute("aria-current"));
  target.setAttribute("aria-current", "step");
  const item = items[target.dataset.item];
  const row = index < deskBack.length ? "后排" : "前排";
  guideStatus.textContent = `${row} · ${item.deskLabel || item.title} (${index + 1}/${guideTargets.length})`;
  guidePrevious.disabled = index === 0;
  guideNext.textContent = index === guideTargets.length - 1 ? "回首页" : "下一件";

  const spotBox = target.getBoundingClientRect();
  const wrapBox = tabletopWrap.getBoundingClientRect();
  tabletopWrap.scrollLeft += spotBox.left - wrapBox.left - (wrapBox.width - spotBox.width) / 2;
}

function syncOrientation() {
  if (!currentRoute?.startsWith("guide")) return;
  rotatePrompt.hidden = landscape.matches;
  deskDisplay.hidden = !landscape.matches;
  if (!landscape.matches) {
    if (postcardDialog.open) postcardDialog.close();
    if (dialog.open) dialog.close();
    return;
  }
  selectGuideItem(guideIndex);
  if (selectedId && !dialog.open) showItem(items[selectedId]);
}

function renderScreen() {
  const requested = window.location.hash.slice(1);
  const alias = { booth: "guide", desk: "guide", guestbook: "cp33/guestbook" };
  const path = Object.hasOwn(alias, requested) ? alias[requested] : requested;
  const id = path.startsWith("guide/") ? path.slice(6) : "";
  selectedId = Object.hasOwn(items, id) ? id : null;
  const name = selectedId ? "guide" : routes.includes(path) ? path : "entrance";
  const route = selectedId ? path : name;
  if (route === currentRoute) return;
  cancelReveal();
  if (postcardDialog.open) postcardDialog.close();
  if (dialog.open) dialog.close();
  currentRoute = route;
  const screen = screens.find(element => element.dataset.screen === name);
  document.body.dataset.route = name;
  screens.forEach(element => { element.hidden = element !== screen; });
  if (name === "guide") {
    guideIndex = selectedId ? guideTargets.findIndex(spot => spot.dataset.item === selectedId) : history.state?.guideIndex ?? 0;
    syncOrientation();
  }
  if (name === "games") {
    const returning = window.history.state?.cp33Previous === "guide/glassBird";
    document.querySelector("#game-return").hidden = !returning;
    document.querySelector("#glass-link").hidden = returning;
  }
  if (name === "cp33/guestbook") loadMessages();
  window.scrollTo(0, 0);
  if (!dialog.open) screen.querySelector("h1, h2").focus({ preventScroll: true });
}

function navigateTo(route) {
  if (route === currentRoute) return;
  if (currentRoute === "guide" && route.startsWith("guide/")) {
    selectGuideItem(guideTargets.findIndex(spot => spot.dataset.item === route.slice(6)));
  }
  window.history.pushState({ cp33Previous: currentRoute }, "", `#${route}`);
  renderScreen();
}

document.addEventListener("click", event => {
  const control = event.target.closest("a[href^='#'], button[data-destination]");
  if (!control || event.defaultPrevented || event.button !== 0 || event.ctrlKey
      || event.metaKey || event.shiftKey || event.altKey) return;
  const route = control.dataset.destination || control.getAttribute("href").slice(1);
  if (!routes.includes(route) && !route.startsWith("guide/")) return;
  event.preventDefault();

  if (control.hasAttribute("data-back")) {
    backOrHome(route);
  } else if (control.hasAttribute("data-play-intro") && !reducedMotion.matches) {
    if (introTimer !== undefined) return;
    reveal.hidden = false;
    introTimer = window.setTimeout(() => navigateTo(route), 1170);
  } else {
    navigateTo(route);
  }
});

guidePrevious.addEventListener("click", () => selectGuideItem(guideIndex - 1));
guideNext.addEventListener("click", () => {
  if (guideIndex === guideTargets.length - 1) navigateTo("entrance");
  else selectGuideItem(guideIndex + 1);
});
document.querySelector("#guide-detail").addEventListener("click", () => guideTargets[guideIndex].click());
const boardUrl = "https://tsukumo-table-cp33.netlify.app/cp33/messages";
const noteForm = document.querySelector("#note-form");
const note = document.querySelector("#note");
const postResult = document.querySelector("#post-result");
const loadResult = document.querySelector("#load-result");
const messages = document.querySelector("#messages");
let pending;
let requestNumber = 0;

async function loadMessages() {
  const number = ++requestNumber;
  loadResult.textContent = "正在读留言……";
  try {
    const response = await fetch(boardUrl, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error();
    const entries = await response.json();
    if (number !== requestNumber) return;
    messages.replaceChildren();
    for (const entry of entries) {
      const article = makeElement("article", "message");
      const time = new Date(entry.time).toLocaleString("zh-CN", { dateStyle: "medium", timeStyle: "short" });
      article.append(makeElement("time", null, time), makeElement("p", null, entry.text));
      messages.append(article);
    }
    loadResult.textContent = entries.length ? "" : "还没有留言。";
  } catch {
    if (number === requestNumber) loadResult.textContent = "暂时读不到留言，请稍后刷新。";
  }
}

noteForm.addEventListener("submit", async event => {
  event.preventDefault();
  const text = note.value.trim();
  if (!text || note.readOnly) return;
  if (pending?.text !== text) pending = { id: crypto.randomUUID(), text };
  note.readOnly = true;
  const button = noteForm.querySelector("button[type=submit]");
  button.disabled = true;
  postResult.textContent = "正在发布……";
  try {
    const response = await fetch(boardUrl, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pending), signal: AbortSignal.timeout(15000)
    });
    if (!response.ok || (await response.json()).id !== pending.id) throw new Error();
    pending = null;
    note.value = "";
    postResult.textContent = "已发布到 CP33 留言板。";
    await loadMessages();
  } catch {
    postResult.textContent = "暂时无法确认是否发布成功。请刷新查看，或用原文重试。";
  } finally {
    note.readOnly = false;
    button.disabled = false;
  }
});
document.querySelector("#refresh").addEventListener("click", loadMessages);
landscape.addEventListener("change", syncOrientation);
window.addEventListener("hashchange", renderScreen);
window.addEventListener("popstate", renderScreen);
renderScreen();
