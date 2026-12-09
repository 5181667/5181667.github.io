const CASE_ICONS = {
  "store": '<path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/><path d="M2 7h20"/><path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7"/>',
  "shield": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/>',
  "utensils": '<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/>',
  "briefcase": '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
  "sparkles": '<path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>',
  "repeat": '<path d="m17 2 4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="m7 22-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  "map": '<polygon points="3 6 9 3 15 6 21 3 21 18 15 21 9 18 3 21"/><line x1="9" y1="3" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="21"/>',
  "ticket": '<path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z"/><path d="M13 5v2"/><path d="M13 17v2"/><path d="M13 11v2"/>',
  "bot": '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
  "palette": '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2Z"/>',
  "truck": '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
  "book": '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20"/>',
  "leaf": '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',
  "building": '<rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/>',
  "compass": '<circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/>',
  "server": '<rect width="20" height="8" x="2" y="2" rx="2" ry="2"/><rect width="20" height="8" x="2" y="14" rx="2" ry="2"/><line x1="6" x2="6.01" y1="6" y2="6"/><line x1="6" x2="6.01" y1="18" y2="18"/>',
  "zap": '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
  "radar": '<path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/><path d="M4 6h.01"/><path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/><path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/><path d="M12 18h.01"/><path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/><circle cx="12" cy="12" r="2"/><path d="m13.41 10.59 5.66-5.66"/>',
  "shield-alert": '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="M12 8v4"/><path d="M12 16h.01"/>',
  "video": '<path d="m22 8-6 4 6 4V8Z"/><rect width="14" height="12" x="2" y="6" rx="2" ry="2"/>',
  "globe": '<circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  "film": '<rect width="18" height="18" x="3" y="3" rx="2"/><path d="M7 3v18"/><path d="M3 7.5h4"/><path d="M3 12h18"/><path d="M3 16.5h4"/><path d="M17 3v18"/><path d="M17 7.5h4"/><path d="M17 16.5h4"/>',
  "bar-chart": '<path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/>',
  "scan-text": '<path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/><path d="M7 8h8"/><path d="M7 12h10"/><path d="M7 16h6"/>',
  "file-text": '<path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><line x1="10" y1="9" x2="8" y2="9"/>',
  "blocks": '<rect width="7" height="7" x="14" y="3" rx="1"/><path d="M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"/>',
  "cpu": '<rect width="16" height="16" x="4" y="4" rx="2"/><rect width="6" height="6" x="9" y="9" rx="1"/><path d="M15 2v2"/><path d="M15 20v2"/><path d="M2 15h2"/><path d="M2 9h2"/><path d="M20 15h2"/><path d="M20 9h2"/><path d="M9 2v2"/><path d="M9 20v2"/>',
  "shopping-cart": '<circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/>',
  "activity": '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  "focus": '<circle cx="12" cy="12" r="3"/><path d="M3 7V5a2 2 0 0 1 2-2h2"/><path d="M17 3h2a2 2 0 0 1 2 2v2"/><path d="M21 17v2a2 2 0 0 1-2 2h-2"/><path d="M7 21H5a2 2 0 0 1-2-2v-2"/>',
  "git-branch": '<line x1="6" y1="3" x2="6" y2="15"/><circle cx="18" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M18 9a9 9 0 0 1-9 9"/>',
  "wallet": '<path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/>',
  "clipboard-check": '<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="m9 14 2 2 4-4"/>'
};

function caseIconSvg(name) {
  const paths = CASE_ICONS[name] || CASE_ICONS.cpu;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function svgCheck() {
  return '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';
}

function svgArrowRight() {
  return '<svg class="more-ico" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
}

// professional placeholder cover markup
function phCover(c) {
  const stackTxt = (c.stack || c.tags).slice(0, 4).join(" · ");
  const iconMarkup = caseIconSvg(c.icon);
  return `<div class="ph-pro" style="--g1:${c.g1};--g2:${c.g2}">
      <div class="ph-net"></div>
      <div class="ph-bar"><i></i><i></i><i></i></div>
      <div class="ph-badge-ico">${iconMarkup}</div>
      <div class="ph-watermark">${iconMarkup}</div>
      <div class="ph-core">
        <div class="ph-title">${c.title}</div>
        <div class="ph-stack">${stackTxt}</div>
      </div>
      <div class="ph-hint"><span>YUCHI TECH</span><i></i><span>完整源码</span></div>
    </div>`;
}

const grid = document.getElementById("cases-grid");
CASES.forEach((c, i) => {
  const src = c.img || c.cover;
  const imgTag = src
    ? `<img src="${src}" alt="${c.title}" loading="lazy" onerror="this.style.display='none'">`
    : "";
  const cover = `<div class="case-cover">${phCover(c)}${imgTag}<span class="case-cat">${c.catName}</span></div>`;
  const miniFeats = c.features.slice(0, 4).map(f => `<li><span class="ck">${svgCheck()}</span>${f}</li>`).join("");
  const el = document.createElement("article");
  el.className = "case reveal";
  el.dataset.cat = c.cat;
  el.style.transitionDelay = (i % 3) * 0.07 + "s";
  el.innerHTML = `${cover}
    <div class="case-body">
      <h4>${c.title}</h4>
      <p>${c.desc}</p>
      <div class="case-feats">
        <div class="feat-head"><span>支持功能</span><b>${c.features.length} 项</b></div>
        <ul class="feat-list-mini">${miniFeats}</ul>
      </div>
      <div class="case-tags">${c.tags.map(t=>`<span>${t}</span>`).join("")}</div>
      <div class="case-price"><span class="p">${c.price}</span><span class="more">查看全部功能${svgArrowRight()}</span></div>
    </div>`;
  el.addEventListener("click", () => openModal(c));
  grid.appendChild(el);
});

// Populate filter counts dynamically
(function populateFilterCounts() {
  const counts = { all: CASES.length, web: 0, ai: 0, data: 0, mp: 0 };
  CASES.forEach(c => {
    if (Object.prototype.hasOwnProperty.call(counts, c.cat)) counts[c.cat]++;
  });
  document.querySelectorAll("#filters .filter").forEach(btn => {
    const cntEl = btn.querySelector(".f-cnt");
    const key = btn.dataset.f;
    if (cntEl && Object.prototype.hasOwnProperty.call(counts, key)) {
      cntEl.textContent = counts[key];
    }
  });
})();

// Filters + curated "show more" logic
const CASE_LIMIT = 9;
let curFilter = "all";
let expanded = false;
const moreWrap = document.getElementById("casesMore");
const moreBtn = document.getElementById("moreBtn");
const moreCount = document.getElementById("moreCount");
const moreText = moreBtn ? moreBtn.querySelector(".mb-text") : null;

let maxScroll = 1;
function updateMaxScroll() {
  maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
}

function applyCaseView() {
  const cards = [...document.querySelectorAll(".case")];
  let shown = 0, matched = 0;
  cards.forEach(card => {
    const match = curFilter === "all" || card.dataset.cat === curFilter;
    if (!match) { card.classList.add("hide"); return; }
    matched++;
    const within = expanded || shown < CASE_LIMIT;
    card.classList.toggle("hide", !within);
    if (within) shown++;
  });
  const remaining = matched - CASE_LIMIT;
  if (matched > CASE_LIMIT) {
    moreWrap.style.display = "";
    moreBtn.classList.toggle("is-open", expanded);
    moreText.textContent = expanded ? "收起案例" : "查看全部案例";
    moreCount.textContent = expanded ? "" : `+${remaining}`;
  } else {
    moreWrap.style.display = "none";
  }
  if (typeof updateMaxScroll === "function") updateMaxScroll();
}

function selectCaseFilter(filterKey) {
  const targetBtn = document.querySelector(`#filters .filter[data-f="${filterKey}"]`);
  if (!targetBtn) return;
  document.querySelectorAll("#filters .filter").forEach(x => x.classList.remove("active"));
  targetBtn.classList.add("active");
  curFilter = filterKey;
  expanded = false;
  applyCaseView();
}

document.getElementById("filters").addEventListener("click", e => {
  const b = e.target.closest(".filter"); if (!b) return;
  selectCaseFilter(b.dataset.f);
});

document.querySelectorAll(".prog-chips [data-filter]").forEach(chip => {
  chip.addEventListener("click", () => {
    const f = chip.dataset.filter;
    selectCaseFilter(f);
    const casesSec = document.getElementById("cases");
    if (casesSec) casesSec.scrollIntoView({ behavior: "smooth", block: "start" });
  });
});

if (moreBtn) {
  moreBtn.addEventListener("click", () => {
    expanded = !expanded;
    applyCaseView();
    if (!expanded) {
      document.getElementById("cases").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
}

applyCaseView();

// Modal
const modal = document.getElementById("modal");
function openModal(c) {
  document.getElementById("m-cat").textContent = c.catName;
  document.getElementById("m-title").textContent = c.title;
  document.getElementById("m-desc").textContent = c.desc;
  document.getElementById("m-feat-title").textContent = `功能清单 · ${c.features.length} 项`;
  document.getElementById("m-feats").innerHTML = c.features.map(f=>`<li><span class="ck">${svgCheck()}</span>${f}</li>`).join("");
  document.getElementById("m-stack").innerHTML = c.stack.map(s=>`<span>${s}</span>`).join("");
  document.getElementById("m-scenes").innerHTML = c.scenes.map(s=>`<span>${s}</span>`).join("");
  const src = c.img || c.cover;
  document.getElementById("modal-media").innerHTML =
    `<div class="modal-cover">${phCover(c)}${src ? `<img src="${src}" alt="${c.title}" onerror="this.style.display='none'">` : ""}</div>`;
  modal.classList.add("open");
  document.body.style.overflow = "hidden";
}
modal.addEventListener("click", e => {
  if (e.target.closest("[data-close]")) { modal.classList.remove("open"); document.body.style.overflow = ""; }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { modal.classList.remove("open"); document.body.style.overflow = ""; } });

// Contact QR highlight interaction
const contactBtn = document.getElementById("contactBtn");
const contactQr = document.getElementById("contact-qr");
if (contactBtn && contactQr) {
  contactBtn.addEventListener("click", e => {
    e.preventDefault();
    contactQr.scrollIntoView({ behavior: "smooth", block: "center" });
    contactQr.classList.remove("pulse");
    void contactQr.offsetWidth;
    contactQr.classList.add("pulse");
    setTimeout(() => contactQr.classList.remove("pulse"), 1400);
  });
}

// Reveal on scroll
const io = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (en.isIntersecting) {
      en.target.classList.add("in");
      const bar = en.target.querySelector && en.target.querySelector(".bar i");
      if (bar) bar.style.width = en.target.querySelector(".bar").dataset.w;
      io.unobserve(en.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

// Count up
const countIO = new IntersectionObserver((entries) => {
  entries.forEach(en => {
    if (!en.isIntersecting) return;
    const el = en.target, target = +el.dataset.count, suf = el.dataset.suffix || "";
    let cur = 0; const step = Math.max(1, Math.ceil(target / 40));
    const t = setInterval(() => { cur += step; if (cur >= target) { cur = target; clearInterval(t); } el.textContent = cur + suf; }, 28);
    countIO.unobserve(el);
  });
}, { threshold: 0.6 });
document.querySelectorAll("[data-count]").forEach(el => countIO.observe(el));

// Typed role
const words = ["一个微信小程序", "一套 Web 管理系统", "一块数据可视化大屏", "一个 AI 智能体", "一个深度学习系统", "一款能跑的产品"];
let wi = 0, ci = 0, deleting = false;
const typedEl = document.getElementById("typed");
(function type() {
  const w = words[wi];
  typedEl.textContent = w.slice(0, ci);
  if (!deleting && ci < w.length) { ci++; setTimeout(type, 110); }
  else if (!deleting && ci === w.length) { deleting = true; setTimeout(type, 1500); }
  else if (deleting && ci > 0) { ci--; setTimeout(type, 50); }
  else { deleting = false; wi = (wi + 1) % words.length; setTimeout(type, 300); }
})();

// Ambient cursor halo (pointer: fine only; on-demand rAF -> 0% idle CPU, GPU translate3d)
const ring = document.getElementById("cring");
const isFinePointer = window.matchMedia("(pointer: fine)").matches;
if (ring && isFinePointer) {
  let mx = -100, my = -100, rx = -100, ry = -100, ringRaf = 0;
  function ringLoop() {
    rx += (mx - rx) * 0.2;
    ry += (my - ry) * 0.2;
    ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0) translate(-50%, -50%)`;
    if (Math.abs(mx - rx) > 0.2 || Math.abs(my - ry) > 0.2) {
      ringRaf = requestAnimationFrame(ringLoop);
    } else {
      rx = mx;
      ry = my;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      ringRaf = 0;
    }
  }
  window.addEventListener("mousemove", e => {
    mx = e.clientX;
    my = e.clientY;
    if (!ring.classList.contains("visible")) {
      rx = mx;
      ry = my;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      ring.classList.add("visible");
    }
    if (!ringRaf) ringRaf = requestAnimationFrame(ringLoop);
  }, { passive: true });
  document.addEventListener("mouseleave", () => ring.classList.remove("visible"));
  document.addEventListener("pointerover", e => {
    if (e.target.closest("a, button, .case, [data-cursor], .filter, .back-top, .modal-close")) {
      ring.classList.add("grow");
    }
  }, { passive: true });
  document.addEventListener("pointerout", e => {
    const interactive = e.target.closest("a, button, .case, [data-cursor], .filter, .back-top, .modal-close");
    if (interactive && (!e.relatedTarget || !interactive.contains(e.relatedTarget))) {
      ring.classList.remove("grow");
    }
  }, { passive: true });
} else if (ring) {
  ring.remove();
}

// Active nav link scroll-spy
(function initScrollSpy() {
  const navAnchors = [...document.querySelectorAll('#navLinks a[href^="#"]')];
  const sectionMap = navAnchors
    .map(a => ({ a, sec: document.querySelector(a.getAttribute("href")) }))
    .filter(item => item.sec);

  if (!sectionMap.length) return;

  const spyIO = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const id = "#" + entry.target.id;
      navAnchors.forEach(a => a.classList.toggle("active", a.getAttribute("href") === id));
    });
  }, { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 });

  sectionMap.forEach(({ sec }) => spyIO.observe(sec));
})();

// Scroll progress + nav (GPU scaleX, passive + rAF-throttled, cached maxScroll)
const prog = document.getElementById("progress"), nav = document.getElementById("nav");
let lastY = 0, scrollTicking = false;
updateMaxScroll();
window.addEventListener("resize", updateMaxScroll, { passive: true });
window.addEventListener("load", updateMaxScroll, { passive: true });
window.addEventListener("scroll", () => {
  if (scrollTicking) return;
  scrollTicking = true;
  requestAnimationFrame(() => {
    const y = window.scrollY;
    const ratio = Math.min(1, Math.max(0, y / maxScroll));
    prog.style.transform = `scaleX(${ratio.toFixed(4)})`;
    nav.classList.toggle("scrolled", y > 20);
    if (y > lastY && y > 400) nav.classList.add("hide"); else nav.classList.remove("hide");
    lastY = y;
    scrollTicking = false;
  });
}, { passive: true });

// Fine-pointer interactions: 3D tilt (rAF-throttled) + GPU hero spotlight
if (isFinePointer) {
  const tilt = document.getElementById("tiltCard");
  const hv = tilt ? tilt.closest(".hero-visual") : null;
  if (tilt && hv) {
    let tiltRaf = 0, tx = 0, ty = 0;
    hv.addEventListener("mousemove", e => {
      const r = tilt.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 8;
      ty = -((e.clientY - r.top) / r.height - 0.5) * 8;
      if (!tiltRaf) {
        tiltRaf = requestAnimationFrame(() => {
          tilt.style.transform = `rotateY(${tx.toFixed(2)}deg) rotateX(${ty.toFixed(2)}deg) translateZ(8px)`;
          tiltRaf = 0;
        });
      }
    }, { passive: true });
    hv.addEventListener("mouseleave", () => {
      if (tiltRaf) { cancelAnimationFrame(tiltRaf); tiltRaf = 0; }
      tilt.style.transform = "";
    });
  }

  // Delegated rAF-throttled 3D tilt on case cards (1 listener instead of 52)
  let activeCard = null, cardRaf = 0, cpx = 0, cpy = 0;
  grid.addEventListener("mousemove", e => {
    const card = e.target.closest(".case");
    if (!card) return;
    if (activeCard && activeCard !== card) activeCard.style.transform = "";
    activeCard = card;
    const r = card.getBoundingClientRect();
    cpx = ((e.clientX - r.left) / r.width - 0.5) * 4.5;
    cpy = -((e.clientY - r.top) / r.height - 0.5) * 4.5;
    if (!cardRaf) {
      cardRaf = requestAnimationFrame(() => {
        if (activeCard) {
          activeCard.style.transform = `rotateY(${cpx.toFixed(2)}deg) rotateX(${cpy.toFixed(2)}deg) translateY(-6px)`;
        }
        cardRaf = 0;
      });
    }
  }, { passive: true });
  grid.addEventListener("pointerout", e => {
    if (!activeCard) return;
    if (!e.relatedTarget || !activeCard.contains(e.relatedTarget)) {
      if (cardRaf) { cancelAnimationFrame(cardRaf); cardRaf = 0; }
      activeCard.style.transform = "";
      activeCard = null;
    }
  }, { passive: true });

  // GPU hero spotlight (rAF-throttled, leaves .orb CSS compositor keyframes untouched)
  const heroSpot = document.getElementById("heroSpot");
  const heroSec = document.getElementById("top");
  if (heroSpot && heroSec) {
    let spotRaf = 0, sx = 0, sy = 0;
    heroSec.addEventListener("mousemove", e => {
      const r = heroSec.getBoundingClientRect();
      sx = e.clientX;
      sy = e.clientY - r.top;
      if (!spotRaf) {
        spotRaf = requestAnimationFrame(() => {
          heroSpot.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(-50%, -50%)`;
          spotRaf = 0;
        });
      }
    }, { passive: true });
  }
}

// Burger
const burger = document.getElementById("burger"), navLinks = document.getElementById("navLinks");
burger.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

// Intro / opening animation
(function () {
  const intro = document.getElementById("intro");
  if (!intro) return;
  const bar = document.getElementById("introBar");
  const pct = document.getElementById("introPct");
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = sessionStorage.getItem("yuchi_intro_seen");

  if (reduce || seen) {
    root.style.overflow = "";
    intro.remove();
    return;
  }

  sessionStorage.setItem("yuchi_intro_seen", "1");
  root.style.overflow = "hidden";

  function finish() {
    intro.classList.add("exiting");
    setTimeout(() => {
      intro.classList.add("done");
      root.style.overflow = "";
      setTimeout(() => intro.remove(), 800);
    }, 320);
  }

  const start = performance.now();
  const dur = 950;
  function tick(now) {
    const t = Math.min(1, (now - start) / dur);
    const p = Math.round((1 - Math.pow(1 - t, 2)) * 100);
    if (bar) bar.style.width = p + "%";
    if (pct) pct.textContent = p;
    if (t < 1) requestAnimationFrame(tick);
    else finish();
  }
  requestAnimationFrame(tick);
})();
