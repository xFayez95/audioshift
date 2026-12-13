(() => {
  "use strict";
  const content = window.audioShiftContent;
  const media = window.audioShiftMedia;
  const guides = window.audioShiftGuides;
  const VERSION = "2.0.1";
  const guideLabels = {
    en: { settings: "Every plugin setting, explained", settingsLead: "Follow the same order as the receiver’s Setup screen. Open a setting for its choices, default and when to use it. Labels match the English plugin so you can find them easily.", web: "A guide to the web manager", webLead: "Streams, Playlists and Channels: what each area and its controls do. Older installed builds may show fewer options.", search: "Find an option", expand: "Open all", collapse: "Close all", empty: "No matching options. Try another word.", results: "shown", receiverNav: "Settings", webNav: "Web manager", help: "Use UP/DOWN to select a row and LEFT/RIGHT to change selection values. OK opens the selected browser, keyboard or action; on ordinary settings it can save and close Setup. GREEN saves, RED or EXIT cancels pending ordinary edits. Actions already completed, such as playlist refreshes, successful provider reloads and EPG links, are saved separately and are not undone by cancelling Setup." },
    ar: { settings: "إعدادات الإضافة، خياراً خياراً", settingsLead: "بنفس ترتيب شاشة الإعدادات على جهازك. افتح أي خيار لتعرف وظيفته والقيم المتاحة ومتى تحتاج إلى تغييره. أضفنا اسمه الإنجليزي لتتمكن من مطابقته بسهولة.", web: "دليل استخدام مدير الويب", webLead: "شرح أقسام المصادر والقوائم والقنوات، وما تفعله الأزرار داخل كل قسم. قد تختلف الخيارات في الإصدارات الأقدم.", search: "ابحث عن خيار", expand: "فتح الكل", collapse: "طيّ الكل", empty: "لم نجد خياراً مطابقاً. جرّب كلمة أخرى.", results: "ظاهر", receiverNav: "الإعدادات", webNav: "مدير الويب", help: "تنقّل بالأعلى والأسفل، وغيّر قيم الخيارات باليمين واليسار. يفتح OK المتصفح أو لوحة المفاتيح أو الإجراء المحدد؛ وفي الإعدادات العادية قد يحفظ ويغلق الشاشة. الأخضر للحفظ، والأحمر أو EXIT لإلغاء التعديلات العادية التي لم تحفظها. الإجراءات المنفذة مثل تحديث القوائم وإعادة تحميل بيانات المزود بنجاح وربط الدليل تُحفظ بشكل مستقل، ولا يتراجع عنها إلغاء شاشة الإعدادات." }
  };
  const ui = {
    en: { accent: "your favourite commentary", eyebrow: "Enigma2 plugin", version: "Version", images: "Images", languages: "English · العربية", autosync: "Auto sync",
      eyebrows: { "getting-started": "Get started", features: "Features", viewing: "Everyday", "plugin-settings": "Setup", "web-guide": "Web manager", videos: "Videos", installation: "Install", faq: "FAQ" },
      choices: "Choices", howto: "How to use", tips: "Tips", rowCaption: "This option in the plugin’s Setup screen.", webCaption: "This part of the web manager.", layoutsCaption: "Grid layout (left) and List layout (right).",
      close: "Close", prev: "Previous", next: "Next", open: "Open original", zoomHint: "Click or scroll to zoom · drag to move · ← → to browse · Esc to close", touchHint: "Double-tap to zoom · swipe to browse", count: "of" },
    ar: { accent: "بالتعليق الذي تفضّله", eyebrow: "إضافة Enigma2", version: "الإصدار", images: "الصور", languages: "العربية · English", autosync: "مزامنة تلقائية",
      eyebrows: { "getting-started": "البداية", features: "المميزات", viewing: "الاستخدام اليومي", "plugin-settings": "الإعدادات", "web-guide": "مدير الويب", videos: "فيديو", installation: "التثبيت", faq: "أسئلة" },
      choices: "الخيارات", howto: "طريقة الاستخدام", tips: "نصائح", rowCaption: "هذا الخيار في شاشة إعدادات الإضافة.", webCaption: "هذا الجزء في مدير الويب.", layoutsCaption: "العرض الشبكي (يمين) والعرض كقائمة (يسار).",
      close: "إغلاق", prev: "السابق", next: "التالي", open: "فتح الصورة الأصلية", zoomHint: "اضغط أو استخدم العجلة للتكبير · اسحب للتحريك · الأسهم للتنقل · Esc للإغلاق", touchHint: "اضغط مرتين للتكبير · اسحب للتنقل", count: "من" }
  };
  const command = "wget --no-check-certificate -O - https://xfayez95.github.io/audioshift/installer.sh | sh";
  const escape = value => String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const svg = path => `<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  const icons = { close: svg('<path d="M6 6l12 12M18 6 6 18"/>'), prev: svg('<path d="m15 18-6-6 6-6"/>'), next: svg('<path d="m9 18 6-6-6-6"/>'), open: svg('<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>'), zoom: svg('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5M11 8v6M8 11h6"/>') };
  const placeholderIcon = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="3" y="7" width="34" height="26" rx="3"/><path d="m17 14 10 6-10 6z"/></svg>';
  let language = "en";
  const srcOf = id => { const asset = media[id] || {}; return typeof asset.src === "object" && asset.src ? (asset.src[language] || asset.src.en || "") : (asset.src || ""); };

  function figure(id, t, type = "image") {
    const asset = media[id] || {};
    const src = srcOf(id);
    const caption = id === "overview" ? t.overviewCaption : (t.captures[id] || t.videos.find(item => item.id === id)?.title || id);
    if (!src) return `<figure data-media="${escape(id)}"><div class="placeholder">${placeholderIcon}<strong>${escape(t.video)}</strong></div></figure>`;
    if (type === "video") {
      const tracks = (asset.captions || []).map(track => `<track kind="captions" src="${escape(track.src)}" srclang="${escape(track.lang)}" label="${escape(track.label)}" ${track.lang === language ? "default" : ""}>`).join("");
      return `<figure data-media="${escape(id)}"><div class="media-frame"><video controls playsinline preload="none" aria-label="${escape(caption)}" ${asset.poster ? `poster="${escape(asset.poster)}"` : ""}><source src="${escape(src)}">${tracks}</video></div></figure>`;
    }
    const alt = asset.alt?.[language] || caption;
    return `<figure data-media="${escape(id)}"><div class="media-frame"><a class="zoom" href="${escape(src)}" data-caption="${escape(caption)}"><img src="${escape(src)}" alt="${escape(alt)}" ${id === "overview" ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"></a></div><figcaption>${escape(caption)}</figcaption></figure>`;
  }
  const head = (id, title, lead, u) => `<div class="section-head reveal"><span class="eyebrow">${escape(u.eyebrows[id] || "")}</span><h2>${escape(title)}</h2>${lead ? `<p class="section-lead">${escape(lead)}</p>` : ""}</div>`;
  const section = (id, title, body, lead, u) => `<section id="${id}" class="section">${head(id, title, lead, u)}${body}</section>`;

  // One idea per line: split a paragraph into its sentences.
  // No regex lookbehind: older Safari (iOS before 16.4) cannot parse it and the whole page would stay blank.
  const sentences = text => text.replace(/([.!?؟])\s+(?=\S)/g, "$1\u0000").split("\u0000").map(line => line.trim()).filter(Boolean);
  const choiceLine = line => {
    let html = escape(line).replace(/\s*\((default[^)]*|الافتراضي[^)]*)\)/, (_, word) => ` <span class="badge">${escape(word)}</span>`);
    const at = html.indexOf(": ");
    return at > 0 && at < 60 ? `<b>${html.slice(0, at)}</b><span>${html.slice(at + 2)}</span>` : `<b>${html}</b>`;
  };
  function guideAnswer(kind, i, paragraphs, lang) {
    const u = ui[lang], n = String(i + 1).padStart(2, "0");
    let html = "";
    if (kind === "settings") {
      const shot = `media/setup-rows/${lang}-${n}.webp`;
      const extra = i === 18 ? `<a class="zoom layout-shot" data-group="row-${n}" href="media/layouts-${lang}.webp" data-caption="${escape(u.layoutsCaption)}"><img src="media/layouts-${lang}.webp" alt="${escape(u.layoutsCaption)}" loading="lazy" decoding="async"></a>` : "";
      // On a phone the full-width row is too small to read; a stacked copy
      // (name above, value below) is used instead.
      const phone = `media/setup-rows/${lang}-${n}-m.webp`;
      html += `<div class="row-shots"><a class="zoom row-shot" data-group="row-${n}" href="${shot}" data-caption="${escape(u.rowCaption)}"><picture><source media="(max-width: 640px)" srcset="${phone}"><img src="${shot}" alt="${escape(u.rowCaption)}" loading="lazy" decoding="async"></picture></a>${extra}</div>`;
    } else if (kind === "web") {
      const shot = `media/web-rows/${lang}-${n}.webp`;
      html += `<div class="row-shots"><a class="zoom web-shot" data-group="web-${n}" href="${shot}" data-caption="${escape(u.webCaption)}"><img src="${shot}" alt="${escape(u.webCaption)}" loading="lazy" decoding="async"></a></div>`;
    }
    const [first, ...rest] = paragraphs;
    if (Array.isArray(first)) html += `<span class="g-label">${escape(u.choices)}</span><ul class="choices">${first.map(line => `<li>${choiceLine(line)}</li>`).join("")}</ul>`;
    else html += `<span class="g-label">${escape(u.howto)}</span><ul class="lines">${sentences(first).map(line => `<li>${escape(line)}</li>`).join("")}</ul>`;
    const tips = rest.flatMap(sentences);
    if (tips.length) html += `<span class="g-label">${escape(u.tips)}</span><ul class="lines tips">${tips.map(line => `<li>${escape(line)}</li>`).join("")}</ul>`;
    return html;
  }
  function guideBody(kind, lang) {
    const labels = guideLabels[lang];
    const rows = guides[kind].map((row, i) => {
      const title = lang === "ar" ? row[1] : row[0];
      const description = lang === "ar" ? row[3] : row[2];
      const paragraphs = lang === "ar" ? row[5] : row[4];
      return `<details class="guide-item" id="${kind}-option-${i + 1}"><summary><span class="guide-index">${String(i + 1).padStart(2, "0")}</span><span><span class="guide-name">${escape(title)}</span>${lang === "ar" ? `<bdi class="guide-english" lang="en">${escape(row[0])}</bdi>` : ""}<span class="guide-description">${escape(description)}</span></span></summary><div class="guide-answer">${guideAnswer(kind, i, paragraphs, lang)}</div></details>`;
    }).join("");
    return `<div class="guide card reveal" data-guide="${kind}"><div class="guide-tools"><label class="search"><span class="sr-only">${escape(labels.search)}</span><input id="${kind}-search" type="search" autocomplete="off" placeholder="${escape(labels.search)}"></label><button class="ghost" type="button" data-expand-guide aria-expanded="false">${escape(labels.expand)}</button><span class="guide-count" role="status" aria-live="polite"></span></div>${kind === "settings" ? `<p class="guide-help">${escape(labels.help)}</p>` : ""}<div class="guide-rows">${rows}</div><p class="guide-empty" hidden>${escape(labels.empty)}</p></div>`;
  }
  // Arabic spelling variants should not hide a match: أ/إ/آ→ا, ة→ه, ى→ي, no diacritics.
  const fold = (text, lang) => text.toLocaleLowerCase(lang).replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");
  function highlight(root, query) {
    root.querySelectorAll("mark").forEach(mark => mark.replaceWith(mark.textContent));
    root.normalize();
    if (!query) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = []; while (walker.nextNode()) nodes.push(walker.currentNode);
    const lower = query.toLocaleLowerCase();
    nodes.forEach(node => {
      const text = node.nodeValue, at = text.toLocaleLowerCase().indexOf(lower);
      if (at < 0) return;
      const mark = document.createElement("mark");
      const rest = node.splitText(at); rest.splitText(query.length);
      mark.textContent = rest.nodeValue; rest.replaceWith(mark);
    });
  }
  function wireGuides(lang) {
    const labels = guideLabels[lang];
    document.querySelectorAll("[data-guide]").forEach(guide => {
      const items = [...guide.querySelectorAll(".guide-item")];
      const input = guide.querySelector("input");
      const button = guide.querySelector("[data-expand-guide]");
      const filter = () => {
        const raw = input.value.trim(), query = fold(raw, lang);
        items.forEach(item => {
          item.hidden = !fold(item.textContent, lang).includes(query);
          highlight(item, raw);
        });
        const shown = items.filter(item => !item.hidden);
        if (raw && shown.length <= 2) shown.forEach(item => { item.open = true; });
        guide.querySelector(".guide-count").textContent = `${shown.length} / ${items.length} ${labels.results}`;
        guide.querySelector(".guide-empty").hidden = shown.length !== 0;
      };
      input.addEventListener("input", filter);
      button.addEventListener("click", () => {
        const open = button.getAttribute("aria-expanded") !== "true";
        items.filter(item => !item.hidden).forEach(item => { item.open = open; });
        button.setAttribute("aria-expanded", String(open));
        button.textContent = open ? labels.collapse : labels.expand;
      });
      filter();
    });
    // A link to one option (#settings-option-9) opens it.
    const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
    if (target?.classList.contains("guide-item")) { target.open = true; setTimeout(() => target.scrollIntoView(), 50); }
  }

  /* ------------------------------------------------------------ lightbox */
  const box = document.createElement("div");
  box.className = "lightbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-modal", "true"); box.hidden = true;
  box.innerHTML = `<div class="lb-top"><span class="lb-count"></span><span class="spacer"></span><a class="lb-btn lb-open" target="_blank" rel="noopener">${icons.open}</a><button class="lb-btn lb-zoom" type="button">${icons.zoom}</button><button class="lb-btn lb-close" type="button">${icons.close}</button></div><div class="lb-stage"><button class="lb-btn lb-prev" type="button">${icons.prev}</button><img alt=""><button class="lb-btn lb-next" type="button">${icons.next}</button></div><div><p class="lb-caption"></p><div class="lb-strip"></div></div>`;
  document.body.append(box);
  const stage = box.querySelector(".lb-stage"), shot = stage.querySelector("img");
  let items = [], index = 0, lastFocus = null, scale = 1, tx = 0, ty = 0;
  const apply = () => { shot.style.transform = scale === 1 ? "" : `translate(${tx}px, ${ty}px) scale(${scale})`; stage.classList.toggle("zoomed", scale > 1); };
  const clamp = () => { const w = shot.offsetWidth, h = shot.offsetHeight; tx = Math.min(0, Math.max(w - w * scale, tx)); ty = Math.min(0, Math.max(h - h * scale, ty)); };
  function zoomAt(next, x, y) { // x, y: point inside the image box, unscaled
    next = Math.min(5, Math.max(1, next));
    if (next === 1) { scale = 1; tx = ty = 0; return apply(); }
    const px = (x - tx) / scale, py = (y - ty) / scale;
    scale = next; tx = x - px * scale; ty = y - py * scale; clamp(); apply();
  }
  const fitScale = () => Math.max(2, Math.min(4, (shot.naturalWidth || 0) / (shot.offsetWidth || 1)));
  function show(i) {
    index = (i + items.length) % items.length;
    const item = items[index];
    scale = 1; tx = ty = 0; apply();
    shot.style.opacity = "0";
    shot.onload = () => { shot.style.opacity = "1"; };
    shot.src = item.href; shot.alt = item.alt;
    if (shot.complete) shot.style.opacity = "1";
    const u = ui[language];
    box.querySelector(".lb-count").textContent = `${index + 1} ${u.count} ${items.length}`;
    box.querySelector(".lb-caption").innerHTML = `${escape(item.caption)}<span class="lb-hint">${escape(matchMedia("(pointer: coarse)").matches ? u.touchHint : u.zoomHint)}</span>`;
    box.querySelector(".lb-open").href = item.href;
    box.querySelectorAll(".lb-strip button").forEach((b, n) => { b.setAttribute("aria-current", String(n === index)); if (n === index) b.scrollIntoView({ block: "nearest", inline: "center" }); });
  }
  function open(link) {
    // Feature pictures browse together; a setting's pictures stay in their own group.
    const group = link.dataset.group || "";
    const links = [...document.querySelectorAll("#main .zoom")].filter(a => (a.dataset.group || "") === group);
    const i = links.indexOf(link);
    items = links.map(a => ({ href: a.getAttribute("href"), caption: a.dataset.caption || "", alt: a.querySelector("img")?.alt || "" }));
    box.classList.toggle("single", items.length < 2);
    const u = ui[language];
    box.setAttribute("aria-label", u.images);
    box.querySelector(".lb-close").setAttribute("aria-label", u.close);
    box.querySelector(".lb-open").setAttribute("aria-label", u.open);
    box.querySelector(".lb-zoom").setAttribute("aria-label", "Zoom");
    box.querySelector(".lb-prev").setAttribute("aria-label", u.prev);
    box.querySelector(".lb-next").setAttribute("aria-label", u.next);
    box.querySelector(".lb-strip").innerHTML = items.map((item, n) => `<button type="button" aria-label="${n + 1}"><img src="${escape(item.href)}" alt="" loading="lazy"></button>`).join("");
    box.querySelectorAll(".lb-strip button").forEach((b, n) => b.addEventListener("click", () => show(n)));
    lastFocus = document.activeElement;
    box.hidden = false; document.body.classList.add("lb-lock");
    requestAnimationFrame(() => box.classList.add("open"));
    show(i);
    box.querySelector(".lb-close").focus();
  }
  function close() {
    box.classList.remove("open"); document.body.classList.remove("lb-lock");
    setTimeout(() => { box.hidden = true; shot.removeAttribute("src"); }, 220);
    lastFocus?.focus();
  }
  // In Arabic the next image sits to the left.
  const step = dir => show(index + (document.documentElement.dir === "rtl" ? -dir : dir));
  box.querySelector(".lb-close").addEventListener("click", close);
  box.querySelector(".lb-prev").addEventListener("click", () => step(-1));
  box.querySelector(".lb-next").addEventListener("click", () => step(1));
  box.querySelector(".lb-zoom").addEventListener("click", () => zoomAt(scale > 1 ? 1 : fitScale(), shot.offsetWidth / 2, shot.offsetHeight / 2));
  stage.addEventListener("click", event => { if (event.target === stage) close(); });
  document.addEventListener("keydown", event => {
    if (box.hidden) return;
    if (event.key === "Escape") close();
    else if (event.key === "ArrowRight" && items.length > 1) step(1);
    else if (event.key === "ArrowLeft" && items.length > 1) step(-1);
    else if (event.key === "+" || event.key === "=") zoomAt(scale * 1.5, shot.offsetWidth / 2, shot.offsetHeight / 2);
    else if (event.key === "-") zoomAt(scale / 1.5, shot.offsetWidth / 2, shot.offsetHeight / 2);
    else if (event.key === "Tab") { const f = [...box.querySelectorAll("a, button")].filter(el => el.offsetParent); const first = f[0], last = f[f.length - 1]; if (event.shiftKey && document.activeElement === first) { last.focus(); event.preventDefault(); } else if (!event.shiftKey && document.activeElement === last) { first.focus(); event.preventDefault(); } }
  });
  // Pointer position in the image's unscaled box (transform origin is 0 0).
  const local = event => { const r = shot.getBoundingClientRect(); return [event.clientX - (r.left - tx), event.clientY - (r.top - ty)]; };
  stage.addEventListener("wheel", event => { if (box.hidden) return; event.preventDefault(); const [x, y] = local(event); zoomAt(scale * (event.deltaY < 0 ? 1.25 : 0.8), x, y); }, { passive: false });
  // Pointer: tap toggles zoom, drag pans when zoomed, swipe browses when not.
  let down = null, moved = false, lastTap = 0;
  stage.addEventListener("pointerdown", event => { if (event.target !== shot) return; down = { x: event.clientX, y: event.clientY, tx, ty }; moved = false; shot.setPointerCapture(event.pointerId); });
  stage.addEventListener("pointermove", event => {
    if (!down) return;
    const dx = event.clientX - down.x, dy = event.clientY - down.y;
    if (Math.abs(dx) + Math.abs(dy) > 6) moved = true;
    if (scale > 1 && moved) { stage.classList.add("dragging"); tx = down.tx + dx; ty = down.ty + dy; clamp(); apply(); }
  });
  stage.addEventListener("pointerup", event => {
    if (!down) return;
    const dx = event.clientX - down.x; down = null; stage.classList.remove("dragging");
    if (scale === 1 && moved && Math.abs(dx) > 50 && items.length > 1) return step(dx < 0 ? 1 : -1);
    if (moved) return;
    const coarse = event.pointerType === "touch", now = Date.now();
    if (coarse && now - lastTap > 300) { lastTap = now; return; }
    lastTap = 0;
    const [x, y] = local(event);
    zoomAt(scale > 1 ? 1 : fitScale(), x, y);
  });
  document.addEventListener("click", event => {
    const link = event.target.closest("#main .zoom");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    open(link);
  });

  /* -------------------------------------------------------------- render */
  function render(lang) {
    language = lang;
    const t = content[lang], u = ui[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t.title;
    document.querySelectorAll("[data-language]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.language === lang)));
    const nav = document.getElementById("navigation");
    nav.setAttribute("aria-label", lang === "ar" ? "التنقل الرئيسي" : "Main navigation");
    const [featuredVideo, ...otherVideos] = t.videos.filter(item => srcOf(item.id));
    const navItems = [["videos", t.nav[1]], ["features", t.nav[0]], ["plugin-settings", guideLabels[lang].receiverNav], ["web-guide", guideLabels[lang].webNav], ["installation", t.nav[2]], ["faq", t.nav[3]]].filter(([id]) => id !== "videos" || featuredVideo);
    nav.innerHTML = navItems.map(([id, label]) => `<a href="#${id}">${escape(label)}</a>`).join("");

    const heading = escape(t.heading).replace(escape(u.accent), `<em>${escape(u.accent)}</em>`);
    const heroMedia = featuredVideo
      ? `<div class="screen hero-video" id="videos">${figure(featuredVideo.id, t, "video")}<p>${escape(featuredVideo.title)}</p></div>`
      : `<div class="screen reveal">${figure("overview", t)}</div>`;
    const hero = `<section class="hero" id="top"><div class="reveal"><span class="eyebrow"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>${escape(u.eyebrow)}</span><h1>${heading}</h1><p class="lead">${escape(t.intro)}</p><div class="pills"><span class="pill"><b>${escape(u.version)}</b>${VERSION}</span><span class="pill live">${escape(u.autosync)}</span><span class="pill">Enigma2</span><span class="pill">${escape(u.languages)}</span></div><div class="actions"><a class="button primary" href="#features">${escape(t.explore)}</a><a class="button" href="#installation">${escape(t.install)}</a></div></div>${heroMedia}</section>`;
    const steps = `<ol class="steps">${t.steps.map(([title, text]) => `<li class="card reveal"><h3>${escape(title)}</h3><p>${escape(text)}</p></li>`).join("")}</ol>`;
    const overview = featuredVideo ? `<div class="overview-shot reveal">${figure("overview", t)}</div>` : "";
    const features = `<div class="features">${t.features.map((item, i) => `<article id="${item.id}" class="feature card reveal"><div><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${escape(item.title)}</h3><p>${escape(item.text)}</p><details class="feature-details"><summary>${escape(t.more)}<span class="sr-only">: ${escape(item.title)}</span></summary><ul>${item.bullets.map(text => `<li>${escape(text)}</li>`).join("")}</ul>${item.note ? `<p class="note">${escape(item.note)}</p>` : ""}</details></div>${figure(item.id, t)}</article>`).join("")}</div>`;
    const everyday = `<div class="details-grid">${t.extras.map(([title, text]) => `<article class="card reveal"><h3>${escape(title)}</h3><p>${escape(text)}</p></article>`).join("")}</div>`;
    const videos = `<div class="details-grid video-guides">${otherVideos.map(item => `<article class="card reveal">${figure(item.id, t, "video")}<h3>${escape(item.title)}</h3><p>${escape(item.text)}</p></article>`).join("")}</div>`;
    const installation = `<div class="install-grid"><div class="install card reveal"><h3>${escape(t.installHeading)}</h3><p>${escape(t.installText)}</p><div class="terminal"><div class="terminal-bar"><i></i><i></i><i></i><button type="button" id="copy-command">${escape(t.copy)}</button></div><pre tabindex="0"><code id="install-command">${escape(command)}</code></pre></div><p id="copy-status" role="status" aria-live="polite"></p><p>${escape(t.restart)}</p></div><div class="card reveal"><div class="table-wrap"><table><thead><tr>${t.columns.map(text => `<th scope="col">${escape(text)}</th>`).join("")}</tr></thead><tbody>${t.platforms.map(row => `<tr>${row.map(text => `<td><bdi>${escape(text)}</bdi></td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="note" style="padding:0 18px 18px">${escape(t.compatibilityNote)}</p></div></div>`;
    const faq = `<div class="faq">${t.faq.map(([q, a]) => `<details class="card reveal"><summary>${escape(q)}</summary><p>${escape(a)}</p></details>`).join("")}</div>`;

    document.getElementById("main").innerHTML = `<div class="container">${hero}`
      + section("getting-started", t.start, steps + overview, t.startLead, u)
      + section("features", t.featuresTitle, features, t.featuresLead, u)
      + section("viewing", t.everyday, everyday, "", u)
      + section("plugin-settings", guideLabels[lang].settings, guideBody("settings", lang), guideLabels[lang].settingsLead, u)
      + section("web-guide", guideLabels[lang].web, guideBody("web", lang), guideLabels[lang].webLead, u)
      + (otherVideos.length ? section("more-videos", t.videosTitle, videos, t.videosLead, u) : "")
      + section("installation", t.compatibility, installation, t.compatibilityLead, u)
      + section("faq", t.faqTitle, faq, "", u) + "</div>";
    document.getElementById("footer").innerHTML = `<div class="container"><img src="media/logo.png" alt=""><span class="grow">${escape(t.footer)} · ${escape(t.footerNote)}</span></div>`;
    wireGuides(lang);
    wireReveal(); wireNav(navItems.map(([id]) => id));
    document.getElementById("copy-command").addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(command); document.getElementById("copy-status").textContent = t.copied; }
      catch { const selection = window.getSelection(); const range = document.createRange(); range.selectNodeContents(document.getElementById("install-command")); selection.removeAllRanges(); selection.addRange(range); document.getElementById("copy-status").textContent = t.copyFailed; }
    });
  }
  let revealer, spy;
  function wireReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches) { nodes.forEach(n => n.classList.add("in")); return; }
    revealer?.disconnect();
    revealer = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.add("in"); revealer.unobserve(entry.target); } }), { rootMargin: "0px 0px -6% 0px" });
    nodes.forEach(n => revealer.observe(n));
  }
  function wireNav(ids) {
    if (!("IntersectionObserver" in window)) return;
    spy?.disconnect();
    const links = new Map([...document.querySelectorAll("#navigation a")].map(a => [a.hash.slice(1), a]));
    spy = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(a => a.removeAttribute("aria-current"));
      const id = entry.target.id === "getting-started" || entry.target.id === "viewing" ? "features" : entry.target.id;
      links.get(id)?.setAttribute("aria-current", "true");
    }), { rootMargin: "-45% 0px -50% 0px" });
    ["getting-started", "viewing", ...ids].forEach(id => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }
  document.querySelectorAll("[data-language]").forEach(button => button.addEventListener("click", () => {
    const lang = button.dataset.language;
    const anchor = location.hash;
    document.querySelectorAll("video").forEach(video => video.pause());
    render(lang);
    const url = new URL(location.href); url.searchParams.set("lang", lang); history.replaceState(null, "", url);
    try { localStorage.setItem("audioshift-language", lang); } catch {}
    if (anchor) document.getElementById(anchor.slice(1))?.scrollIntoView();
  }));
  const requested = new URLSearchParams(location.search).get("lang");
  let saved; try { saved = localStorage.getItem("audioshift-language"); } catch {}
  render(requested === "en" || requested === "ar" ? requested : saved === "ar" ? "ar" : "en");
})();
