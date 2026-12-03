/* 269 ICE — v3 interactions */
(() => {
  const WA = "2348143096341";
  const wa = (msg) => `https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  /* ================= products (The Vault) ================= */
  const P = [
    { n: "Iced Cuban Link", f: "chains", img: "assets/VVS-Cuban-Chains.jpg", v: "Prong-set, fully flooded.", b: "Signature" },
    { n: "Tennis Chain", f: "chains", img: "assets/ig/tennis-chain.jpg", v: "One row. All eyes." },
    { n: "Custom Name Pendant", f: "pendants", img: "assets/ig/name-pendant.jpg", v: "Your name, in ice.", b: "Custom" },
    { n: "Clover Statement Rings", f: "rings", img: "assets/VVS-Rings.jpg", v: "Pink & blue, haloed." },
    { n: "Halo Studs", f: "earrings", img: "assets/stock/halo-studs.jpg", v: "Small piece, loud shine." },
    { n: "Heart Tennis Bracelet", f: "bracelets", img: "assets/ig/heart-tennis.jpg", v: "Hearts, all the way round." },
    { n: "Fully Iced Watch", f: "watches", img: "assets/VVS-WATCHES.webp", v: "Look at it, not the time." },
    { n: "Iced Cross", f: "pendants", img: "assets/ig/cross-pendant.jpg", v: "Boxed & blessed." },
    { n: "Gold Rope Chain", f: "chains", img: "assets/ig/rope-chain.jpg", v: "Twisted & timeless." },
    { n: "Iced Square Ring", f: "rings", img: "assets/ig/iced-ring.jpg", v: "Pinky-ring energy." },
    { n: "Diamond Tennis Bracelet", f: "bracelets", img: "assets/stock/diamond-bracelet.jpg", v: "Clean line of light." },
    { n: "Iced G-Style Watch", f: "watches", img: "assets/ig/iced-watches.jpg", v: "Yellow, blue, red, white.", b: "Colourways" },
    { n: "Layered Tennis Stack", f: "chains", img: "assets/ig/layered-tennis.jpg", v: "Why stop at one?" },
    { n: "Iced Padlock Link", f: "chains", img: "assets/ig/padlock-link.jpg", v: "Locked in." },
    { n: "Gold Cuban Set", f: "chains", img: "assets/stock/gold-cuban-set.jpg", v: "Chain + bracelet, matched." },
    { n: "Silver Cuban Chain", f: "chains", img: "assets/stock/silver-chain-tee.jpg", v: "Everyday weight." },
    { n: "Cross on Tennis", f: "pendants", img: "assets/ig/cross-tennis.jpg", v: "Faith, but flooded." },
    { n: "Iced Dog Tag", f: "pendants", img: "assets/ig/dog-tag.jpg", v: "Seen from a mile." },
    { n: "Gold Pendant", f: "pendants", img: "assets/stock/gold-pendant-tee.jpg", v: "Quiet, but gold." },
    { n: "Dainty Charms", f: "pendants", img: "assets/ig/dainty-pendants.jpg", v: "Love, heart, crown, clover." },
    { n: "Halo Ring", f: "rings", img: "assets/stock/halo-ring.jpg", v: "Centre stone, full halo." },
    { n: "Gold Bands", f: "rings", img: "assets/stock/gold-bands.jpg", v: "Clean and classic." },
    { n: "Round Brilliant Studs", f: "earrings", img: "assets/ig/stud-box.jpg", v: "The everyday flex." },
    { n: "The Stud Wall", f: "earrings", img: "assets/ig/studs-board.jpg", v: "Every shape, every size.", b: "All shapes" },
    { n: "Iced Earrings", f: "earrings", img: "assets/VVS-Earrings.jpg", v: "Stacked & stunning." },
    { n: "Infinity Link Bracelet", f: "bracelets", img: "assets/ig/infinity-bracelet.jpg", v: "Loops forever." },
    { n: "Clover Bracelet", f: "bracelets", img: "assets/ig/clover-bracelet.jpg", v: "Lucky, but iced." },
    { n: "Iced Bracelets", f: "bracelets", img: "assets/VVS-Bracelets.jpg", v: "Bold, sculptural." },
    { n: "Steel Classic", f: "watches", img: "assets/stock/steel-watch.jpg", v: "Clean steel, ready to ice." },
  ];
  const LABEL = { chains: "Chain", pendants: "Pendant", rings: "Ring", earrings: "Earrings", bracelets: "Bracelet", watches: "Watch" };
  const CAP = 12;

  const grid = $("#grid");
  grid.innerHTML = P.map((p) => `
    <a class="item" data-f="${p.f}" target="_blank" rel="noopener"
       href="${wa(`Hey 269 ICE! 💎 I'm interested in the ${p.n}. What options do you have?`)}">
      <div class="item__img">
        <img src="${p.img}" alt="${p.n}" loading="lazy" />
        ${p.b ? `<span class="item__tag">${p.b}</span>` : ""}
      </div>
      <div class="item__row"><span class="item__name">${p.n}</span><span class="item__form">${LABEL[p.f]}</span></div>
      <p class="item__vibe">${p.v}</p>
      <span class="item__ask">Ask on WhatsApp ↗</span>
    </a>`).join("");
  const items = $$(".item", grid);
  const moreBtn = $("#more");
  let filter = "all", expanded = false;

  const applyFilter = (animate) => {
    let shown = [];
    items.forEach((el) => {
      const match = filter === "all" || el.dataset.f === filter;
      el.classList.toggle("is-out", !match);
      if (match) shown.push(el);
    });
    const capped = filter === "all" && !expanded;
    shown.forEach((el, i) => el.classList.toggle("is-capped", capped && i >= CAP));
    moreBtn.parentElement.hidden = !capped;
    if (animate && hasGSAP && !reduce) {
      const vis = shown.filter((el) => !el.classList.contains("is-capped"));
      gsap.fromTo(vis, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .7, stagger: .035, ease: "power3.out", clearProps: "all" });
    }
    if (hasGSAP) ScrollTrigger.refresh();
  };
  $$(".filter").forEach((b) => {
    const f = b.dataset.f;
    b.querySelector("sup").textContent = f === "all" ? P.length : P.filter((p) => p.f === f).length;
    b.addEventListener("click", () => {
      filter = f;
      $$(".filter").forEach((x) => { x.classList.toggle("is-active", x === b); x.setAttribute("aria-selected", x === b); });
      applyFilter(true);
    });
  });
  moreBtn.addEventListener("click", () => { expanded = true; applyFilter(true); });
  applyFilter(false);

  /* ================= drip links ================= */
  $$("[data-wa]").forEach((a) => {
    a.href = wa(`Hey 269 ICE! 💎 Show me what you've got in ${a.dataset.wa}.`);
    a.target = "_blank"; a.rel = "noopener";
  });

  /* ================= hero 3D carousel ================= */
  const stage = $("#stage"), car = $("#carousel"), cards = $$(".c-card", car);
  const N = cards.length;
  let R = 360, angle = 0, vel = 0, tiltX = 0, tiltY = 0, tx = 0, ty = 0;
  const BASE = reduce ? 0 : 0.09;
  const sizeCarousel = () => {
    const w = stage.clientWidth;
    const cw = w < 520 ? 140 : w < 760 ? 175 : 235;
    const ch = Math.round(cw * 1.38);
    stage.style.setProperty("--cw", cw + "px");
    stage.style.setProperty("--ch", ch + "px");
    car.style.setProperty("--cw", cw + "px");
    R = Math.round((cw / 2) / Math.tan(Math.PI / N) * 1.12);
  };
  sizeCarousel(); addEventListener("resize", sizeCarousel);

  let dragging = false, lastX = 0;
  stage.addEventListener("pointerdown", (e) => { dragging = true; lastX = e.clientX; stage.setPointerCapture(e.pointerId); });
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    tx = ((e.clientX - r.left) / r.width - .5) * 10;
    ty = ((e.clientY - r.top) / r.height - .5) * -8;
    if (!dragging) return;
    const dx = e.clientX - lastX; lastX = e.clientX;
    vel = dx * 0.18; angle += dx * 0.25;
  });
  const endDrag = () => { dragging = false; };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);
  stage.addEventListener("pointerleave", () => { tx = 0; ty = 0; });

  let heroVisible = true;
  if ("IntersectionObserver" in window) new IntersectionObserver(([e]) => { heroVisible = e.isIntersecting; }).observe(stage);
  const step = 360 / N;
  const renderCarousel = () => {
    if (heroVisible) {
      if (!dragging) { vel += (BASE - vel) * 0.04; angle += vel; }
      tiltX += (tx - tiltX) * 0.06; tiltY += (ty - tiltY) * 0.06;
      car.style.transform = `rotateX(${-7 + tiltY}deg) rotateY(${tiltX}deg)`;
      for (let i = 0; i < N; i++) {
        const a = angle + i * step;
        const c = Math.cos(a * Math.PI / 180);           // 1 = facing us
        const lum = 0.22 + 0.78 * Math.pow((c + 1) / 2, 1.6);
        const card = cards[i];
        card.style.transform = `rotateY(${a}deg) translateZ(${R}px)`;
        card.style.filter = `brightness(${lum.toFixed(3)}) saturate(${(0.6 + 0.4 * lum).toFixed(3)})`;
      }
    }
    requestAnimationFrame(renderCarousel);
  };
  renderCarousel();

  /* ================= manifesto word light-up ================= */
  const mt = $("#manifestoText");
  mt.innerHTML = mt.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");
  const words = $$(".w", mt);
  const lightWords = () => {
    const r = mt.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3)));
    const n = Math.round(p * words.length);
    words.forEach((w, i) => w.classList.toggle("on", i < n));
  };
  if (reduce) words.forEach((w) => w.classList.add("on"));
  else { addEventListener("scroll", lightWords, { passive: true }); lightWords(); }

  /* ================= drip: pinned horizontal scroll ================= */
  if (hasGSAP) {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 961px)", () => {
      const track = $("#dripTrack"), now = $("#dripNow");
      const dist = () => Math.max(0, track.scrollWidth - innerWidth);
      const tw = gsap.to(track, {
        x: () => -dist(), ease: "none",
        scrollTrigger: {
          trigger: ".drip", pin: true, start: "top top",
          end: () => "+=" + dist(), scrub: 0.7, invalidateOnRefresh: true,
          onUpdate: (self) => { now.textContent = String(Math.min(6, 1 + Math.floor(self.progress * 5.999))).padStart(2, "0"); },
        },
      });
      return () => tw.kill();
    });
  }

  /* ================= custom name pendant ================= */
  const input = $("#nameInput"), nameEl = $("#pendantName"), pendant = $(".pendant"), send = $("#namerSend");
  let finish = "ice";
  const fit = () => {
    nameEl.style.fontSize = "";
    const max = pendant.clientWidth * 0.86, w = nameEl.scrollWidth;
    if (w > max) nameEl.style.fontSize = parseFloat(getComputedStyle(nameEl).fontSize) * max / w + "px";
  };
  const update = () => {
    const v = (input.value || "").trim().toUpperCase() || "ICY";
    nameEl.textContent = v; fit();
    const fn = { ice: "iced", gold: "gold", rose: "rose gold" }[finish];
    send.href = wa(`Hey 269 ICE! 💎 I want a custom name pendant that says "${v}" in a ${fn} finish. Can we make it happen?`);
  };
  input.addEventListener("input", update);
  $("#namer").addEventListener("submit", (e) => { e.preventDefault(); window.open(send.href, "_blank", "noopener"); });
  $$(".opt").forEach((o) => o.addEventListener("click", () => {
    finish = o.dataset.finish; pendant.dataset.finish = finish;
    $$(".opt").forEach((x) => { x.classList.toggle("is-active", x === o); x.setAttribute("aria-checked", x === o); });
    update();
  }));
  const glints = $("#glints");
  for (let i = 0; i < 5; i++) {
    const g = document.createElement("i"); g.className = "glint";
    g.style.cssText = `left:${22 + Math.random() * 56}%;top:${48 + Math.random() * 18}%;animation-delay:${Math.random() * 3}s`;
    glints.appendChild(g);
  }
  addEventListener("resize", fit);
  if (document.fonts) document.fonts.ready.then(fit);
  update();

  /* ================= materials accordion ================= */
  const mats = $$(".mat");
  const openMat = (m) => mats.forEach((x) => x.classList.toggle("is-open", x === m));
  mats.forEach((m) => {
    if (fine) m.addEventListener("mouseenter", () => openMat(m));
    m.addEventListener("click", () => openMat(m));
    m.addEventListener("focus", () => openMat(m));
    m.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openMat(m); } });
  });

  /* ================= nav ================= */
  const nav = $("#nav"), burger = $("#burger");
  const setNav = (o) => { nav.classList.toggle("is-open", o); burger.setAttribute("aria-expanded", o); burger.setAttribute("aria-label", o ? "Close menu" : "Open menu"); document.body.style.overflow = o ? "hidden" : ""; };
  burger.addEventListener("click", () => setNav(!nav.classList.contains("is-open")));
  $$(".nav__links a").forEach((a) => a.addEventListener("click", () => setNav(false)));
  addEventListener("keydown", (e) => e.key === "Escape" && setNav(false));
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY;
    nav.classList.toggle("is-scrolled", y > 40);
    nav.classList.toggle("is-hidden", y > lastY && y > 500 && !nav.classList.contains("is-open"));
    lastY = y;
  }, { passive: true });
  $("#year").textContent = new Date().getFullYear();

  /* ================= reveal ================= */
  const rvTargets = [".head", ".custom__copy", ".pendant", ".mats", ".pull", ".steps li", ".faq__list", ".final__inner", ".item"];
  const rvEls = $$(rvTargets.join(","));
  rvEls.forEach((el) => el.classList.add("rv"));
  if ("IntersectionObserver" in window && !reduce) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const sibs = [...e.target.parentElement.children].filter((c) => c.classList.contains("rv"));
      e.target.style.transitionDelay = `${Math.min(sibs.indexOf(e.target), 6) * 70}ms`;
      e.target.classList.add("in"); io.unobserve(e.target);
    }), { threshold: 0.1, rootMargin: "0px 0px -40px 0px" });
    rvEls.forEach((el) => io.observe(el));
  } else rvEls.forEach((el) => el.classList.add("in"));

  /* ================= intro + parallax ================= */
  if (hasGSAP && !reduce) {
    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.from(".hero__title .ln > span", { yPercent: 110, duration: 1.4, stagger: 0.1 })
      .from(".hero__label, .hero__sub, .hero__actions, .hero__meta", { y: 20, opacity: 0, duration: 1.1, stagger: 0.08 }, "-=1.1")
      .from(".hero__stage", { opacity: 0, scale: 0.9, duration: 1.8 }, "-=1.4")
      .from(".nav", { opacity: 0, duration: 1 }, "-=1.6");
    gsap.to(".final__bg", { yPercent: 10, ease: "none", scrollTrigger: { trigger: ".final", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".mp--1", { y: -80, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top bottom", end: "bottom top", scrub: true } });
    gsap.to(".mp--2", { y: 80, ease: "none", scrollTrigger: { trigger: ".manifesto", start: "top bottom", end: "bottom top", scrub: true } });
    addEventListener("load", () => ScrollTrigger.refresh());
  }

  /* ================= cursor ================= */
  if (fine && !reduce) {
    const cur = $(".cursor"), label = $(".cursor__label");
    let x = innerWidth / 2, y = innerHeight / 2, cx = x, cy = y;
    addEventListener("pointermove", (e) => { x = e.clientX; y = e.clientY; cur.classList.add("is-on"); }, { passive: true });
    document.addEventListener("pointerleave", () => cur.classList.remove("is-on"));
    const set = (cls, text) => { cur.classList.remove("is-link", "is-view"); if (cls) cur.classList.add(cls); if (text) label.textContent = text; };
    document.addEventListener("pointerover", (e) => {
      const t = e.target;
      if (t.closest(".hero__stage")) set("is-view", "Drag");
      else if (t.closest(".item, .pm")) set("is-view", "View");
      else if (t.closest(".mat:not(.is-open)")) set("is-view", "Open");
      else if (t.closest("a, button, input, .mat")) set("is-link");
      else set(null);
    });
    (function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      cur.style.transform = `translate(${cx}px, ${cy}px)`;
      requestAnimationFrame(loop);
    })();
  }
})();
