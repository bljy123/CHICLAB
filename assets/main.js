/* ===== CHIC Lab — main script (내용 수정은 data.js에서!) ===== */
(() => {
  const S = SITE;
  const $ = (q, el = document) => el.querySelector(q);
  const $$ = (q, el = document) => [...el.querySelectorAll(q)];
  const esc = (s = "") => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const bold = s => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* =========================================================
     LANGUAGE (EN / KO)
     ========================================================= */
  const store = { get: k => { try { return localStorage.getItem(k); } catch { return null; } }, set: (k, v) => { try { localStorage.setItem(k, v); } catch {} } };
  const qLang = new URLSearchParams(location.search).get("lang");
  let lang = ["en", "ko"].includes(qLang) ? qLang : (store.get("chic-lang") || S.defaultLang || "en");
  const ko = () => lang === "ko";
  // data.js 의 xxxKo 칸이 있으면 한글 모드에서 사용, 없으면 영어 그대로
  const tx = (o, k) => (ko() && o && o[k + "Ko"] != null && o[k + "Ko"] !== "" ? o[k + "Ko"] : o ? o[k] : "");
  const MON = { Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06", Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12" };
  const per = s => !ko() ? s : String(s)
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)\w*\.?\s+(\d{4})/g, (_, m, y) => `${y}.${MON[m]}`)
    .replace(/Present/g, "현재");
  const term = s => !ko() ? s : String(s)
    .replace(/(\d{4})\s*Spring/, "$1년 1학기").replace(/(\d{4})\s*Fall/, "$1년 2학기")
    .replace(/(\d{4})\s*Summer/, "$1년 여름학기").replace(/(\d{4})\s*Winter/, "$1년 겨울학기");

  const UI = {
    en: {
      "nav.about": "About", "nav.research": "Research", "nav.news": "News", "nav.members": "Members",
      "nav.pubs": "Publications", "nav.honors": "Honors", "nav.teaching": "Teaching", "nav.join": "Join Us",
      "menu": "Open menu", "hero.explore": "Explore Research", "hero.open": "Open Positions →", "hero.hiring": "We're hiring",
      "stat.pubs": "Publications", "stat.members": "Members", "stat.areas": "Research Areas", "stat.honors": "Honors",
      "about.eyebrow": "About", "about.h2": "Silicon with <em>Ideas</em>",
      "research.eyebrow": "Research", "research.h2": "What We <em>Build</em>",
      "news.eyebrow": "News", "news.h2": "Latest <em>Signals</em>",
      "members.eyebrow": "Members", "members.h2": "The <em>People</em>",
      "pubs.eyebrow": "Publications", "pubs.h2": "<em>Publications</em>",
      "honors.eyebrow": "Honors", "honors.h2": "Lab <em>Honors</em>",
      "teaching.eyebrow": "Teaching", "teaching.h2": "<em>Courses</em>",
      "contact.eyebrow": "Contact", "contact.h2": "Let's build <em>something new.</em>",
      "contact.sub": "Join the lab, collaborate, or just say hello — we would love to hear from you.",
      "tab.prof": "Professor", "tab.phd": "Ph.D.", "tab.ms": "M.S.", "tab.intern": "Interns", "tab.alumni": "Alumni",
      "f.all": "All", "f.journal": "Journal", "f.conference": "Conference",
      "search": "Search title, author, venue", "noresult": "No results found.", "equal": "* Equal contribution",
      "more": "Show more", "less": "Show less",
      "copy": "Copy", "copied": "Copied ✓", "openin": "Open in", "mailapp": "Mail app",
      "toast": "Email address copied — paste it into your mail app.", "apply": "Apply now →", "recruiting": "Now Recruiting",
      "acc.exp": "Experience", "acc.edu": "Education", "acc.awards": "Honors & Awards",
      "g.phd": "Ph.D. Students", "g.ms": "M.S. Students", "g.intern": "Undergraduate Researchers", "g.alumni": "Alumni",
      "empty.alumni.b": "Our first alumni are yet to come 🎓", "empty.alumni.t": "Be the first graduate of CHIC Lab.",
      "empty.rec.b": g => `We are recruiting ${g}!`, "empty.rec.t": "Interested? Contact us at",
      "honors.empty.b": "Our first lab honor is on its way ✨", "honors.empty.t": "Awards earned by CHIC Lab members will be showcased here.",
      "c.email": "Email", "c.address": "Address", "c.aff": "Affiliation", "top": "Back to top ↑",
      "inquiry": "[CHIC Lab] Inquiry",
      "Undergraduate": "Undergraduate", "Graduate": "Graduate",
      "tag.Lab": "Lab", "tag.Paper": "Paper", "tag.Talk": "Talk", "tag.Award": "Award",
    },
    ko: {
      "nav.about": "소개", "nav.research": "연구", "nav.news": "소식", "nav.members": "구성원",
      "nav.pubs": "논문", "nav.honors": "수상", "nav.teaching": "강의", "nav.join": "지원하기",
      "menu": "메뉴 열기", "hero.explore": "연구 분야 보기", "hero.open": "학생 모집 안내 →", "hero.hiring": "학생 모집 중",
      "stat.pubs": "논문", "stat.members": "구성원", "stat.areas": "연구 분야", "stat.honors": "수상",
      "about.eyebrow": "소개", "about.h2": "아이디어를 <em>실리콘</em>으로",
      "research.eyebrow": "연구", "research.h2": "우리가 <em>만드는 것</em>",
      "news.eyebrow": "소식", "news.h2": "최근 <em>소식</em>",
      "members.eyebrow": "구성원", "members.h2": "함께하는 <em>사람들</em>",
      "pubs.eyebrow": "논문", "pubs.h2": "<em>Publications</em>",
      "honors.eyebrow": "수상", "honors.h2": "연구실 <em>수상</em>",
      "teaching.eyebrow": "강의", "teaching.h2": "<em>강의</em>",
      "contact.eyebrow": "연락처", "contact.h2": "새로운 것을 <em>함께 만들어요.</em>",
      "contact.sub": "연구실 지원, 공동 연구, 간단한 문의까지 — 언제든 편하게 연락 주세요.",
      "tab.prof": "교수", "tab.phd": "박사과정", "tab.ms": "석사과정", "tab.intern": "학부연구생", "tab.alumni": "졸업생",
      "f.all": "전체", "f.journal": "저널", "f.conference": "학회",
      "search": "제목, 저자, 학회명 검색", "noresult": "검색 결과가 없습니다.", "equal": "* 공동 제1저자 (Equal contribution)",
      "more": "더 보기", "less": "접기",
      "copy": "복사", "copied": "복사됨 ✓", "openin": "바로 쓰기", "mailapp": "메일 앱",
      "toast": "이메일 주소가 복사되었습니다. 메일 앱에 붙여넣어 주세요.", "apply": "지원서 작성하기 →", "recruiting": "모집 중",
      "acc.exp": "경력", "acc.edu": "학력", "acc.awards": "수상",
      "g.phd": "박사과정생", "g.ms": "석사과정생", "g.intern": "학부연구생", "g.alumni": "졸업생",
      "empty.alumni.b": "첫 번째 졸업생을 기다리고 있어요 🎓", "empty.alumni.t": "CHIC Lab의 첫 졸업생이 되어 주세요.",
      "empty.rec.b": g => `${g}을 모집하고 있습니다!`, "empty.rec.t": "관심 있다면 연락 주세요:",
      "honors.empty.b": "연구실의 첫 수상 소식을 기다리고 있어요 ✨", "honors.empty.t": "CHIC Lab 구성원들의 수상 소식이 이곳에 소개됩니다.",
      "c.email": "이메일", "c.address": "주소", "c.aff": "소속", "top": "맨 위로 ↑",
      "inquiry": "[CHIC Lab] 문의",
      "Undergraduate": "학부", "Graduate": "대학원",
      "tag.Lab": "연구실", "tag.Paper": "논문", "tag.Talk": "발표", "tag.Award": "수상",
    },
  };
  const t = (k, ...a) => { const v = UI[lang][k] ?? UI.en[k] ?? k; return typeof v === "function" ? v(...a) : v; };
  let first = true;
  const rv = () => (first ? "reveal" : "reveal in");   // 언어 전환 시에는 애니메이션 없이 바로 표시

  /* ---------- icons ---------- */
  const ICON = {
    spark: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="2"/><rect x="9.5" y="9.5" width="5" height="5" rx="1"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
    team: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.8.3 5 2.6 5 5.8"/>',
    cim: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 14h18M9 4v16M15 4v16"/><circle cx="12" cy="11.5" r="1.4" fill="currentColor"/>',
    accel: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
    circuit: '<circle cx="5" cy="6" r="2"/><circle cx="19" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 6h10M5 8v4a2 2 0 0 0 2 2h8a2 2 0 0 1 2 2"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    uni: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 21h8M9 17h6"/>',
  };
  const icon = k => `<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[k] || ICON.chip}</svg></span>`;
  const initials = n => n.split(/\s+/).filter(Boolean).map(w => w[0]).slice(0, 2).join("").toUpperCase();
  const avatar = (p, alt) => `<div class="avatar">${p.photo ? `<img src="${esc(p.photo)}" alt="${esc(alt)}" loading="lazy">` : esc(initials(p.name))}</div>`;

  /* ---------- typing effect (언어 바뀌면 처음부터 다시) ---------- */
  let typeGen = 0;
  const startTyped = delay => {
    const g = ++typeGen, el = $("#typed");
    const list = () => { const p = tx(S.lab, "phrases"); return p && p.length ? p : [S.lab.full]; };
    if (reduce) { el.textContent = list()[0]; return; }
    let pi = 0, ci = 0, del = false;
    el.textContent = "";
    const tick = () => {
      if (g !== typeGen) return;
      const arr = list(), p = arr[pi % arr.length];
      el.textContent = p.slice(0, ci);
      if (!del && ci < p.length) { ci++; setTimeout(tick, ko() ? 75 : 45); }
      else if (!del) { del = true; setTimeout(tick, 2200); }
      else if (ci > 0) { ci--; setTimeout(tick, 18); }
      else { del = false; pi++; setTimeout(tick, 350); }
    };
    setTimeout(tick, delay);
  };

  /* ---------- 이메일 버튼 (복사 / Gmail / Outlook / 메일 앱) ---------- */
  const mailActions = (subject = "", mode = "") => {
    const e = S.lab.email, su = encodeURIComponent(subject);
    const form = S.recruiting.formLink;
    return `<div class="mail-actions">
      ${form && mode === "recruit" ? `<a class="btn btn-primary" href="${esc(form)}" target="_blank" rel="noopener">${t("apply")}</a>` : ""}
      <button type="button" class="btn ${form && mode === "recruit" ? "btn-ghost" : "btn-primary"} ${mode === "big" ? "btn-lg" : ""} copy-mail" data-mail="${esc(e)}">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>
        <span>${esc(e)}</span><em>${t("copy")}</em>
      </button>
      <div class="mail-alt">
        <span>${t("openin")}</span>
        <a href="https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(e)}&su=${su}" target="_blank" rel="noopener">Gmail</a>
        <a href="https://outlook.office.com/mail/deeplink/compose?to=${encodeURIComponent(e)}&subject=${su}" target="_blank" rel="noopener">Outlook</a>
        <a href="mailto:${esc(e)}?subject=${su}">${t("mailapp")}</a>
      </div>
    </div>`;
  };
  const toast = msg => { const el = $("#toast"); el.textContent = msg; el.classList.add("show"); clearTimeout(el._h); el._h = setTimeout(() => el.classList.remove("show"), 2200); };
  const copyText = async txt => {
    try { await navigator.clipboard.writeText(txt); return true; }
    catch { const ta = document.createElement("textarea"); ta.value = txt; ta.style.cssText = "position:fixed;opacity:0"; document.body.appendChild(ta); ta.select();
      let ok = false; try { ok = document.execCommand("copy"); } catch {} ta.remove(); return ok; }
  };
  document.addEventListener("click", async ev => {
    const b = ev.target.closest(".copy-mail"); if (!b) return;
    const ok = await copyText(b.dataset.mail);
    const em = b.querySelector("em");
    if (ok) { b.classList.add("copied"); em.textContent = t("copied"); toast(t("toast"));
      setTimeout(() => { b.classList.remove("copied"); em.textContent = t("copy"); }, 2200); }
    else toast(b.dataset.mail);
  });

  /* =========================================================
     RENDER — 언어를 바꿀 때마다 다시 그립니다
     ========================================================= */
  const P = S.professor;
  const R = S.recruiting;
  const NEWS_SHOW = 5;
  let newsOpen = false, pubF = "all", pubQ = "";

  const renderStatic = () => {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach(el => (el.textContent = t(el.dataset.i18n)));
    $$("[data-i18n-html]").forEach(el => (el.innerHTML = t(el.dataset.i18nHtml)));
    $$("[data-i18n-ph]").forEach(el => (el.placeholder = t(el.dataset.i18nPh)));
    $$("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
    $$(".lang-switch button").forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
  };

  const renderHero = () => {
    $("#heroUni").textContent = `${tx(S.lab, "university")} · ${tx(S.lab, "department")}`;
    $("#heroFull").innerHTML = esc(S.lab.full).replace(/\b([A-Z])/g, "<b>$1</b>");
    const hb = $("#heroHiring");
    hb.hidden = !R.open;
    if (R.open) hb.innerHTML = `<span class="dot"></span><b>${t("hero.hiring")}</b><span class="sep"></span>${esc(tx(R, "heroText") || "")}<span class="arrow">→</span>`;
  };

  const renderRecruit = () => {
    $("#recruit").innerHTML = `
      <div class="recruit-card">
        ${R.open ? `<span class="badge-live">${t("recruiting")}</span>` : ""}
        <h3>${esc(tx(R, "title"))}</h3>
        <p>${esc(tx(R, "text"))}</p>
        <p class="en">${esc(tx(R, "sub"))}</p>
        ${mailActions(tx(R, "mailSubject") || t("inquiry"), "recruit")}
      </div>
      <div class="values">
        ${R.values.map(v => `<div class="value">${icon(v.icon)}<div><h4>${esc(tx(v, "title"))}</h4><p>${esc(tx(v, "text"))}</p></div></div>`).join("")}
      </div>`;
  };

  const renderResearch = () => {
    $("#researchGrid").innerHTML = S.research.map((r, i) => `
      <article class="r-card ${rv()}" style="transition-delay:${i * 0.1}s">
        <span class="r-num">0${i + 1}</span>
        ${icon(r.icon)}
        <h3>${esc(tx(r, "title"))}</h3>
        <p>${esc(tx(r, "text"))}</p>
        <div class="tags">${(r.tags || []).map(x => `<span class="tag">${esc(x)}</span>`).join("")}</div>
      </article>`).join("");
    if (!reduce && matchMedia("(hover:hover)").matches) {
      $$(".r-card").forEach(c => {
        c.onmousemove = e => {
          const b = c.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
          c.style.setProperty("--mx", x * 100 + "%"); c.style.setProperty("--my", y * 100 + "%");
          c.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-6px)`;
        };
        c.onmouseleave = () => (c.style.transform = "");
      });
    }
  };

  const renderNews = () => {
    $("#newsList").innerHTML = S.news.map((n, i) => `
      <li class="t-item ${rv()} ${i >= NEWS_SHOW && !newsOpen ? "hidden" : ""}">
        <span class="t-date">${esc(n.date)}</span>
        <div class="t-body"><span class="t-tag ${esc((n.tag || "lab").toLowerCase())}">${esc(t("tag." + (n.tag || "Lab")))}</span><span>${esc(tx(n, "text"))}</span></div>
      </li>`).join("");
    const more = $("#newsMore");
    if (S.news.length <= NEWS_SHOW) { more.style.display = "none"; return; }
    more.textContent = newsOpen ? t("less") : t("more");
    more.onclick = () => {
      newsOpen = !newsOpen;
      const wasFirst = first; first = false; renderNews(); first = wasFirst;
      if (!newsOpen) $("#news").scrollIntoView();
    };
  };

  /* ---------- members ---------- */
  const listItems = arr => (arr || []).map(x => typeof x === "string"
    ? `<li class="simple">${esc(x)}</li>`
    : `<li><span class="p">${esc(per(x.period))}</span><span><b>${esc(tx(x, "role"))}</b><br>${esc(tx(x, "place"))}${(tx(x, "details") || []).map(d => `<span class="d">${esc(d)}</span>`).join("")}</span></li>`).join("");
  const profHTML = () => {
    const linkBtns = Object.entries(P.links || {}).filter(([, v]) => v)
      .map(([k, v]) => `<a href="${esc(v)}" target="_blank" rel="noopener">${{ scholar: "Google Scholar", linkedin: "LinkedIn", cv: "CV" }[k] || k}</a>`).join("");
    const main = ko() && P.nameKo ? P.nameKo : P.name, sub = ko() && P.nameKo ? P.name : (P.nameKo || "");
    return `
    <div class="prof">
      <div>${avatar(P, P.name)}</div>
      <div>
        <h3>${esc(main)}<span class="ko">${esc(sub)}</span></h3>
        <p class="role">${esc(tx(P, "title"))}</p>
        <p class="aff">${esc(tx(P, "affiliation"))}</p>
        <div class="tags">${P.keywords.map(k => `<span class="tag">${esc(k)}</span>`).join("")}</div>
        <p class="bio">${esc(tx(P, "bio"))}</p>
        <div class="prof-links"><a href="mailto:${esc(P.email)}">✉ ${esc(P.email)}</a>${linkBtns}</div>
        <div class="acc">
          <details open><summary>${t("acc.exp")}</summary><ul>${listItems(P.experience)}</ul></details>
          <details><summary>${t("acc.edu")}</summary><ul>${listItems(P.education)}</ul></details>
          ${(P.awards || []).length ? `<details><summary>${t("acc.awards")}</summary><ul>${listItems(P.awards)}</ul></details>` : ""}
        </div>
      </div>
    </div>`;
  };
  const renderGroup = g => {
    if (g === "prof") return profHTML();
    const list = S.members.filter(m => m.group === g);
    if (!list.length) return g === "alumni"
      ? `<div class="empty"><b>${t("empty.alumni.b")}</b>${t("empty.alumni.t")}</div>`
      : `<div class="empty"><b>${esc(t("empty.rec.b", t("g." + g)))}</b>${t("empty.rec.t")} <a href="mailto:${esc(S.lab.email)}">${esc(S.lab.email)}</a></div>`;
    return `<div class="m-grid">${list.map((m, i) => {
      const main = ko() && m.nameKo ? m.nameKo : m.name, sub = ko() && m.nameKo ? m.name : (m.nameKo || "");
      return `
      <div class="m-card" style="animation-delay:${i * 0.07}s">
        ${avatar(m, m.name)}
        <h4>${esc(main)} <span>${esc(sub)}</span></h4>
        <p class="st">${esc(tx(m, "status") || "")}</p>
        ${m.interest ? `<p class="in">${esc(tx(m, "interest"))}</p>` : ""}
      </div>`; }).join("")}</div>`;
  };
  const panel = $("#memberPanel"), ind = $("#tabIndicator");
  const moveInd = btn => { ind.style.left = btn.offsetLeft + "px"; ind.style.width = btn.offsetWidth + "px"; ind.style.top = btn.offsetTop + "px"; ind.style.height = btn.offsetHeight + "px"; };
  const selectTab = btn => {
    $$(".tab").forEach(x => { x.classList.toggle("active", x === btn); x.setAttribute("aria-selected", x === btn); });
    moveInd(btn);
    panel.style.animation = "none"; panel.offsetHeight; panel.style.animation = "";
    panel.innerHTML = renderGroup(btn.dataset.tab);
  };
  $$(".tab").forEach(x => (x.onclick = () => selectTab(x)));
  addEventListener("resize", () => moveInd($(".tab.active")));

  /* ---------- publications (제목·저자·학회명은 영어 유지) ---------- */
  const pubs = [...S.publications].sort((a, b) => b.year - a.year).map((p, i, arr) => ({ ...p, idx: arr.length - i }));
  const renderPubs = () => {
    const q = pubQ.toLowerCase();
    const list = pubs.filter(p => (pubF === "all" || p.type === pubF) &&
      (!q || [p.title, p.authors, p.venue, p.where].join(" ").toLowerCase().includes(q)));
    if (!list.length) { $("#pubList").innerHTML = `<p class="no-result">${t("noresult")}</p>`; return; }
    let html = "", yr = null;
    list.forEach((p, i) => {
      if (p.year !== yr) { yr = p.year; html += `<h3 class="pub-year">${yr}</h3>`; }
      const ttl = p.link ? `<a href="${esc(p.link)}" target="_blank" rel="noopener">${esc(p.title)}</a>` : esc(p.title);
      html += `<article class="pub" style="animation-delay:${Math.min(i, 10) * 0.04}s">
        <span class="pub-idx">[${p.idx}]</span>
        <div><p class="pub-title">${ttl}</p><p class="pub-auth">${bold(p.authors)}</p><p class="pub-where">${esc(p.where)}</p>
        ${p.award ? `<span class="pub-award">🏆 ${esc(tx(p, "award"))}</span>` : ""}</div>
        <span class="venue ${esc(p.type)}">${esc(p.venue)}</span></article>`;
    });
    if (list.some(p => p.authors.replace(/\*\*/g, "").includes("*"))) html += `<p class="pub-note">${t("equal")}</p>`;
    $("#pubList").innerHTML = html;
  };
  $$("#pubFilter .chip").forEach(c => (c.onclick = () => {
    $$("#pubFilter .chip").forEach(x => x.classList.toggle("active", x === c)); pubF = c.dataset.f; renderPubs();
  }));
  $("#pubSearch").oninput = e => { pubQ = e.target.value.trim(); renderPubs(); };

  /* ---------- lab honors (연구실 수상만) ---------- */
  const renderHonors = () => {
    const list = [...(S.honors || [])].sort((a, b) => b.year - a.year);
    $("#honorGrid").innerHTML = list.length
      ? list.map((h, i) => `
        <article class="honor" style="animation-delay:${i * 0.06}s">
          <span class="honor-year">${esc(h.year)}</span>
          <div>
            <h4>${esc(tx(h, "title"))}</h4>
            <p>${esc(tx(h, "org") || "")}${h.note ? ` · ${esc(tx(h, "note"))}` : ""}</p>
            ${h.who ? `<p class="who">${esc(tx(h, "who"))}</p>` : ""}
          </div>
        </article>`).join("")
      : `<div class="empty honor-empty">${icon("trophy")}<b>${t("honors.empty.b")}</b>${t("honors.empty.t")}</div>`;
  };

  /* ---------- teaching ---------- */
  const renderTeaching = () => {
    $("#courseGrid").innerHTML = S.teaching.map((c, i) => `
      <div class="course ${rv()}" style="transition-delay:${i * 0.08}s"><span class="term">${esc(term(c.term))}</span><h4>${esc(tx(c, "course"))}</h4>${ko() && c.courseKo ? `<p class="ko">${esc(c.course)}</p>` : ""}<p>${esc(t(c.level))}</p></div>`).join("");
  };

  /* ---------- contact / footer ---------- */
  const renderContact = () => {
    $("#contactActions").innerHTML = mailActions(t("inquiry"), "big");
    $("#contactList").innerHTML = `
      <li>${icon("pin")}<div><small>${t("c.address")}</small><a href="${esc(S.lab.mapLink)}" target="_blank" rel="noopener">${esc(tx(S.lab, "address"))}</a></div></li>
      <li>${icon("uni")}<div><small>${t("c.aff")}</small>${ko() ? `${esc(tx(S.lab, "university"))} ${esc(tx(S.lab, "department"))}` : `${esc(S.lab.department)}, ${esc(S.lab.university)}`}</div></li>`;
    $("#footerText").textContent = `© ${new Date().getFullYear()} CHIC Lab · ${S.lab.full} · ${tx(S.lab, "university")}`;
  };

  const render = () => {
    renderStatic(); renderHero(); renderRecruit(); renderResearch(); renderNews();
    selectTab($(".tab.active")); renderPubs(); renderHonors(); renderTeaching(); renderContact();
  };

  /* ---------- language switch ---------- */
  $$(".lang-switch button").forEach(b => (b.onclick = () => {
    if (b.dataset.lang === lang) return;
    lang = b.dataset.lang; store.set("chic-lang", lang);
    document.body.classList.add("lang-fade");
    setTimeout(() => { render(); startTyped(150); document.body.classList.remove("lang-fade"); }, 160);
  }));

  render();
  startTyped(1300);
  first = false;

  /* ---------- stats count-up ---------- */
  const counts = {
    pubs: S.publications.length,
    members: S.members.filter(m => m.group !== "alumni").length + 1,
    areas: S.research.length,
    awards: (P.awards || []).length + (S.honors || []).length,
  };
  const countUp = el => {
    const end = counts[el.dataset.count] || 0;
    if (reduce) { el.textContent = end; return; }
    const t0 = performance.now(), dur = 1400;
    const step = now => { const k = Math.min(1, (now - t0) / dur); el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  };

  /* ---------- reveal on scroll ---------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add("in");
    $$("[data-count]", e.target).forEach(countUp);
    if (e.target.dataset.count) countUp(e.target);
    io.unobserve(e.target);
  }), { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach(el => io.observe(el));

  /* ---------- nav: scroll state, progress, active link, mobile ---------- */
  const nav = $("#nav"), prog = $("#progress");
  const onScroll = () => {
    nav.classList.toggle("scrolled", scrollY > 40);
    const h = document.documentElement.scrollHeight - innerHeight;
    prog.style.width = (h > 0 ? (scrollY / h) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const links = $$(".nav-links a[href^='#']");
  const secIO = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id && !a.classList.contains("nav-cta")));
  }), { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach(s => secIO.observe(s));
  const burger = $("#burger"), navLinks = $("#navLinks");
  burger.onclick = () => { const o = navLinks.classList.toggle("open"); burger.setAttribute("aria-expanded", o); };
  links.forEach(a => a.addEventListener("click", () => { navLinks.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));

  /* =========================================================
     HERO: animated circuit board — signals flowing out of a chip
     ========================================================= */
  const cv = $("#circuit"), ctx = cv.getContext("2d");
  const off = document.createElement("canvas"), octx = off.getContext("2d");
  let W, H, DPR, traces = [], mouse = { x: -999, y: -999 }, raf;
  const CELL = 26;
  const DIRS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ri = (a, b) => Math.floor(rnd(a, b + 1));

  function makeTrace(x, y, d) {
    const pts = [[x, y]];
    const segs = ri(2, 4);
    for (let s = 0; s < segs; s++) {
      const len = ri(2, 7) * CELL;
      const [dx, dy] = DIRS[d];
      const k = dx && dy ? 0.7071 : 1;
      x += dx * len * k; y += dy * len * k;
      pts.push([x, y]);
      d = (d + (Math.random() < 0.5 ? 1 : 7)) % 8;   // turn ±45°
      if (s % 2 === 1) d = (d + (Math.random() < 0.5 ? 1 : 7)) % 8;
    }
    const lens = [0];
    for (let i = 1; i < pts.length; i++) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    return { pts, lens, total: lens[lens.length - 1], t: -rnd(0, 1.5), speed: rnd(0.25, 0.6), hue: Math.random() < 0.5 ? "99,102,241" : "34,211,238" };
  }
  function pointAt(tr, s) {
    s = Math.max(0, Math.min(tr.total, s));
    let i = 1; while (i < tr.lens.length - 1 && tr.lens[i] < s) i++;
    const a = tr.pts[i - 1], b = tr.pts[i], seg = tr.lens[i] - tr.lens[i - 1] || 1, k = (s - tr.lens[i - 1]) / seg;
    return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
  }
  function build() {
    DPR = Math.min(devicePixelRatio || 1, 2);
    W = cv.clientWidth; H = cv.clientHeight;
    [cv, off].forEach(c => { c.width = W * DPR; c.height = H * DPR; });
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0); octx.setTransform(DPR, 0, 0, DPR, 0, 0);
    traces = [];
    // central chip (behind the title)
    const cw = Math.min(W * 0.62, 620), ch = Math.min(H * 0.46, 330), cx = W / 2 - cw / 2, cy = H / 2 - ch / 2 - 10;
    const pins = Math.max(6, Math.floor(cw / 46));
    for (let i = 0; i < pins; i++) {
      const px = cx + (i + 0.5) * (cw / pins);
      traces.push(makeTrace(px, cy, Math.random() < 0.5 ? 6 : (Math.random() < 0.5 ? 5 : 7)));
      traces.push(makeTrace(px, cy + ch, Math.random() < 0.5 ? 2 : (Math.random() < 0.5 ? 1 : 3)));
    }
    const vp = Math.max(3, Math.floor(ch / 46));
    for (let i = 0; i < vp; i++) {
      const py = cy + (i + 0.5) * (ch / vp);
      traces.push(makeTrace(cx, py, 4)); traces.push(makeTrace(cx + cw, py, 0));
    }
    // ambient random traces
    const n = Math.floor((W * H) / 52000);
    for (let i = 0; i < n; i++) traces.push(makeTrace(ri(0, W / CELL) * CELL, ri(0, H / CELL) * CELL, ri(0, 7)));

    // static layer
    octx.clearRect(0, 0, W, H);
    octx.strokeStyle = "rgba(255,255,255,.035)"; octx.lineWidth = 1;   // dot grid
    octx.fillStyle = "rgba(255,255,255,.07)";
    for (let x = 0; x < W; x += CELL) for (let y = 0; y < H; y += CELL) octx.fillRect(x, y, 1, 1);
    traces.forEach(tr => {
      octx.beginPath(); tr.pts.forEach(([x, y], i) => (i ? octx.lineTo(x, y) : octx.moveTo(x, y)));
      octx.strokeStyle = "rgba(129,140,248,.16)"; octx.lineWidth = 1.4; octx.stroke();
      const [ex, ey] = tr.pts[tr.pts.length - 1];
      octx.beginPath(); octx.arc(ex, ey, 2.6, 0, 7); octx.strokeStyle = "rgba(129,140,248,.35)"; octx.stroke();
    });
    // chip outline
    octx.strokeStyle = "rgba(165,180,252,.18)"; octx.lineWidth = 1.5;
    octx.beginPath(); octx.roundRect ? octx.roundRect(cx, cy, cw, ch, 18) : octx.rect(cx, cy, cw, ch); octx.stroke();
    octx.strokeStyle = "rgba(165,180,252,.08)";
    octx.beginPath(); octx.roundRect ? octx.roundRect(cx + 14, cy + 14, cw - 28, ch - 28, 12) : octx.rect(cx + 14, cy + 14, cw - 28, ch - 28); octx.stroke();
  }
  function frame() {
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(off, 0, 0, W, H);
    // mouse spotlight
    if (mouse.x > 0) {
      const g = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 220);
      g.addColorStop(0, "rgba(99,102,241,.18)"); g.addColorStop(1, "rgba(99,102,241,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    ctx.globalCompositeOperation = "lighter";
    traces.forEach(tr => {
      tr.t += tr.speed / 60;
      if (tr.t > 1.25) { tr.t = -rnd(0.2, 1.6); tr.speed = rnd(0.25, 0.6); }
      if (tr.t < 0) return;
      const head = tr.t * tr.total, tail = 70;
      for (let i = 0; i < 14; i++) {
        const s = head - (i / 14) * tail; if (s < 0 || s > tr.total) continue;
        const [x, y] = pointAt(tr, s), a = (1 - i / 14);
        ctx.fillStyle = `rgba(${tr.hue},${a * 0.9})`;
        ctx.beginPath(); ctx.arc(x, y, 2.2 * a + 0.4, 0, 7); ctx.fill();
      }
      if (head <= tr.total) {
        const [x, y] = pointAt(tr, head);
        const g = ctx.createRadialGradient(x, y, 0, x, y, 12);
        g.addColorStop(0, `rgba(${tr.hue},.55)`); g.addColorStop(1, `rgba(${tr.hue},0)`);
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 12, 0, 7); ctx.fill();
      } else if (tr.t < 1.1) {           // end pad flash
        const [ex, ey] = tr.pts[tr.pts.length - 1], a = 1 - (tr.t - (1)) / 0.1;
        ctx.fillStyle = `rgba(${tr.hue},${Math.max(0, a) * 0.8})`; ctx.beginPath(); ctx.arc(ex, ey, 3.5, 0, 7); ctx.fill();
      }
    });
    ctx.globalCompositeOperation = "source-over";
    raf = requestAnimationFrame(frame);
  }
  build();
  if (reduce) ctx.drawImage(off, 0, 0, W, H);
  else {
    frame();
    // pause when hero not visible (saves battery)
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!raf) frame(); } else { cancelAnimationFrame(raf); raf = null; } }).observe(cv);
  }
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(() => { build(); if (reduce) ctx.drawImage(off, 0, 0, W, H); }, 150); });
  const hero = $(".hero");
  hero.addEventListener("mousemove", e => { const b = cv.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; });
  hero.addEventListener("mouseleave", () => (mouse.x = -999));
})();
