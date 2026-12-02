(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const SITE = window.SITE || {};
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const body = document.body;

  /* ---------- toast ---------- */
  const toastEl = $("#toast");
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-on");
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove("is-on"), 2600);
  }

  /* ================================================================
     ENVELOPE INTRO
     ================================================================ */
  const intro = $("#intro");
  const envelope = $("#envelope");
  const audio = $("#music");
  const musicBtn = $("#musicBtn");
  let opened = false;

  function openInvite() {
    if (opened) return;
    opened = true;
    envelope.classList.add("is-open");
    playMusic(); // inside the tap gesture, so browsers allow it
    const wait = reduceMotion ? 0 : 1500;
    setTimeout(() => {
      intro.classList.add("is-gone");
      body.classList.remove("is-locked");
      body.classList.add("is-open");
      revealHeroStagger();
      setTimeout(() => intro.remove(), 900);
    }, wait);
  }
  envelope.addEventListener("click", openInvite);
  // Keyboard users / screen readers: Escape also opens
  document.addEventListener("keydown", e => { if (!opened && e.key === "Escape") openInvite(); });
  envelope.focus({ preventScroll: true });

  /* ================================================================
     MUSIC
     ================================================================ */
  function setMusicUI(on) {
    musicBtn.setAttribute("aria-pressed", on ? "true" : "false");
    musicBtn.setAttribute("aria-label", on ? "Pause music" : "Play music");
  }
  function playMusic() {
    audio.volume = 0;
    const p = audio.play();
    if (p && p.then) {
      p.then(() => { setMusicUI(true); fadeVolume(0.55); }).catch(() => setMusicUI(false));
    }
  }
  function fadeVolume(to) {
    const from = audio.volume, t0 = performance.now(), dur = 1800;
    const step = now => {
      const k = Math.min(1, Math.max(0, (now - t0) / dur));
      audio.volume = Math.min(1, Math.max(0, from + (to - from) * k));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  musicBtn.addEventListener("click", () => {
    if (audio.paused) playMusic();
    else { audio.pause(); setMusicUI(false); }
  });

  /* ================================================================
     AUTO-SCROLL
     ================================================================ */
  const scrollBtn = $("#scrollBtn");
  const scrollBadge = $("#scrollBadge");
  const SPEEDS = [0, 40, 80, 140]; // px per second
  let speedIdx = 0, scrollRaf = 0, lastT = 0, carry = 0;
  function setSpeed(i) {
    speedIdx = i;
    const on = SPEEDS[i] > 0;
    scrollBtn.classList.toggle("is-on", on);
    scrollBadge.hidden = !on;
    scrollBadge.textContent = i + "×";
    scrollBtn.setAttribute("aria-label", on ? `Auto-scroll: speed ${i}. Tap to change.` : "Auto-scroll: off. Tap to start.");
    cancelAnimationFrame(scrollRaf);
    if (on) {
      document.documentElement.style.scrollBehavior = "auto";
      lastT = performance.now(); carry = 0;
      scrollRaf = requestAnimationFrame(autoStep);
    } else {
      document.documentElement.style.scrollBehavior = "";
    }
  }
  function autoStep(now) {
    const dt = Math.min(64, now - lastT); lastT = now;
    carry += SPEEDS[speedIdx] * dt / 1000;
    const px = Math.floor(carry);
    if (px >= 1) { window.scrollBy(0, px); carry -= px; }
    const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
    if (atEnd) { setSpeed(0); toast("You’ve reached the end ✦"); return; }
    scrollRaf = requestAnimationFrame(autoStep);
  }
  scrollBtn.addEventListener("click", () => {
    const next = (speedIdx + 1) % SPEEDS.length;
    setSpeed(next);
    toast(next ? `Auto-scroll · speed ${next}` : "Auto-scroll off");
  });
  const stopAuto = () => { if (speedIdx) setSpeed(0); };

  // Tuck the floating buttons away while reading (scrolling down) so they never cover text;
  // bring them back on any upward scroll, near the top, or while auto-scroll is running.
  const controls = $(".controls");
  let lastY = scrollY;
  addEventListener("scroll", () => {
    const y = scrollY, dy = y - lastY;
    if (Math.abs(dy) < 6) return;
    const tuck = dy > 0 && y > 200 && !speedIdx;
    controls.classList.toggle("is-tucked", tuck);
    lastY = y;
  }, { passive: true });
  window.addEventListener("wheel", stopAuto, { passive: true });
  window.addEventListener("touchstart", e => { if (!e.target.closest(".controls")) stopAuto(); }, { passive: true });
  window.addEventListener("keydown", e => { if (["ArrowUp","ArrowDown","PageUp","PageDown","Home","End"," "].includes(e.key)) stopAuto(); });

  /* ================================================================
     ANIMATED WATER BACKGROUND
     ================================================================ */
  (function water() {
    const c = $("#water");
    const ctx = c.getContext("2d");
    const SCALE = 0.35; // draw at low res; CSS scales it up softly
    let w, h, t = 0, last = 0, raf;
    const ripples = [];
    function size() {
      w = c.width = Math.max(1, Math.round(innerWidth * SCALE));
      h = c.height = Math.max(1, Math.round(innerHeight * SCALE));
    }
    size();
    addEventListener("resize", size);
    const bands = [
      { y: .18, a: 10, f: .012, s: .35, col: "rgba(255,255,255,.55)", th: 26 },
      { y: .38, a: 14, f: .009, s: -.25, col: "rgba(250,226,160,.4)", th: 34 },
      { y: .58, a: 12, f: .014, s: .3, col: "rgba(255,255,255,.4)", th: 22 },
      { y: .78, a: 16, f: .008, s: -.2, col: "rgba(240,196,212,.38)", th: 40 },
      { y: .95, a: 10, f: .011, s: .4, col: "rgba(255,255,255,.35)", th: 24 }
    ];
    function draw() {
      const g = ctx.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#f9f0f1"); g.addColorStop(.5, "#f5e8ec"); g.addColorStop(1, "#f9f0f1");
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      ctx.lineCap = "round";
      for (const b of bands) {
        ctx.beginPath();
        const base = b.y * h;
        for (let x = -10; x <= w + 10; x += 6) {
          const y = base + Math.sin(x * b.f + t * b.s) * b.a * SCALE * 2 + Math.sin(x * b.f * 2.3 - t * b.s * 1.7) * b.a * SCALE;
          x === -10 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        }
        ctx.strokeStyle = b.col; ctx.lineWidth = b.th * SCALE; ctx.filter = "blur(4px)";
        ctx.stroke();
      }
      ctx.filter = "none";
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i]; r.r += 1.4; r.a -= .012;
        if (r.a <= 0) { ripples.splice(i, 1); continue; }
        ctx.beginPath(); ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(255,255,255,${r.a})`; ctx.lineWidth = 2; ctx.stroke();
      }
    }
    function loop(now) {
      raf = requestAnimationFrame(loop);
      if (now - last < 33) return; // ~30fps is plenty
      last = now; t += .033;
      draw();
    }
    if (reduceMotion) draw(); else raf = requestAnimationFrame(loop);
    document.addEventListener("visibilitychange", () => {
      if (reduceMotion) return;
      if (document.hidden) cancelAnimationFrame(raf); else raf = requestAnimationFrame(loop);
    });
    addEventListener("pointerdown", e => {
      if (reduceMotion) return;
      ripples.push({ x: e.clientX * SCALE, y: e.clientY * SCALE, r: 2, a: .7 });
    }, { passive: true });
  })();

  /* ================================================================
     REVEAL ON SCROLL
     ================================================================ */
  function revealHeroStagger() {
    $$(".hero .reveal").forEach((el, i) => { el.style.setProperty("--d", (i * 0.12) + "s"); el.classList.add("is-in"); });
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target;
      // stagger siblings that enter together
      const sibs = $$(".reveal:not(.is-in)", el.parentElement);
      const idx = Math.max(0, sibs.indexOf(el));
      el.style.setProperty("--d", Math.min(idx, 4) * 0.08 + "s");
      el.classList.add("is-in");
      io.unobserve(el);
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  $$(".reveal").forEach(el => { if (!el.closest(".hero")) io.observe(el); });

  /* ================================================================
     LETTER UNFOLD
     ================================================================ */
  const letter = $("#letter");
  const letterHint = $("#letterHint");
  function unfold(open) {
    letter.classList.toggle("is-folded", !open);
    letter.setAttribute("aria-expanded", open ? "true" : "false");
    letter.setAttribute("aria-label", open ? "Letter from Shalin and Isha. Tap to fold." : "Letter from Shalin and Isha. Tap to unfold.");
    letterHint.textContent = open ? "Tap the letter to fold it" : "Tap the letter to unfold it";
  }
  letter.addEventListener("click", () => unfold(letter.classList.contains("is-folded")));
  // Unfold by itself the first time it is well in view
  new IntersectionObserver((ents, obs) => {
    ents.forEach(en => { if (en.isIntersecting) { setTimeout(() => unfold(true), 500); obs.disconnect(); } });
  }, { threshold: 0.6 }).observe(letter);

  /* ================================================================
     SCRATCH TO REVEAL + GLITTER
     ================================================================ */
  (function scratchCard() {
    const wrap = $("#scratch");
    const cv = $("#scratchCanvas");
    const gl = $("#glitter");
    const ctx = cv.getContext("2d");
    const gctx = gl.getContext("2d");
    const hint = $("#scratchHint");
    const btn = $("#revealBtn");
    let dpr = 1, W = 0, H = 0, revealed = false, drawing = false, lastP = null, moves = 0;
    const parts = [];
    let partRaf = 0;

    function paintCover() {
      const r = wrap.getBoundingClientRect();
      dpr = Math.min(2, devicePixelRatio || 1);
      W = r.width; H = r.height;
      for (const c of [cv, gl]) { c.width = W * dpr; c.height = H * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (revealed) return;
      // silver-blue foil
      const g = ctx.createLinearGradient(0, 0, W, H);
      g.addColorStop(0, "#a97c2f"); g.addColorStop(.35, "#e3c77f"); g.addColorStop(.5, "#fbf0cf");
      g.addColorStop(.65, "#d4b061"); g.addColorStop(1, "#9c7029");
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
      // foil sparkle specks
      for (let i = 0; i < 260; i++) {
        ctx.fillStyle = `rgba(255,255,255,${Math.random() * .7})`;
        const s = Math.random() * 1.6 + .3;
        ctx.fillRect(Math.random() * W, Math.random() * H, s, s);
      }
      // label
      ctx.fillStyle = "#6a0a30";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.font = `400 ${Math.round(W / 9)}px "Great Vibes", cursive`;
      ctx.fillText("A date to remember", W / 2, H / 2 - 8);
      ctx.font = `600 16px "DM Sans", sans-serif`;
      ctx.fillText("✦  SCRATCH HERE  ✦", W / 2, H / 2 + W / 10);
    }
    // wait for fonts so the label renders in the script face
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(paintCover);
    addEventListener("resize", () => { if (!revealed) paintCover(); });

    function pos(e) {
      const r = cv.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    }
    function scratchAt(p) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.lineWidth = 42;
      ctx.beginPath();
      if (lastP) ctx.moveTo(lastP.x, lastP.y); else ctx.moveTo(p.x - .1, p.y);
      ctx.lineTo(p.x, p.y); ctx.stroke();
      lastP = p;
      spawn(p.x, p.y, 3);
      if (++moves % 12 === 0) checkCleared();
    }
    function checkCleared() {
      const step = 8;
      const data = ctx.getImageData(0, 0, cv.width, cv.height).data;
      let clear = 0, total = 0;
      for (let y = 0; y < cv.height; y += step * dpr) {
        for (let x = 0; x < cv.width; x += step * dpr) {
          total++;
          if (data[((y | 0) * cv.width + (x | 0)) * 4 + 3] < 40) clear++;
        }
      }
      if (clear / total > 0.45) reveal();
    }
    function reveal() {
      if (revealed) return;
      revealed = true;
      wrap.classList.add("is-revealed");
      hint.textContent = "Saved in your heart ✦";
      btn.hidden = true;
      for (let i = 0; i < 90; i++) spawn(W / 2 + (Math.random() - .5) * W * .6, H / 2 + (Math.random() - .5) * H * .4, 1, true);
      if (navigator.vibrate) navigator.vibrate(18);
    }
    cv.addEventListener("pointerdown", e => { if (revealed) return; drawing = true; lastP = null; try { cv.setPointerCapture(e.pointerId); } catch (_) {} scratchAt(pos(e)); });
    cv.addEventListener("pointermove", e => { if (drawing) scratchAt(pos(e)); });
    const end = () => { drawing = false; lastP = null; };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    btn.addEventListener("click", reveal);

    // glitter particles
    const COLORS = ["#f3dfa8", "#ffffff", "#d4b36a", "#e9a3bb", "#c0185a"];
    function spawn(x, y, n, burst) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2, sp = burst ? 1.5 + Math.random() * 4 : .4 + Math.random() * 1.2;
        parts.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - (burst ? 1.5 : .3), life: 1, s: 1 + Math.random() * 2.4,
          c: COLORS[(Math.random() * COLORS.length) | 0], rot: Math.random() * 6, star: Math.random() < .35 });
      }
      if (!partRaf) partRaf = requestAnimationFrame(tickParts);
    }
    function star(c, x, y, r) {
      c.beginPath();
      for (let i = 0; i < 8; i++) { const rr = i % 2 ? r * .4 : r; const a = i * Math.PI / 4; c.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); }
      c.closePath(); c.fill();
    }
    function tickParts() {
      gctx.clearRect(0, 0, W, H);
      for (let i = parts.length - 1; i >= 0; i--) {
        const p = parts[i];
        p.x += p.vx; p.y += p.vy; p.vy += .06; p.vx *= .985; p.life -= .016;
        if (p.life <= 0) { parts.splice(i, 1); continue; }
        gctx.globalAlpha = Math.min(1, p.life * 1.5);
        gctx.fillStyle = p.c;
        if (p.star) star(gctx, p.x, p.y, p.s * 2.2); else gctx.fillRect(p.x, p.y, p.s, p.s);
      }
      gctx.globalAlpha = 1;
      partRaf = parts.length ? requestAnimationFrame(tickParts) : 0;
      if (!parts.length) gctx.clearRect(0, 0, W, H);
    }
  })();

  /* ================================================================
     ADD TO CALENDAR
     ================================================================ */
  // One button adds every event (each with its own time and reminders
  // 1 day and 45 minutes before) to the phone's own calendar app.
  const ICON_BELL = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>';
  const fmtTime = t => { let [h, m] = t.slice(11).split(":").map(Number); const ap = h >= 12 ? "pm" : "am"; h = h % 12 || 12; return h + ":" + String(m).padStart(2, "0") + " " + ap; };
  const EVENTS = SITE.EVENTS || [];
  // each event shows its own start – end time
  $$("[data-ev]").forEach(host => {
    const ev = EVENTS.find(e => e.id === host.dataset.ev);
    if (!ev) return;
    const range = document.createElement("p");
    range.className = "ev-range";
    range.textContent = fmtTime(ev.start) + (ev.onwards ? " onwards" : " – " + fmtTime(ev.end));
    (host.matches("li") ? host.querySelector(":scope > div") : host).append(range);
  });
  const allBox = $("#remindAll");
  if (allBox && EVENTS.length) {
    // iPhone / iPad / Mac Safari: the .ics opens straight in Apple Calendar ("Add All"),
    // reminders included. Everyone else: one tap adds the whole schedule to Google
    // Calendar as a calendar of its own (it also updates itself if anything changes),
    // with the file kept as a fallback for Samsung / Outlook calendars.
    const ua = navigator.userAgent;
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const isMacSafari = /Macintosh/.test(ua) && /Safari/.test(ua) && !/Chrome|Chromium|CriOS|Edg|OPR|Firefox/.test(ua);
    const file = new URL("/cal/shalin-isha-wedding.ics", location.origin);
    const n = EVENTS.length;
    if (isIOS || isMacSafari) {
      allBox.innerHTML =
        `<a class="remind remind-all" href="${file.href}">${ICON_BELL}<span>Add all ${n} events to my calendar</span></a>` +
        `<p class="remind-note">Opens in your Calendar app. Every event with its own time, plus reminders 1 day and 45 minutes before. Includes the 31 Jan reception.</p>`;
    } else {
      const google = "https://calendar.google.com/calendar/render?cid=" +
        encodeURIComponent("webcal://" + file.host + file.pathname);
      allBox.innerHTML =
        `<a class="remind remind-all" href="${google}" target="_blank" rel="noopener">${ICON_BELL}<span>Add all ${n} events to Google Calendar</span></a>` +
        `<p class="remind-note">Every event with its own time, including the 31 Jan reception. It stays up to date if anything changes.</p>` +
        `<a class="remind-alt" href="${file.href}">Use Samsung or Outlook calendar? Save the calendar file (with reminders)</a>`;
    }
  }

  /* ================================================================
     PETAL SHOWER — rose and marigold petals when an RSVP is sent
     ================================================================ */
  const petalShower = (() => {
    const COLORS = ["#f0b3c2", "#d97b98", "#c9577a", "#f2a33a", "#f6c453", "#fbd6de", "#e88a2e"];
    let cv, ctx, parts = [], raf = 0, last = 0, W = 0, H = 0;
    function tick(now) {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      ctx.clearRect(0, 0, W, H);
      parts = parts.filter(p => p.y < H + 30);
      for (const p of parts) {
        p.y += p.vy * dt; p.ph += p.f * dt; p.r += p.vr * dt; p.flip += p.fs * dt;
        const x = p.x + Math.sin(p.ph) * p.sway, s = p.s;
        ctx.save();
        ctx.translate(x, p.y); ctx.rotate(p.r);
        ctx.scale(1, 0.25 + 0.75 * Math.abs(Math.cos(p.flip)));   // tumbling
        ctx.globalAlpha = p.a;
        ctx.fillStyle = p.c;
        ctx.beginPath();                                          // teardrop petal
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.95, -s * 0.45, s * 0.6, s * 0.75, 0, s);
        ctx.bezierCurveTo(-s * 0.6, s * 0.75, -s * 0.95, -s * 0.45, 0, -s);
        ctx.fill();
        ctx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(tick);
      else { raf = 0; ctx.clearRect(0, 0, W, H); cv.hidden = true; }
    }
    return function burst() {
      if (reduceMotion) return;
      if (!cv) {
        cv = document.createElement("canvas");
        cv.className = "petal-canvas";
        cv.setAttribute("aria-hidden", "true");
        body.appendChild(cv);
        ctx = cv.getContext("2d");
      }
      const dpr = Math.min(2, devicePixelRatio || 1);
      W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cv.hidden = false;
      const n = W < 760 ? 70 : 120;
      for (let i = 0; i < n; i++) parts.push({
        x: Math.random() * W, y: -20 - Math.random() * H * 0.55,
        vy: 170 + Math.random() * 150, sway: 18 + Math.random() * 36, ph: Math.random() * 6.3, f: 1.2 + Math.random() * 1.6,
        r: Math.random() * 6.3, vr: (Math.random() - 0.5) * 3.5, flip: Math.random() * 6.3, fs: 2 + Math.random() * 3,
        s: 6 + Math.random() * 7, c: COLORS[i % COLORS.length], a: 0.75 + Math.random() * 0.25
      });
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
    };
  })();

  /* ================================================================
     RSVP
     ================================================================ */
  (function rsvp() {
    const form = $("#rsvpForm");
    const thanks = $("#rsvpThanks");
    const guests = $("#rGuests");
    const errForm = $("#errForm");
    const reopen = $("#rsvpReopen");

    $$(".stepper button").forEach(b => b.addEventListener("click", () => {
      guests.value = Math.min(20, Math.max(1, (parseInt(guests.value, 10) || 1) + +b.dataset.step));
    }));

    function show(el, on) { el.hidden = !on; const f = el.closest(".field"); if (f) f.classList.toggle("has-error", on); }
    const dateIn = $("#rDate");
    dateIn.addEventListener("input", () => show($("#errDate"), false));
    $("#rName").addEventListener("input", () => show($("#errName"), false));

    // "2027-01-26" → "Tuesday, 26 January 2027" (parsed as a calendar date, no time-zone shift)
    function prettyDate(v) {
      const [y, m, d] = v.split("-").map(Number);
      const dt = new Date(Date.UTC(y, m - 1, d));
      return dt.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
        .replace(/^(\w+) /, "$1, ");
    }

    form.addEventListener("submit", e => {
      e.preventDefault();
      errForm.hidden = true;
      const name = $("#rName").value.trim();
      const n = Math.min(20, Math.max(1, parseInt(guests.value, 10) || 1));
      const dateOk = /^\d{4}-\d{2}-\d{2}$/.test(dateIn.value);
      show($("#errName"), !name);
      show($("#errDate"), !dateOk);
      if (!name) { $("#rName").focus(); return; }
      if (!dateOk) { dateIn.focus(); return; }
      const arrival = prettyDate(dateIn.value);

      const number = String(SITE.WHATSAPP_NUMBER || "").replace(/\D/g, "");
      if (!number) {
        errForm.textContent = "RSVPs aren’t connected yet. Please check back soon.";
        errForm.hidden = false;
        console.warn("WHATSAPP_NUMBER is empty in config.js");
        return;
      }

      // Celebrations the guest will be present for, worked out from their arrival date
      const PROGRAMME = [
        ["2027-01-26", "Tue 26 Jan", "10:00 am", "Ganesh Sthapna / Mandap Muhrat"],
        ["2027-01-26", "Tue 26 Jan", "12:30 pm", "A Carnival of Colours – Haldi (followed by lunch)"],
        ["2027-01-26", "Tue 26 Jan", "7:30 pm onwards", "Midnight Masquerade – Sangeet (followed by dinner)"],
        ["2027-01-27", "Wed 27 Jan", "9:00 am", "Baraat"],
        ["2027-01-27", "Wed 27 Jan", "11:30 am", "The Royal Vows – Hastmelap (followed by lunch)"],
        ["2027-01-27", "Wed 27 Jan", "2:30 pm", "Grahshanti"],
        ["2027-01-27", "Wed 27 Jan", "8:00 pm onwards", "The Grand Finale – Gala Dinner"],
        ["2027-01-31", "Sun 31 Jan", "7:30 pm onwards", "Wedding Reception – Adenium (SUVIK), Bharuch"]
      ];
      const attending = PROGRAMME.filter(ev => ev[0] >= dateIn.value);
      const people = n === 1 ? "1 person" : n + " people";

      const lines = [
        "*RSVP – Shalin & Isha's Wedding*",
        "",
        "Namaste! Thank you for the lovely invitation. Here are my RSVP details:",
        "",
        "*Name:* " + name,
        "*Number of people:* " + (n === 1 ? "1 (just me)" : people + " (including me)"),
        "*Arriving on:* " + arrival,
        "",
        attending.length ? "*Celebrations we'll be there for:*" : "*Note:* this arrival date is after the celebrations.",
        ...attending.map(ev => "• " + ev[1] + ", " + ev[2] + " – " + ev[3]),
        "",
        "*Wedding:* 26–27 January 2027",
        "Kesar Bagh Palace, Chittorgarh, Village - Barada, Near Kendriya Vidhyalya - 312001",
        "*Reception:* Sunday, 31 January 2027, 7:30 pm onwards",
        "Adenium (SUVIK), Bharuch",
        "",
        "Invitation: " + SITE.SITE_URL,
        "",
        "Looking forward to celebrating with you!",
        "– " + name
      ];
      const url = "https://wa.me/" + number + "?text=" + encodeURIComponent(lines.join("\n"));

      // Opened inside the tap so it isn't blocked; fall back to the same tab if it is.
      const w = window.open(url, "_blank");
      if (w) { try { w.opener = null; } catch (_) {} } else location.href = url;
      petalShower();
      celebrateOnReturn = true;   // shower again when they come back from WhatsApp

      reopen.href = url;
      $("#thanksName").textContent = ", " + name.split(" ")[0];
      form.hidden = true; thanks.hidden = false; thanks.focus({ preventScroll: true });
      thanks.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "center" });
    });

    let celebrateOnReturn = false;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && celebrateOnReturn) {
        celebrateOnReturn = false;
        setTimeout(petalShower, 350);
      }
    });

    $("#rsvpAgain").addEventListener("click", () => {
      form.reset(); guests.value = 1;
      thanks.hidden = true; form.hidden = false; $("#rName").focus();
    });
  })();

  /* ================================================================
     GOLD THREAD — draws down the page as you scroll and ties a knot
     (gathbandhan) above "Kindly reply".
     ================================================================ */
  (function goldThread() {
    const main = $("#top"), start = $("#story"), rsvp = $("#rsvp");
    if (!main || !start || !rsvp) return;
    const NS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "thread");
    svg.setAttribute("aria-hidden", "true");
    svg.innerHTML =
      '<defs><radialGradient id="thGlow"><stop offset="0" stop-color="#fff8e6"/>' +
      '<stop offset=".4" stop-color="#e6c27a" stop-opacity=".95"/><stop offset="1" stop-color="#b78a3d" stop-opacity="0"/></radialGradient></defs>' +
      '<path class="thread-ghost"/><path class="thread-line"/><g class="thread-beads"></g>' +
      '<path class="thread-knot"/><circle class="thread-heart" r="4.5"/><circle class="thread-tip" r="8" fill="url(#thGlow)"/>';
    main.appendChild(svg);
    const line = $(".thread-line", svg), ghost = $(".thread-ghost", svg), knot = $(".thread-knot", svg);
    const tip = $(".thread-tip", svg), heart = $(".thread-heart", svg), beadG = $(".thread-beads", svg);

    let pts = [], cum = [], total = 0, beads = [], mainTop = 0, built = false;
    // layout position inside <main>, ignoring reveal-on-scroll transforms
    const yIn = el => { let y = 0; while (el && el !== main) { y += el.offsetTop; el = el.offsetParent; } return y; };

    function build() {
      const W = main.clientWidth, H = main.scrollHeight;
      svg.setAttribute("width", W); svg.setAttribute("height", H);
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      mainTop = main.getBoundingClientRect().top + scrollY;
      const narrow = W < 760;
      const x0 = narrow ? 10 : Math.max(28, (W - 1080) / 2);
      const amp = narrow ? 3 : 7;
      const xAt = y => x0 + amp * Math.sin((y - y0) / 170);
      const y0 = yIn(start) + 24;
      const rTop = yIn(rsvp);
      const head = rsvp.querySelector(".eyebrow");
      const a = narrow ? 34 : 42, cx = W / 2;
      const ky = (head ? yIn(head) : rTop + 60) - 26;          // knot sits just above "Kindly reply"
      const yEnd = Math.min(rTop - 40, ky - 110);

      pts = [];
      for (let y = y0; y <= yEnd; y += 20) pts.push([xAt(y), y]);
      // sweep from the edge to the knot's left tip
      const P0 = pts[pts.length - 1], P1 = [P0[0], P0[1] + 70], P2 = [cx - a - 70, ky], P3 = [cx - a, ky];
      for (let i = 1; i <= 30; i++) {
        const t = i / 30, u = 1 - t;
        pts.push([0, 1].map(k => u*u*u*P0[k] + 3*u*u*t*P1[k] + 3*u*t*t*P2[k] + t*t*t*P3[k]));
      }
      cum = [0];
      for (let i = 1; i < pts.length; i++) cum[i] = cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
      total = cum[cum.length - 1];
      const d = "M" + pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L");
      line.setAttribute("d", d); ghost.setAttribute("d", d);
      line.style.strokeDasharray = total;

      // the knot: a figure-of-eight loop ("forever"), drawn once the thread arrives
      let k = "";
      for (let i = 0; i <= 96; i++) {
        const t = Math.PI + (i / 96) * 2 * Math.PI, s = Math.sin(t), c = Math.cos(t), den = 1 + s * s;
        k += (i ? "L" : "M") + (cx + a * c / den).toFixed(1) + "," + (ky + a * s * c / den).toFixed(1);
      }
      knot.setAttribute("d", k);
      const kl = knot.getTotalLength();
      knot.style.strokeDasharray = kl; knot.style.setProperty("--kl", kl);
      heart.setAttribute("cx", cx); heart.setAttribute("cy", ky);

      // a bead where each section begins
      beadG.textContent = "";
      beads = ["#date", "#details", "#wardrobe"].map(sel => $(sel)).filter(Boolean).map(sec => {
        const y = yIn(sec) + 40;
        const b = document.createElementNS(NS, "circle");
        b.setAttribute("cx", xAt(y).toFixed(1)); b.setAttribute("cy", y.toFixed(1)); b.setAttribute("r", 3.6);
        beadG.appendChild(b);
        return { el: b, y };
      });
      built = true;
      update();
    }

    function update() {
      if (!built) return;
      const pen = scrollY + innerHeight * 0.62 - mainTop;
      let L, p;
      if (reduceMotion || pen >= pts[pts.length - 1][1]) { L = total; p = pts[pts.length - 1]; }
      else if (pen <= pts[0][1]) { L = 0; p = pts[0]; }
      else {
        let lo = 0, hi = pts.length - 1;
        while (hi - lo > 1) { const m = (lo + hi) >> 1; if (pts[m][1] <= pen) lo = m; else hi = m; }
        const f = (pen - pts[lo][1]) / ((pts[hi][1] - pts[lo][1]) || 1);
        L = cum[lo] + f * (cum[hi] - cum[lo]);
        p = [pts[lo][0] + f * (pts[hi][0] - pts[lo][0]), pen];
      }
      line.style.strokeDashoffset = total - L;
      tip.setAttribute("cx", p[0].toFixed(1)); tip.setAttribute("cy", p[1].toFixed(1));
      svg.classList.toggle("is-drawing", L > 0 && L < total);
      svg.classList.toggle("is-tied", L >= total);
      beads.forEach(b => b.el.classList.toggle("is-lit", reduceMotion || pen >= b.y));
    }

    let raf = 0;
    const queue = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; update(); }); };
    addEventListener("scroll", queue, { passive: true });
    let rt;
    const rebuild = () => { clearTimeout(rt); rt = setTimeout(build, 120); };
    addEventListener("resize", rebuild);
    if ("ResizeObserver" in window) new ResizeObserver(rebuild).observe(main);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuild);
    addEventListener("load", rebuild);
    build();
  })();

  /* ================================================================
     COUNTDOWN
     ================================================================ */
  (function countdown() {
    const target = new Date(SITE.COUNTDOWN_TO || "2027-01-26T10:00:00+05:30").getTime();
    const els = { d: $("#cdD"), h: $("#cdH"), m: $("#cdM"), s: $("#cdS") };
    const prev = {};
    function set(k, v) {
      const s = String(v).padStart(2, "0");
      if (prev[k] === s) return;
      prev[k] = s; els[k].textContent = s;
      if (!reduceMotion) { els[k].classList.remove("tick"); void els[k].offsetWidth; els[k].classList.add("tick"); }
    }
    function tick() {
      let diff = Math.max(0, target - Date.now());
      const d = Math.floor(diff / 864e5); diff -= d * 864e5;
      const h = Math.floor(diff / 36e5); diff -= h * 36e5;
      const m = Math.floor(diff / 6e4); diff -= m * 6e4;
      set("d", d); set("h", h); set("m", m); set("s", Math.floor(diff / 1000));
    }
    tick(); setInterval(tick, 1000);
  })();

  /* ================================================================
     BOTTOM NAV — active section + sliding indicator
     ================================================================ */
  (function nav() {
    const links = $$(".bottom-nav a");
    const ind = $(".nav-ind");
    const order = links.map(a => a.dataset.target);
    let active = "";
    function setActive(key) {
      if (key === active || !order.includes(key)) return;
      active = key;
      const i = order.indexOf(key);
      links.forEach((a, j) => { a.classList.toggle("is-active", j === i); if (j === i) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current"); });
      ind.style.transform = `translateX(${i * 100}%)`;
    }
    setActive("invite");
    const sections = $$("[data-nav]");
    function onScroll() {
      const mid = innerHeight * 0.4;
      let best = null;
      for (const s of sections) {
        const r = s.getBoundingClientRect();
        if (r.top <= mid && r.bottom > mid) { best = s; break; }
      }
      if (best) setActive(best.dataset.nav);
    }
    addEventListener("scroll", onScroll, { passive: true });
    links.forEach(a => a.addEventListener("click", () => { stopAuto(); setActive(a.dataset.target); }));
  })();
})();
