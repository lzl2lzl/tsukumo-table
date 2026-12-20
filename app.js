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
    title: "无料明信片",
    shelves: postcardShelves
  },
  "collection-box": {
    title: "收无料盒",
    paragraphs: ["想留给我们的无料，可以放在这里。"]
  },
  stickers: {
    title: "士了贴纸",
    cover: "assets/shiryo-stickers.webp",
    paragraphs: ["6 × 9 厘米。本摊唯一售卖制品。"]
  },
  glassBird: {
    title: "《玻璃鸟》",
    cover: "assets/glass-bird.webp",
    paragraphs: [
      "CP33 首发。月云了意识流个人向无料文本，6k 字。宇都木士郎有出场，剧情作用，无 CP 属性。",
      "A6，珠光封面，黑白内页 24P。",
      "领取条件满足任一即可。参与任意摊位小游戏、任意摊位消费、自证有ŹOOĻ相关产出、展示月云了/宇都木士郎官方周边购买记录或实物，或者无料本互换，任意我搞过的坑都吃。",
      "3r 仅适用于代无法到场、且既不满足相关产出条件也不满足官方周边条件的朋友领取第二本。"
    ],
    link: { label: "全文试阅", url: "http://xhslink.com/o/231inFi2ijg" }
  },
  zero: {
    title: "《谎言会在零点破碎》",
    placeholder: "多喝热水",
    paragraphs: [
      "一位不愿透露姓名的狗丸透真粉丝。",
      "士了，A5，2.5W。无料本纯手搓形态。",
      "无料本互换、自证有为zool产过粮、CP33在现场大喊羞耻台词（有机会）。"
    ]
  },
  hearts: {
    title: "《心意相通，从此刻开始》",
    placeholder: "多喝热水",
    paragraphs: ["天悠酱崛起。", "天悠，A5。"]
  },
  zool: {
    title: "《睡到哪里就组哪里噜！》",
    cover: "assets/zool-cover.webp",
    tag: "寄售",
    paragraphs: ["幽霊霊霊。", "zool一般向搞笑黑白漫画，A5 28P（特摄梗+声优梗较多），15/本。"],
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
    tag: "寄售",
    paragraphs: ["妹妹头いいね！", "千百本，A5 一般向小说，52P，15/本。"],
    link: { label: "微博试阅", url: "https://weibo.com/1314287991/5332756361642447" }
  }
};

const deskBack = ["live", "postcards", "collection-box"];
const deskFront = ["stickers", "glassBird", "zero", "hearts", "zool", "detective"];

const onlineItems = [
  { icon: "♪", title: "TSUKUMO99 LIVE", description: "线上巡演，可以模拟买票和买周边。", url: liveUrl },
  { icon: "✦", title: "SHIRYO99", description: "同人小游戏合集。", url: "https://lzl2lzl.github.io/SHIRYO99-public/#/game/idol-fishing" },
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
  if (item.cover) detailBody.append(makeImage(item.cover, `${item.title}封面`, "item-cover"));
  if (item.placeholder) detailBody.append(makeElement("div", "cover-placeholder", item.placeholder));
  if (item.tag) detailBody.append(makeElement("p", null, item.tag));
  item.paragraphs?.forEach(text => detailBody.append(makeElement("p", null, text)));
  if (item.shelves) detailBody.append(makePostcardRack(item.shelves));

  if (item.link || item.preview) {
    const actions = makeElement("div", "item-actions");
    detailBody.append(actions);
    if (item.link) {
      const link = makeElement("a", "item-action", item.link.label);
      link.href = item.link.url;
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
      box.addEventListener("click", () => showItem(item));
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
    const label = `${item.deskLabel || item.title}${item.tag ? ` · ${item.tag}` : ""}`;
    spot.append(visual, makeElement("span", "spot-label", label));
    spot.addEventListener("click", () => showItem(item));
    row.append(spot);
  });
}

document.querySelector("#close-detail").addEventListener("click", () => dialog.close());
document.querySelector("#close-postcard").addEventListener("click", () => postcardDialog.close());
renderDesk("#desk-back", deskBack);
renderDesk("#desk-front", deskFront);

const onlineList = document.querySelector("#online-items");
onlineItems.forEach(item => {
  const link = makeElement("a", "online-link");
  link.href = item.url;
  const icon = makeElement("span", "online-icon", item.icon);
  icon.setAttribute("aria-hidden", "true");
  link.append(icon, makeElement("strong", null, item.title), makeElement("span", "online-description", item.description));
  onlineList.append(link);
});

const screens = Array.from(document.querySelectorAll("[data-screen]"));
const routes = ["entrance", "booth", "desk", "guide", "extras", "guestbook"];
const reveal = document.querySelector("#booth-reveal");
const landscape = window.matchMedia("(orientation: landscape)");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const rotatePrompt = document.querySelector("#rotate-prompt");
const deskHeading = document.querySelector("#desk-heading");
const deskDisplay = document.querySelector("#desk-display");
const tabletopWrap = document.querySelector("#tabletop-wrap");
const guideControls = document.querySelector("#guide-controls");
const guideStatus = document.querySelector("#guide-step");
const guidePrevious = document.querySelector("#guide-previous");
const guideNext = document.querySelector("#guide-next");
const guideTargets = Array.from(tabletopWrap.querySelectorAll("[data-item]"));
let currentRoute;
let introTimer;
let guideIndex = 0;
let rotationAccepted = false;

function cancelReveal() {
  window.clearTimeout(introTimer);
  introTimer = undefined;
  reveal.hidden = true;
}

function selectGuideItem(index) {
  guideIndex = index;
  const target = guideTargets[index];
  guideTargets.forEach(spot => spot.removeAttribute("aria-current"));
  target.setAttribute("aria-current", "step");
  const item = items[target.dataset.item];
  const row = index < deskBack.length ? "后排" : "前排";
  guideStatus.textContent = `${row} · ${item.deskLabel || item.title} (${index + 1}/${guideTargets.length})`;
  guidePrevious.disabled = index === 0;
  guideNext.textContent = index === guideTargets.length - 1 ? "回到摊位" : "下一件";

  const spotBox = target.getBoundingClientRect();
  const wrapBox = tabletopWrap.getBoundingClientRect();
  tabletopWrap.scrollLeft += spotBox.left - wrapBox.left - (wrapBox.width - spotBox.width) / 2;
}

function syncOrientation() {
  if (currentRoute !== "guide") return;
  if (landscape.matches) rotationAccepted = true;
  const focusInPrompt = rotatePrompt.contains(document.activeElement);
  rotatePrompt.hidden = rotationAccepted;
  deskDisplay.hidden = !rotationAccepted;
  if (rotationAccepted) {
    selectGuideItem(guideIndex);
    if (focusInPrompt) deskHeading.focus({ preventScroll: true });
  }
}

function renderScreen() {
  const requested = window.location.hash.slice(1);
  const route = routes.includes(requested) ? requested : "entrance";
  if (route === currentRoute) return;
  cancelReveal();
  if (postcardDialog.open) postcardDialog.close();
  if (dialog.open) dialog.close();

  currentRoute = route;
  const guiding = route === "guide";
  const screenName = guiding ? "desk" : route;
  const screen = screens.find(element => element.dataset.screen === screenName);
  document.body.dataset.route = route;
  screens.forEach(element => { element.hidden = element !== screen; });
  deskHeading.textContent = guiding ? "摊位导览" : "桌上的制品";
  guideControls.hidden = !guiding;
  rotatePrompt.hidden = true;
  deskDisplay.hidden = false;
  guideTargets.forEach(spot => spot.removeAttribute("aria-current"));
  tabletopWrap.scrollLeft = 0;
  if (guiding) {
    guideIndex = 0;
    rotationAccepted = false;
    syncOrientation();
  }

  window.scrollTo(0, 0);
  screen.querySelector("h1, h2").focus({ preventScroll: true });
}

function navigateTo(route) {
  if (route === currentRoute) return;
  window.history.pushState({ cp33Previous: currentRoute }, "", `#${route}`);
  renderScreen();
}

document.addEventListener("click", event => {
  const control = event.target.closest("a[href^='#'], button[data-destination]");
  if (!control || event.defaultPrevented || event.button !== 0 || event.ctrlKey
      || event.metaKey || event.shiftKey || event.altKey) return;
  const route = control.dataset.destination || control.getAttribute("href").slice(1);
  if (!routes.includes(route)) return;
  event.preventDefault();

  if (control.hasAttribute("data-back") && window.history.state?.cp33Previous) {
    window.history.back();
  } else if (control.hasAttribute("data-play-intro") && !reducedMotion.matches) {
    if (introTimer !== undefined) return;
    reveal.hidden = false;
    introTimer = window.setTimeout(() => navigateTo(route), 1170);
  } else {
    navigateTo(route);
  }
});

document.querySelector("#portrait-guide").addEventListener("click", () => {
  rotationAccepted = true;
  syncOrientation();
});
guidePrevious.addEventListener("click", () => selectGuideItem(guideIndex - 1));
guideNext.addEventListener("click", () => {
  if (guideIndex === guideTargets.length - 1) navigateTo("booth");
  else selectGuideItem(guideIndex + 1);
});
document.querySelector("#guide-detail").addEventListener("click", () => guideTargets[guideIndex].click());
guideTargets.forEach((spot, index) => {
  spot.addEventListener("click", () => {
    if (currentRoute === "guide") selectGuideItem(index);
  });
});

landscape.addEventListener("change", syncOrientation);
window.addEventListener("hashchange", renderScreen);
window.addEventListener("popstate", renderScreen);
renderScreen();
