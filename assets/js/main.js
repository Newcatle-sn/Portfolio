/* Portfolio — Adama LO. Vanilla JS, no dependencies. */
(function () {
  "use strict";

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const IMG = "assets/img/";

  let lang = "fr";
  const t = (obj) => (obj && typeof obj === "object" ? (obj[lang] || obj.fr) : obj);
  const L = () => LABELS[lang];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function fmtDate(iso, precision) {
    const [y, m, d] = iso.split("-").map(Number);
    const lb = L();
    if (precision === "month") return lang === "fr" ? `${lb.months[m - 1]} ${y}` : `${lb.months[m - 1]} ${y}`;
    return lang === "fr" ? `${d} ${lb.monthsShort[m - 1]} ${y}` : `${lb.monthsShort[m - 1]} ${d}, ${y}`;
  }
  function fmtMonth(iso) {
    const [y, m] = iso.split("-").map(Number);
    return `${L().monthsShort[m - 1]} ${y}`;
  }

  /* ---------------- i18n ---------------- */
  const i18nNodes = $$("[data-i18n]");
  i18nNodes.forEach((el) => { el.dataset.fr = el.innerHTML; });
  const ariaNodes = $$("[data-i18n-aria]");
  ariaNodes.forEach((el) => { el.dataset.frAria = el.getAttribute("aria-label") || ""; });
  const meta = {
    fr: { title: document.title, desc: $('meta[name="description"]').content },
    en: {
      title: "Adama LO — SOC Analyst · Defensive cybersecurity",
      desc: "Portfolio of Adama LO, SOC analyst certified CompTIA Security+ and TryHackMe SAL1, global top 1% on TryHackMe: Active Directory SOC home lab, pentest reports, investigations and certifications."
    }
  };

  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang;
    document.documentElement.dataset.lang = lang;
    i18nNodes.forEach((el) => {
      const k = el.dataset.i18n;
      el.innerHTML = lang === "en" && I18N_EN[k] !== undefined ? I18N_EN[k] : el.dataset.fr;
    });
    ariaNodes.forEach((el) => {
      const k = el.dataset.i18nAria;
      el.setAttribute("aria-label", lang === "en" && I18N_EN[k] ? I18N_EN[k] : el.dataset.frAria);
    });
    const lb = $("#langBtn");
    lb.setAttribute("aria-label", lang === "fr" ? "Switch to English" : "Passer en français");
    document.title = meta[lang].title;
    $('meta[name="description"]').content = meta[lang].desc;
    try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
    renderAll();
    startConsole();
  }

  /* ---------------- Renderers ---------------- */
  function renderScenarios() {
    const h = $$(".scen thead th").map((th) => esc(th.textContent));
    $("#scenBody").innerHTML = SOC_SCENARIOS.map((s) => `
      <tr>
        <td data-label="${h[0]}"><span class="phase">${esc(t(s.phase))}</span></td>
        <td data-label="${h[1]}">${esc(t(s.attack))}</td>
        <td data-label="${h[2]}"><code>${esc(t(s.detect))}</code></td>
        <td data-label="${h[3]}"><a class="mitre" href="https://attack.mitre.org/techniques/${s.mitre.replace(".", "/")}/" target="_blank" rel="noopener noreferrer">${s.mitre}</a></td>
      </tr>`).join("");
  }

  function renderGallery() {
    $("#socGallery").innerHTML = SOC_GALLERY.slice(1).map((g, i) => `
      <button class="g-item" type="button" data-gallery="soc" data-index="${i + 1}">
        <img src="${IMG}projects/${g.img}.webp" width="993" height="1404" alt="${esc(t(g.cap))}" loading="lazy" decoding="async">
        <span class="g-cap">${esc(t(g.cap))}</span>
      </button>`).join("");
  }

  let htbLevel = "all";
  function renderReports() {
    const list = REPORTS.filter((r) => htbLevel === "all" || r.level === htbLevel);
    $("#reports").innerHTML = list.map((r) => `
      <article class="report reveal">
        <a class="report-cover" href="${LINKS.htbRepo}/blob/main/${r.file}" target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
          <img src="${IMG}projects/htb-${r.id}.webp" width="800" height="1131" alt="" loading="lazy" decoding="async">
        </a>
        <div class="report-body">
          <div class="report-top">
            <h4>${esc(r.name)}</h4>
            <span class="lvl lvl-${r.level}">${esc(L().level[r.level])}</span>
          </div>
          <p class="report-meta">Windows · Active Directory · ${esc(fmtMonth(r.date))} · ${r.pages} ${L().pages}</p>
          <p class="report-text">${esc(t(r.summary))}</p>
          <ul class="tags">${r.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <a class="link" href="${LINKS.htbRepo}/blob/main/${r.file}" target="_blank" rel="noopener noreferrer"><span>${esc(lang === "fr" ? "Lire le rapport" : I18N_EN["htb.read"])}</span><svg class="ic"><use href="#i-external"/></svg></a>
        </div>
      </article>`).join("");
    observeReveal($("#reports"));
  }

  function renderLabs() {
    $("#labs").innerHTML = LABS.map((l) => `
      <article class="lab reveal">
        <p class="lab-top"><span class="lab-platform">${esc(l.platform)}</span><span class="lab-kind">${esc(t(l.kind))}</span></p>
        <h4>${esc(t(l.title))}</h4>
        <p>${esc(t(l.text))}</p>
        <ul class="tags">${l.tags.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
      </article>`).join("");
    observeReveal($("#labs"));
  }

  function renderProCerts() {
    const pros = CERTS.filter((c) => c.cat === "pro");
    $("#proCerts").innerHTML = pros.map((c) => {
      const verify = c.id === "secplus"
        ? `<a class="btn btn-small btn-ghost" href="${LINKS.comptiaVerify}" target="_blank" rel="noopener noreferrer"><svg class="ic"><use href="#i-check"/></svg><span>${lang === "fr" ? "Vérifier sur CompTIA" : "Verify on CompTIA"}</span></a>`
        : `<a class="btn btn-small btn-ghost" href="${LINKS.tryhackme}" target="_blank" rel="noopener noreferrer"><svg class="ic"><use href="#i-flag"/></svg><span>${lang === "fr" ? "Profil TryHackMe" : "TryHackMe profile"}</span></a>`;
      const code = c.id === "secplus"
        ? `<p class="pro-code">${lang === "fr" ? "Code de vérification" : "Verification code"} : <code>5baf276fe5d542fcb126d4d654e98493</code></p>` : "";
      return `
      <article class="pro reveal">
        <button class="pro-img" type="button" data-cert="${c.id}" aria-label="${esc(t(c.title))}">
          <img src="${IMG}certs/${c.img}-sm.webp" alt="${esc(t(c.title))}" loading="lazy" decoding="async">
          <span class="zoom"><svg class="ic"><use href="#i-expand"/></svg></span>
        </button>
        <div class="pro-body">
          <p class="pro-issuer">${esc(c.issuer)}</p>
          <h3>${esc(t(c.title))}</h3>
          <p class="pro-date">${esc(L().issued)} ${esc(fmtDate(c.date))}</p>
          <p class="pro-note">${esc(t(c.note))}</p>
          ${code}
          <div class="pro-actions">
            <button class="btn btn-small btn-primary" type="button" data-cert="${c.id}"><svg class="ic"><use href="#i-expand"/></svg><span>${esc(lang === "fr" ? "Voir le certificat" : I18N_EN["certs.view"])}</span></button>
            ${verify}
          </div>
        </div>
      </article>`;
    }).join("");
    observeReveal($("#proCerts"));
  }

  const certState = { cat: "all", domain: "all", sort: "new" };
  function certsForCat() { return CERTS.filter((c) => certState.cat === "all" || c.cat === certState.cat); }
  function visibleCerts() {
    const list = certsForCat().filter((c) => certState.domain === "all" || c.domain === certState.domain);
    const byTitle = (a, b) => t(a.title).localeCompare(t(b.title), lang);
    if (certState.sort === "az") list.sort(byTitle);
    else list.sort((a, b) => (certState.sort === "new" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date)) || byTitle(a, b));
    return list;
  }

  function renderCertTabs() {
    $$("#certTabs [data-count]").forEach((em) => {
      const k = em.dataset.count;
      em.textContent = CERTS.filter((c) => k === "all" || c.cat === k).length;
    });
    $$("#certTabs .chip").forEach((b) => {
      const on = b.dataset.cat === certState.cat;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function renderDomainFilter() {
    const base = certsForCat();
    const order = ["blue", "red", "net", "dev", "gen", "lang"];
    const present = order.filter((d) => base.some((c) => c.domain === d));
    if (certState.domain !== "all" && !present.includes(certState.domain)) certState.domain = "all";
    const all = lang === "fr" ? "Tous les domaines" : "All domains";
    $("#domainFilter").innerHTML =
      `<button class="dchip ${certState.domain === "all" ? "is-active" : ""}" type="button" data-domain="all">${all}</button>` +
      present.map((d) => `<button class="dchip d-${d} ${certState.domain === d ? "is-active" : ""}" type="button" data-domain="${d}"><i></i>${esc(L().domain[d])} <em>${base.filter((c) => c.domain === d).length}</em></button>`).join("");
  }

  function certFace(c) {
    return `<span class="cert-face f-${c.cat}">
      <span class="cf-issuer">${esc(c.issuer.split(" · ")[0])}</span>
      <span class="cf-title">${esc(t(c.title))}</span>
      <span class="cf-date">${esc(c.precision === "month" ? fmtDate(c.date, "month") : fmtDate(c.date))}</span>
    </span>`;
  }

  function renderCertGrid() {
    const list = visibleCerts();
    $("#certGrid").innerHTML = list.map((c) => {
      const thumb = c.img && !c.lowres
        ? `<img src="${IMG}certs/${c.img}-sm.webp" alt="" loading="lazy" decoding="async">`
        : certFace(c);
      const media = c.img
        ? `<button class="cert-thumb" type="button" data-cert="${c.id}" aria-label="${esc((lang === "fr" ? "Voir le certificat : " : "View certificate: ") + t(c.title))}">${thumb}<span class="zoom"><svg class="ic"><use href="#i-expand"/></svg></span></button>`
        : `<div class="cert-thumb is-static" title="${esc(L().noimg)}">${thumb}</div>`;
      const dateTxt = c.precision === "month" ? fmtDate(c.date, "month") : fmtDate(c.date);
      const extra = c.hours ? ` · ${esc(c.hours)}` : "";
      const note = c.note ? `<p class="cert-note">${esc(t(c.note))}</p>` : "";
      return `
      <article class="cert">
        ${media}
        <div class="cert-body">
          <p class="cert-issuer">${esc(c.issuer)}</p>
          <h3>${esc(t(c.title))}</h3>
          <p class="cert-meta"><time datetime="${c.date}">${esc(dateTxt)}</time>${extra}</p>
          ${note}
          <span class="dtag d-${c.domain}"><i></i>${esc(L().domain[c.domain])}</span>
        </div>
      </article>`;
    }).join("");
    $("#certTotal").textContent = CERTS.length;
  }

  function renderTimeline() {
    $("#timeline").innerHTML = TIMELINE.map((e) => `
      <li class="tl reveal tl-${e.kind}">
        <span class="tl-dot" aria-hidden="true"></span>
        <p class="tl-when">${esc(t(e.when))}</p>
        <h3>${esc(t(e.title))}</h3>
        <p>${esc(t(e.text))}</p>
      </li>`).join("");
    observeReveal($("#timeline"));
  }

  function renderAll() {
    renderScenarios();
    renderGallery();
    renderReports();
    renderLabs();
    renderProCerts();
    renderCertTabs();
    renderDomainFilter();
    renderCertGrid();
    renderTimeline();
  }

  /* ---------------- Interactions ---------------- */
  $("#htbFilters").addEventListener("click", (e) => {
    const b = e.target.closest("[data-level]");
    if (!b) return;
    htbLevel = b.dataset.level;
    $$("#htbFilters .chip").forEach((x) => x.classList.toggle("is-active", x === b));
    renderReports();
  });

  $("#certTabs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    certState.cat = b.dataset.cat;
    certState.domain = "all";
    renderCertTabs(); renderDomainFilter(); renderCertGrid();
  });
  $("#certTabs").addEventListener("keydown", (e) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const tabs = $$("#certTabs .chip");
    const i = tabs.indexOf(document.activeElement);
    if (i < 0) return;
    const n = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    n.focus(); n.click();
  });
  $("#domainFilter").addEventListener("click", (e) => {
    const b = e.target.closest("[data-domain]");
    if (!b) return;
    certState.domain = b.dataset.domain;
    renderDomainFilter(); renderCertGrid();
  });
  $("#certSort").addEventListener("change", (e) => { certState.sort = e.target.value; renderCertGrid(); });

  /* Lightbox */
  const lb = $("#lightbox"), lbImg = $("#lbImg"), lbCap = $("#lbCaption");
  let lbItems = [], lbIndex = 0, lastFocus = null;

  function openLightbox(items, index) {
    lbItems = items; lbIndex = index; lastFocus = document.activeElement;
    lb.hidden = false;
    document.body.classList.add("no-scroll");
    requestAnimationFrame(() => lb.classList.add("is-open"));
    showLb();
    $("#lbClose").focus();
  }
  function showLb() {
    const it = lbItems[lbIndex];
    lbImg.classList.toggle("is-small", !!it.small);
    lbImg.src = it.src; lbImg.alt = it.cap;
    lbCap.textContent = lbItems.length > 1 ? `${it.cap}  ·  ${lbIndex + 1} / ${lbItems.length}` : it.cap;
    const multi = lbItems.length > 1;
    $("#lbPrev").hidden = !multi; $("#lbNext").hidden = !multi;
  }
  function closeLightbox() {
    lb.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    setTimeout(() => { lb.hidden = true; lbImg.src = "data:,"; }, reduceMotion ? 0 : 200);
    if (lastFocus) lastFocus.focus();
  }
  const step = (d) => { lbIndex = (lbIndex + d + lbItems.length) % lbItems.length; showLb(); };
  $("#lbClose").addEventListener("click", closeLightbox);
  $("#lbPrev").addEventListener("click", () => step(-1));
  $("#lbNext").addEventListener("click", () => step(1));
  lb.addEventListener("click", (e) => { if (e.target === lb || e.target.classList.contains("lb-figure")) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLightbox();
    else if (e.key === "ArrowLeft" && lbItems.length > 1) step(-1);
    else if (e.key === "ArrowRight" && lbItems.length > 1) step(1);
    else if (e.key === "Tab") {
      const f = $$("button:not([hidden])", lb);
      const i = f.indexOf(document.activeElement);
      e.preventDefault();
      f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus();
    }
  });
  let touchX = null;
  lb.addEventListener("touchstart", (e) => { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener("touchend", (e) => {
    if (touchX === null || lbItems.length < 2) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  });

  document.addEventListener("click", (e) => {
    const g = e.target.closest("[data-gallery]");
    if (g) {
      const items = SOC_GALLERY.map((x) => ({ src: `${IMG}projects/${x.img}.webp`, cap: t(x.cap) }));
      openLightbox(items, Number(g.dataset.index) || 0);
      return;
    }
    const c = e.target.closest("[data-cert]");
    if (c) {
      const inPro = !!c.closest("#proCerts");
      const pool = (inPro ? CERTS.filter((x) => x.cat === "pro") : visibleCerts()).filter((x) => x.img);
      const items = pool.map((x) => ({ id: x.id, src: `${IMG}certs/${x.img}.webp`, cap: `${t(x.title)} — ${x.issuer}`, small: !!x.lowres }));
      openLightbox(items, Math.max(0, items.findIndex((x) => x.id === c.dataset.cert)));
    }
  });

  /* Mobile menu */
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    menuBtn.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.classList.toggle("menu-open", open);
  }
  menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && nav.classList.contains("is-open")) { setMenu(false); menuBtn.focus(); } });
  window.matchMedia("(min-width: 961px)").addEventListener("change", (m) => { if (m.matches) setMenu(false); });

  $("#langBtn").addEventListener("click", () => applyLang(lang === "fr" ? "en" : "fr"));

  /* Header state, progress bar, active link */
  const header = $("#header"), bar = $("#progressBar");
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 10);
    const h = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const links = $$("#nav a");
  const sectionObs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      links.forEach((a) => a.classList.toggle("is-current", a.getAttribute("href") === "#" + en.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["about", "skills", "projects", "certifications", "journey", "contact"].forEach((id) => sectionObs.observe(document.getElementById(id)));

  /* Reveal on scroll */
  const revealObs = "IntersectionObserver" in window && !reduceMotion
    ? new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); revealObs.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 })
    : null;
  function observeReveal(root) {
    $$(".reveal:not(.is-in)", root).forEach((el) => { if (revealObs) revealObs.observe(el); else el.classList.add("is-in"); });
  }

  /* Hero console */
  const CONSOLE = {
    fr: [
      ["cmd", 'kql "event.code:4625 and user.name:ballagaye"'],
      ["warn", "[!] 134 échecs d'authentification sur le même compte"],
      ["cmd", 'kql "event.code:4624 and user.name:ballagaye"'],
      ["ok", "[+] Connexion réussie juste après la rafale d'échecs"],
      ["cmd", "verdict --mitre T1110"],
      ["tp", "[TP] Brute force RDP confirmé → escalade"],
      ["cmd", 'kql "event.code:7045"'],
      ["warn", "[!] Service installé à distance sur le DC → traces de PsExec"]
    ],
    en: [
      ["cmd", 'kql "event.code:4625 and user.name:ballagaye"'],
      ["warn", "[!] 134 failed logons on the same account"],
      ["cmd", 'kql "event.code:4624 and user.name:ballagaye"'],
      ["ok", "[+] Successful logon right after the burst of failures"],
      ["cmd", "verdict --mitre T1110"],
      ["tp", "[TP] RDP brute force confirmed → escalate"],
      ["cmd", 'kql "event.code:7045"'],
      ["warn", "[!] Service installed remotely on the DC → PsExec traces"]
    ]
  };
  let consoleTimer = null;
  function startConsole() {
    const body = $("#consoleBody");
    clearTimeout(consoleTimer);
    body.innerHTML = "";
    const lines = CONSOLE[lang];
    const prompt = '<span class="p-user">analyst@soc</span><span class="p-sep">:</span><span class="p-path">~</span><span class="p-sym">$</span> ';
    const make = (type) => {
      const p = document.createElement("p");
      p.className = "ln ln-" + type;
      body.appendChild(p);
      return p;
    };
    if (reduceMotion) {
      body.innerHTML = lines.map(([type, txt]) => `<p class="ln ln-${type}">${type === "cmd" ? prompt : ""}${esc(txt)}</p>`).join("") +
        `<p class="ln ln-cmd">${prompt}<span class="caret"></span></p>`;
      return;
    }
    let li = 0;
    const next = () => {
      if (li >= lines.length) {
        const p = make("cmd"); p.innerHTML = prompt + '<span class="caret"></span>';
        consoleTimer = setTimeout(startConsole, 6000);
        return;
      }
      const [type, txt] = lines[li++];
      const p = make(type);
      if (type !== "cmd") { p.textContent = txt; consoleTimer = setTimeout(next, 520); return; }
      let ci = 0;
      const type1 = () => {
        p.innerHTML = prompt + esc(txt.slice(0, ci)) + '<span class="caret"></span>';
        if (ci++ < txt.length) consoleTimer = setTimeout(type1, 22 + Math.random() * 28);
        else { p.innerHTML = prompt + esc(txt); consoleTimer = setTimeout(next, 380); }
      };
      type1();
    };
    next();
  }

  /* ---------------- Init ---------------- */
  $("#year").textContent = new Date().getFullYear();
  let saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) { /* ignore */ }
  const initial = saved || ((navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en");
  if (initial === "en") applyLang("en"); else { renderAll(); startConsole(); }
  observeReveal(document);
})();
