"use strict";
const $ = selector => document.querySelector(selector);
const $$ = selector => Array.from(document.querySelectorAll(selector));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const film = $("#film");
const viewer = $("#viewer");
const gallery = $("#gallery");
const sketch = $(".sketch");
const stackedTopics = matchMedia("(max-width: 900px)");
const paper = id => lab.papers.find(item => item.id === id);
const link = item => item.url || "https://doi.org/" + item.doi;
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const escapeHtml = str => String(str).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const bilingual = $$("[data-zh]").map(node => [node,node.textContent,node.dataset.zh]);
const description = $('meta[name="description"]');
const descriptions = [description.content,description.dataset.contentZh];
let zh = new URLSearchParams(location.search).get("lang") === "zh";
let selected = "all", fullList = false, photo = 0;
let slide = 0;
const t = (en,cn) => zh ? cn : en;
const translate = pair => t(...pair);
const movieButton = id => `<button class="text-link" data-view="${id}">${icon("play")}${t("Watch video","观看视频")}</button>`;

function highlights() {
  $("#features").innerHTML = lab.featured.map((id,i) => {
    const p = paper(id);
    return `<article class="card" style="--delay:${i * .09}s">
      <button type="button" class="thumb" data-view="${id}" aria-label="${p.movie ? t("Play video","播放视频") : t("Enlarge figure","放大图片")} · ${translate(p.heading)}">
        <img class="${id}" loading="lazy" src="assets/${p.image}" alt="${translate(p.alt)}">
        <span class="circle">${icon(p.movie ? "play" : "large")}</span>
      </button>
      <div class="meta"><span>${p.short || p.journal}</span><time>${p.year}</time></div>
      <h3>${translate(p.heading)}</h3><p>${translate(p.summary)}</p>
      <a href="${link(p)}" class="text-link" target="_blank" rel="noopener">${t("Read paper","阅读论文")}</a>
    </article>`;
  }).join("");
}

function placeSketch() {
  const body = stackedTopics.matches && $("#themes details[open] .topic-desc");
  if (body) body.prepend(sketch);
  else $(".topic-heading").append(sketch);
}
stackedTopics.addEventListener("change",placeSketch);
$("#themes").addEventListener("toggle",placeSketch,true);

function topics() {
  const open = $("details[open]")?.id || (!$("#themes").children.length && "optics");
  $("#themes").innerHTML = lab.topics.map(item => {
    const count = lab.papers.filter(p => p.topic === item.id).length;
    return `<details name="topic" id="${item.id}" ${open === item.id ? "open" : ""}>
      <summary><span class="theme-title">${translate(item.name)}</span><span class="question">${translate(item.intro)}</span></summary>
      <div class="topic-desc"><p>${translate(item.text)}</p>
       <div class="actions"><a href="#publications" class="text-link" data-topic="${item.id}">${icon("papers")}${t("View publications","查看论文")} (${count})</a>
       ${item.movie ? movieButton(item.movie) : ""}</div></div>
    </details>`;
  }).join("");
  placeSketch();
  $("#filters").innerHTML = [{id:"all",name:["All","全部"]}, ...lab.topics].map(item =>
    `<button data-filter="${item.id}">${translate(item.filter || item.name)}</button>`).join("");
}

function publications() {
  $$("[data-filter]").forEach(el => el.setAttribute("aria-pressed",el.dataset.filter === selected));
  const results = lab.papers.filter(p => selected === "all" || p.topic === selected);
  const subset = fullList || selected !== "all" ? results : results.slice(0,5);
  $("#bibliography").innerHTML = subset.map(p =>
    `<article class="paper">
       <time>${p.year}</time>
       <div class="paper-content">
        <a class="paper-title" lang="en" href="${link(p)}" target="_blank" rel="noopener">${escapeHtml(p.title)}</a>
        <p class="authors">${escapeHtml(p.authors).replace("Xuemao Zhou","<b>Xuemao Zhou</b>")}</p>
        <p class="journal"><i>${escapeHtml(p.journal)}</i> · ${escapeHtml(p.citation)}</p>
       </div>
       <div class="paper-actions">
        ${p.movie ? movieButton(p.id) : ""}
        <a class="text-link" target="_blank" rel="noopener" href="${link(p)}">${p.doi ? "DOI" : t("Thesis","学位论文")}</a>
       </div>
     </article>`).join("");
  $("#more").hidden = selected !== "all" || results.length <= 5;
  $("#more").textContent = fullList ? t("Show fewer","收起") : t("Show all publications","显示全部论文") + " (" + results.length + ")";
  $("#more").setAttribute("aria-expanded", fullList);
}

function showPhoto() {
  const item = lab.groupPhotos[photo];
  $("#photos").innerHTML = `<img loading="lazy" src="assets/${item.file}" alt="${t("Colloidal Physics Lab group photo","胶体物理实验室合影")} · ${item.year}">`;
  $$("#years button").forEach((el,i) => el.setAttribute("aria-pressed",photo === i));
}

function people() {
  $("#contact").textContent = lab.contact;
  $("#contact").href = "mailto:" + lab.contact;
  const subject = t("Undergraduate thesis inquiry", "本科毕业论文选题咨询");
  $("#inquiry").href = "mailto:" + lab.contact + "?subject=" + encodeURIComponent(subject);
  $("#lecturers").innerHTML = lab.lecturers.map(name =>
    `<li><span>${escapeHtml(translate(name))}</span><span>${t("Lecturer","讲师")}</span></li>`
  ).join("");
  const lists = [
    [t("Current undergraduates","在读本科生"),lab.undergraduates],
    [t("Selected undergraduate theses","本科毕业论文选读"),lab.theses]
  ];
  $("#student-projects").innerHTML = lists.filter(([,items]) => items.length).map(([title,items]) =>
    `<section><h3>${title}</h3><ul>${items.map(item => {
      const byline = [item.name && translate(item.name), item.year].filter(Boolean).join(" · ");
      return `<li><span>${escapeHtml(byline)}</span>${escapeHtml(translate(item.topic))}</li>`;
    }).join("")}</ul></section>`
  ).join("");
  $("#years").innerHTML = lab.groupPhotos.map((p,i) => `<button data-photo="${i}">${p.year}</button>`).join("");
  showPhoto();
}

function funding() {
  function grantTitle(grant) {
    const title = translate(grant.project);
    const split = zh && grant.wrapBefore ? title.indexOf(grant.wrapBefore) : -1;
    if (split <= 0) return escapeHtml(title);
    return [title.slice(0,split),title.slice(split)].map(escapeHtml).join("<wbr>");
  }
  $("#grants").innerHTML = lab.funding.map(grant => `
    <article class="grant">
      <div class="grant-meta">
        <span class="status${grant.completed ? " completed" : ""}">${grant.completed ? t("Completed","已结题") : t("Ongoing","在研")}</span>
        <span class="grant-no">${escapeHtml(grant.number)}</span>
      </div>
      <div>
        <h3>${grantTitle(grant)}</h3>
        <p><span>${escapeHtml(translate(grant.agency))}</span><span>${escapeHtml(translate(grant.program))}</span></p>
      </div>
    </article>`).join("");
}

function showPhotograph(index) {
  const count = lab.photography.length;
  if (!count) return;
  slide = (index + count) % count;
  const item = lab.photography[slide];
  const image = $("#photograph img");
  image.src = "assets/" + item.file;
  image.alt = translate(item.alt || item.caption);
  $("#photo-count").textContent = String(slide+1).padStart(2,"0") + " / " + String(count).padStart(2,"0");
  $("#photograph span").textContent = translate(item.caption);
  $$("#previews button").forEach((button,i) => button.setAttribute("aria-pressed",i === slide));
}

function openGallery() {
  if (!lab.photography.length || gallery.open) return;
  const previews = $("#previews");
  previews.setAttribute("aria-label",t("Photographs","摄影作品"));
  previews.hidden = lab.photography.length < 2;
  $$("#photograph button").forEach(button => button.hidden = previews.hidden);
  // Only request the photographs when the visitor opens the gallery.
  previews.replaceChildren(...lab.photography.map((item,i) => {
    const button = document.createElement("button");
    const image = new Image();
    image.src = "assets/" + (item.thumb || item.file);
    image.alt = (i+1) + " · " + translate(item.caption) + " · " + translate(item.alt || item.caption);
    button.append(image);
    button.addEventListener("click", () => showPhotograph(i));
    return button;
  }));
  showPhotograph(slide);
  gallery.showModal();
  syncFilm();
}
$("#outside").addEventListener("click",openGallery);
gallery.addEventListener("close", () => {
  if (location.hash === "#gallery") {
    try { history.replaceState(null,"","#people"); } catch { /* Local file preview. */ }
    $("#outside").focus({preventScroll:true});
  }
});
gallery.addEventListener("keydown", e => {
  if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
    e.preventDefault();
    showPhotograph(slide + (e.key === "ArrowRight" ? 1 : -1));
    if (e.target.closest("#previews")) $("#previews").children[slide].focus();
  }
});
$$("[data-step]").forEach(button => button.addEventListener("click",() => showPhotograph(slide + Number(button.dataset.step))));
const photoFrame = $(".photo-frame");
let startSwipe;
photoFrame.addEventListener("pointerdown", e => {
  startSwipe = e.isPrimary && [e.clientX,e.clientY];
  if (e.isPrimary) photoFrame.setPointerCapture(e.pointerId);
});
photoFrame.addEventListener("pointercancel", () => {startSwipe = null;});
photoFrame.addEventListener("pointerup", e => {
  if (!startSwipe || !e.isPrimary) return;
  const dx = e.clientX-startSwipe[0], dy = e.clientY-startSwipe[1];
  startSwipe = null;
  if (Math.abs(dx) > Math.max(40,1.5*Math.abs(dy))) showPhotograph(slide + (dx < 0 ? 1 : -1));
});

function render() {
  document.documentElement.lang = zh ? "zh-CN" : "en";
  description.content = translate(descriptions);
  for (const [node,en,cn] of bilingual) node.textContent = t(en,cn);
  $("#language").textContent = t("中文","EN");
  $("#language").lang = t("zh-CN","en");
  $(".hamburger").setAttribute("aria-label",t("Menu","菜单"));
  $("#nav").setAttribute("aria-label",t("Main","主导航"));
  $("#outside").hidden = !lab.photography.length;
  $(".scroll").setAttribute("aria-label",t("Scroll to highlights","向下浏览成果亮点"));
  $$("dialog .circle").forEach(button => button.setAttribute("aria-label",t("Close","关闭")));
  highlights();
  topics();
  publications();
  people();
  funding();
  motionLabel();
}

function showMedia(id) {
  const item = paper(id);
  $("#viewer-title").textContent = translate(item.heading);
  $("#caption").textContent = translate(item.caption);
  $("#source").href = link(item);
  $("#media").innerHTML = item.movie
    ? `<video src="assets/${item.movie}" aria-label="${translate(item.heading)}" controls autoplay muted playsinline loop></video>`
    : `<img src="assets/${item.image}" alt="${translate(item.alt)}">`;
  viewer.showModal();
  syncFilm();
}
for (const dialog of [gallery,viewer]) {
  dialog.addEventListener("close",() => {
    if (dialog === viewer) $("#media").replaceChildren();
    syncFilm();
  });
  dialog.querySelector(".circle").addEventListener("click",() => dialog.close());
  dialog.addEventListener("click", e => {
    if (e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
  });
}

// A still of the completed pattern remains visible until playback actually starts.
let enabled = !reduced.matches, inView = true;
function motionLabel() {
  $("#home").classList.toggle("paused",!enabled);
  $("#motion").innerHTML = icon(enabled ? "pause" : "play");
  const label = enabled ? t("Pause animation","暂停动画") : t("Play animation","播放动画");
  $("#motion").title = label;
  $("#motion").setAttribute("aria-label",label);
}
function syncFilm() {
  if (enabled && inView && !document.hidden && !viewer.open && !gallery.open) {
    if (!film.paused) return;
    film.play().catch(error => {
      if (error.name === "AbortError") return;
      enabled = false;
      $(".exposure").classList.remove("playing");
      motionLabel();
    });
  } else {
    film.pause();
    if (!enabled) $(".exposure").classList.remove("playing");
  }
}
film.addEventListener("playing",() => $(".exposure").classList.toggle("playing",enabled));
// Dissolve from the last frame into the next cycle without reversing the experiment.
film.addEventListener("timeupdate", () => {
  const end = film.duration - film.currentTime;
  $(".exposure").classList.toggle("repeat", end < .55 && !reduced.matches);
});
film.addEventListener("error",() => { $(".exposure").classList.remove("playing"); $("#motion").hidden=true; });
$("#motion").addEventListener("click",() => {
  enabled = !enabled;
  if (enabled && film.readyState) film.currentTime = 0;
  motionLabel();
  syncFilm();
});
reduced.addEventListener("change",() => {
  enabled = !reduced.matches;
  motionLabel(); syncFilm();
});
document.addEventListener("visibilitychange",syncFilm);

// A softly defocused field surrounds the rectangular microscope field of view.
function atmosphere() {
  let seed = 629;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const dust = Array.from({length:460},() => {
    const x = 1450*Math.pow(random(),.63), y = random()*760;
    const r = .5+Math.pow(random(),5)*3.1;
    return `<circle cx="${x}" cy="${y}" r="${r}" fill="#91ebff" opacity="${.04 + random()*.32}"/>`;
  });
  const soft = Array.from({length:68}, () => {
    const x = 1450*Math.pow(random(),.56), y = random()*760;
    return `<circle cx="${x}" cy="${y}" r="${4+random()**3*25}" fill="url(#haze)" opacity="${.04+random()*.2}"/>`;
  });
  $(".field").innerHTML = `<svg viewBox="0 0 1450 760" preserveAspectRatio="xMidYMid slice"><defs><radialGradient id="haze"><stop stop-color="#6ae9ff"/><stop offset="1" stop-color="#53cfff" stop-opacity="0"/></radialGradient></defs>${soft.join("")}${dust.join("")}</svg>`;
}

function menu(open) {
  $("#topbar").classList.toggle("open",open);
  $(".hamburger").setAttribute("aria-expanded",open);
}
document.addEventListener("click",e => {
  const el = e.target.closest("button,a");
  const heading = e.target.closest("summary");
  if (heading) requestAnimationFrame(() => {
    if (heading.parentElement?.open && heading.getBoundingClientRect().top < $("#topbar").offsetHeight) {
      heading.scrollIntoView({block:"start"});
    }
  });
  if (el?.classList.contains("hamburger")) return menu(!$("#topbar").classList.contains("open"));
  menu(false);
  if (!el) return;
  const {filter,topic,view,photo:index} = el.dataset;
  if (view) return showMedia(view);
  if (index !== undefined) {photo=Number(index);showPhoto();}
  if (filter || topic || el.id === "all-papers" || el.matches('nav a[href="#publications"]')) {
    selected = filter || topic || "all";
    fullList = el.id === "all-papers";
    publications();
  }
  if (el.id === "more") {
    fullList = !fullList;
    publications();
    if (!fullList) $("#publications").scrollIntoView();
  }
  if (el.id === "language") {
    const target = isAtBottom() ? "funding" : $$("main>section[id],#thesis")
      .filter(section => section.getBoundingClientRect().top < innerHeight*.36).at(-1)?.id;
    zh = !zh;
    try {
      const url = new URL(location.href);
      url.searchParams.set("lang",zh ? "zh" : "en");
      history.replaceState(null,"",url);
    } catch { /* Local file previews can restrict the history API. */ }
    render();
    if (target) $("#" + target).scrollIntoView({behavior:"instant"});
    scrolled();
  }
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && $("#topbar").classList.contains("open")) {menu(false);$(".hamburger").focus();}
});

const links = $$("nav a");
const isAtBottom = () => innerHeight + scrollY >= document.documentElement.scrollHeight-4;
function scrolled() {
  $("#topbar").classList.toggle("scrolled",scrollY > 38);
  const current = isAtBottom() ? links.at(-1) : links.filter(a => $(a.hash).getBoundingClientRect().top < innerHeight*.32).at(-1);
  for (const a of links) {
    if (a === current) a.setAttribute("aria-current","location");
    else a.removeAttribute("aria-current");
  }
  if (!reduced.matches && inView) {
    $(".field").style.transform = "translateY(" + scrollY*.18 + "px)";
    $(".exposure").style.transform = "translateY(" + scrollY*.09 + "px)";
  }
}
sketch.innerHTML = researchSketches();
render();
atmosphere();
if ("IntersectionObserver" in window) {
  new IntersectionObserver(([entry]) => {inView=entry.isIntersecting;syncFilm();}).observe($("#home"));
  if (!reduced.matches) {
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("shown");
      reveal.unobserve(entry.target);
    }),{threshold:.04});
    $$(".card,.topics,.people").forEach(el => {
      el.classList.add("rise"); reveal.observe(el);
    });
  }
}
addEventListener("scroll",scrolled,{passive:true});
addEventListener("resize",scrolled);
function openLinkedSection() {
  const hash = location.hash;
  if (hash !== "#gallery" && gallery.open) gallery.close();
  if (hash === "#gallery" && lab.photography.length) {
    $("#people").scrollIntoView({behavior:"instant"});
    openGallery();
  } else if (lab.topics.some(item => hash === "#" + item.id)) {
    $(hash).open = true;
    placeSketch();
    $(hash).scrollIntoView({behavior:"instant"});
  }
}
addEventListener("hashchange",openLinkedSection);
openLinkedSection();
scrolled();
syncFilm();
