/* Starsea · 星辰大海
   particles.js 三层粒子场（星层 / 远海 / 近海）+ 流星 + 光标光晕 */

(function () {
  "use strict";

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isSmall = window.matchMedia("(max-width: 720px)").matches;
  const speed = reduced ? 0.15 : 1;

  /* ═════════════════════════ 粒子场 ═════════════════════════ */

  function initParticles() {
    if (typeof window.particlesJS !== "function") {
      console.warn("[starsea] particles.js 未加载");
      return;
    }

    try {
      /* 星层：缓慢游移的星子，悬停结线，点击再撒几颗 */
      window.particlesJS("stars", {
        particles: {
          number: {
            value: Math.round(210 * (isSmall ? 1.5 : 1)),
            density: { enable: true, value_area: 1100 },
          },
          color: { value: ["#e9edf3", "#d3dbe6", "#e2c894"] },
          shape: { type: "circle" },
          opacity: {
            value: 0.55,
            random: true,
            anim: { enable: !reduced, speed: 0.3, opacity_min: 0.06, sync: false },
          },
          size: { value: 1.25, random: true },
          line_linked: { enable: false, color: "#e9ebef", width: 1 },
          move: {
            enable: true,
            speed: 0.22 * speed,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out",
            bounce: false,
            attract: { enable: false },
          },
        },
        interactivity: {
          detect_on: "window",
          events: {
            onhover: { enable: true, mode: "grab" },
            onclick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            grab: { distance: 150, line_linked: { opacity: 0.16 } },
            push: { particles_nb: 3 },
            repulse: { distance: 120, duration: 0.35 },
          },
        },
        retina_detect: true,
      });

      /* 远海：更小更暗，慢慢向左漂 */
      window.particlesJS("sea-far", {
        particles: {
          number: {
            value: Math.round(290 * (isSmall ? 1.4 : 1)),
            density: { enable: true, value_area: 620 },
          },
          color: { value: ["#e6ddc8", "#eef1f5", "#c9d6e4"] },
          shape: { type: "circle" },
          opacity: {
            value: 0.48,
            random: true,
            anim: { enable: !reduced, speed: 0.5, opacity_min: 0.09, sync: false },
          },
          size: { value: 1.9, random: true },
          line_linked: { enable: false },
          move: {
            enable: true,
            speed: 0.34 * speed,
            direction: "left",
            random: false,
            straight: true,
            out_mode: "out",
            bounce: false,
            attract: { enable: false },
          },
        },
        interactivity: {
          detect_on: "window",
          events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            repulse: { distance: 130, duration: 0.4 },
            push: { particles_nb: 2 },
          },
        },
        retina_detect: true,
      });

      /* 近海：更大更亮，漂得更快，形成潮汐视差 */
      window.particlesJS("sea-near", {
        particles: {
          number: {
            value: Math.round(245 * (isSmall ? 1.4 : 1)),
            density: { enable: true, value_area: 480 },
          },
          color: { value: ["#f4ead3", "#ffffff", "#dfe8f2"] },
          shape: { type: "circle" },
          opacity: {
            value: 0.6,
            random: true,
            anim: { enable: !reduced, speed: 0.7, opacity_min: 0.12, sync: false },
          },
          size: { value: 2.4, random: true },
          line_linked: { enable: false },
          move: {
            enable: true,
            speed: 0.55 * speed,
            direction: "left",
            random: false,
            straight: true,
            out_mode: "out",
            bounce: false,
            attract: { enable: false },
          },
        },
        interactivity: {
          detect_on: "window",
          events: {
            onhover: { enable: true, mode: "repulse" },
            onclick: { enable: true, mode: "push" },
            resize: true,
          },
          modes: {
            repulse: { distance: 150, duration: 0.45 },
            push: { particles_nb: 2 },
          },
        },
        retina_detect: true,
      });
    } catch (err) {
      console.warn("[starsea] 粒子初始化失败：", err);
    }
  }

  initParticles();

  /* ═════════════════════════ 流星 ═══════════════════════════ */

  (function meteors() {
    const canvas = document.getElementById("meteors");
    if (!canvas || !canvas.getContext || reduced) return;

    const ctx = canvas.getContext("2d");
    let W = 0;
    let H = 0;
    let DPR = 1;
    const list = [];
    let nextAt = performance.now() + 4500;

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.round(W * DPR);
      canvas.height = Math.round(H * DPR);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function spawn(now) {
      const speedPx = 260 + Math.random() * 180;
      const angle = ((28 + Math.random() * 12) * Math.PI) / 180;
      const dir = Math.random() < 0.6 ? 1 : -1;
      list.push({
        x: W * (dir > 0 ? 0.45 + Math.random() * 0.4 : 0.15 + Math.random() * 0.4),
        y: H * (0.03 + Math.random() * 0.2),
        vx: dir * speedPx * Math.cos(angle),
        vy: speedPx * Math.sin(angle),
        birth: now,
        life: 1.1 + Math.random() * 0.5,
        tail: 110 + Math.random() * 90,
      });
    }

    let last = performance.now();
    function frame(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, W, H);

      if (now > nextAt) {
        spawn(now);
        nextAt = now + 5500 + Math.random() * 9000;
      }

      ctx.globalCompositeOperation = "lighter";
      for (let i = list.length - 1; i >= 0; i--) {
        const m = list[i];
        const age = (now - m.birth) / 1000;
        if (age > m.life) {
          list.splice(i, 1);
          continue;
        }
        m.x += m.vx * dt;
        m.y += m.vy * dt;

        const k = age / m.life;
        const alpha = Math.sin(Math.PI * Math.min(k * 1.15, 1)) * 0.5;
        const len = Math.hypot(m.vx, m.vy) || 1;
        const tx = m.x - (m.vx / len) * m.tail;
        const ty = m.y - (m.vy / len) * m.tail;

        const grad = ctx.createLinearGradient(m.x, m.y, tx, ty);
        grad.addColorStop(0, "rgba(240,236,224," + alpha + ")");
        grad.addColorStop(1, "rgba(240,236,224,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = "rgba(255,250,238," + alpha * 0.85 + ")";
        ctx.beginPath();
        ctx.arc(m.x, m.y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  })();

  /* ═══════════════════════ 光标光晕 ═════════════════════════ */

  (function halo() {
    const el = document.getElementById("halo");
    if (!el || !finePointer) return;

    const pos = { x: 0, y: 0, tx: 0, ty: 0, has: false };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        pos.tx = e.clientX;
        pos.ty = e.clientY;
        if (!pos.has) {
          pos.x = pos.tx;
          pos.y = pos.ty;
          pos.has = true;
        }
        el.classList.add("on");
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => el.classList.remove("on"));

    if (reduced) {
      pos.x = window.innerWidth * 0.5;
      pos.y = window.innerHeight * 0.5;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      return;
    }

    (function tick() {
      pos.x += (pos.tx - pos.x) * 0.12;
      pos.y += (pos.ty - pos.y) * 0.12;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      requestAnimationFrame(tick);
    })();
  })();

  /* ═══════════════════════ 角落读数 ═════════════════════════ */

  const coordEl = document.getElementById("coord");
  if (coordEl) {
    window.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch") return;
        const x = (e.clientX / window.innerWidth).toFixed(3);
        const y = (e.clientY / window.innerHeight).toFixed(3);
        coordEl.textContent = "X " + x + " · Y " + y;
      },
      { passive: true }
    );
  }

  const tideEl = document.getElementById("tideVal");
  if (tideEl) {
    const t0 = performance.now();
    window.setInterval(() => {
      const t = (performance.now() - t0) / 1000;
      const v = 0.42 + 0.16 * Math.sin(t * 0.22) + 0.05 * Math.sin(t * 0.63 + 1.3);
      tideEl.textContent = v.toFixed(2);
    }, 500);
  }

  /* ═══════════════════ 导航 / 滚动出现 ══════════════════════ */

  const nav = document.getElementById("nav");
  if (nav) {
    const onScroll = () => nav.classList.toggle("scrolled", window.scrollY > 16);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced) {
    const io = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in"));
  }

  const hero = document.querySelector(".hero");
  const readouts = document.querySelectorAll(".readout");
  if (readouts.length) {
    if (hero && "IntersectionObserver" in window) {
      new IntersectionObserver(
        (entries) => {
          for (const en of entries) {
            readouts.forEach((r) => r.classList.toggle("on", en.isIntersecting));
          }
        },
        { threshold: 0.05 }
      ).observe(hero);
    } else {
      readouts.forEach((r) => r.classList.add("on"));
    }
  }

  /* ═══════════════════ 终端示意交互 ═════════════════════════ */

  const planBtn = document.getElementById("planBtn");
  const planEl = document.getElementById("termPlan");
  const approveBtn = document.getElementById("approveBtn");
  const actionsEl = document.getElementById("termActions");
  const doneEl = document.getElementById("termDone");

  if (planBtn && planEl) {
    planBtn.addEventListener("click", () => {
      const open = planEl.classList.toggle("open");
      planBtn.setAttribute("aria-expanded", String(open));
      planBtn.textContent = open ? "收起计划" : "先看计划";
    });
  }

  if (approveBtn && actionsEl && doneEl) {
    approveBtn.addEventListener("click", () => {
      planEl && planEl.classList.remove("open");
      actionsEl.classList.add("hidden");
      doneEl.classList.remove("hidden");
    });
  }

  /* ═══════════════════════ 复制按钮 ═════════════════════════ */

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy") || "";
      let ok = false;
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch (err) {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try {
          ok = document.execCommand("copy");
        } catch (e) {
          ok = false;
        }
        ta.remove();
      }
      if (!ok) return;
      const prev = btn.textContent;
      btn.textContent = "已复制";
      btn.classList.add("done");
      window.setTimeout(() => {
        btn.textContent = prev;
        btn.classList.remove("done");
      }, 1600);
    });
  });

  /* ═══════════════════ 登录 / 注册 ══════════════════════════ */

  // POST JSON：登录 { username, password }，注册另带 { invite }
  const AUTH_API = {
    login: "/api/login",
    register: "/api/register",
  };
  const ACCOUNT_API = {
    me: "/api/me",
    logout: "/api/logout",
  };
  const AUTH_KEY = "starsea.auth";

  function loadAuth() {
    try {
      return JSON.parse(window.localStorage.getItem(AUTH_KEY) || "null");
    } catch (err) {
      return null;
    }
  }

  function saveAuth(user) {
    try {
      window.localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } catch (err) {
      /* 存不进去（隐私模式等）就只保持当前会话 */
    }
  }

  function clearAuth() {
    try {
      window.localStorage.removeItem(AUTH_KEY);
    } catch (err) {
      /* ignore */
    }
  }

  async function fetchMe(token) {
    const res = await fetch(ACCOUNT_API.me, {
      headers: { Authorization: "Bearer " + token },
    });
    if (!res.ok) {
      const err = new Error("unauthorized");
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  (function auth() {
    const dlg = document.getElementById("authDialog");
    if (!dlg || typeof dlg.showModal !== "function") return;

    const form = document.getElementById("authForm");
    const msg = document.getElementById("authMsg");
    const submitBtn = document.getElementById("authSubmit");
    const closeBtn = document.getElementById("authClose");
    const tabs = Array.from(dlg.querySelectorAll(".auth-tab"));
    const registerOnly = Array.from(dlg.querySelectorAll("[data-register-only]"));
    const usernameIn = form.elements.username;
    const passwordIn = form.elements.password;
    const inviteIn = form.elements.invite;
    let mode = "login";

    const userMenu = document.getElementById("userMenu");
    const userChip = document.getElementById("userChip");
    const userPop = document.getElementById("userPop");
    const userAvatar = document.getElementById("userAvatar");
    const userName = document.getElementById("userName");
    const userPopId = document.getElementById("userPopId");
    const userPopLabel = document.getElementById("userPopLabel");
    const logoutBtn = document.getElementById("logoutBtn");

    function closePop() {
      userPop.hidden = true;
      userChip.setAttribute("aria-expanded", "false");
    }

    function renderAuth() {
      const user = loadAuth();
      const logged = !!(user && user.token);
      document.querySelectorAll("[data-auth]").forEach((el) => {
        el.hidden = logged;
      });
      userMenu.hidden = !logged;
      if (!logged) {
        closePop();
        return;
      }
      const name = user.nickname || user.username || "用户";
      userName.textContent = name;
      userPopId.textContent = "@" + (user.username || "");
      const label = (user.label || "").trim();
      userPopLabel.textContent = label;
      userPopLabel.hidden = !label;
      userAvatar.replaceChildren();
      if (user.avatar) {
        const img = document.createElement("img");
        img.src = user.avatar;
        img.alt = "";
        img.addEventListener("error", () => {
          userAvatar.textContent = name.slice(0, 1).toUpperCase();
        });
        userAvatar.appendChild(img);
      } else {
        userAvatar.textContent = name.slice(0, 1).toUpperCase();
      }
    }

    userChip.addEventListener("click", () => {
      const open = userPop.hidden;
      userPop.hidden = !open;
      userChip.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (e) => {
      if (!userPop.hidden && !e.target.closest(".user-menu")) closePop();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !userPop.hidden) closePop();
    });
    logoutBtn.addEventListener("click", () => {
      const user = loadAuth();
      closePop();
      clearAuth();
      renderAuth();
      if (user && user.token) {
        fetch(ACCOUNT_API.logout, {
          method: "POST",
          headers: { Authorization: "Bearer " + user.token },
        }).catch(() => {});
      }
    });

    // 恢复登录态：先按本地缓存渲染，再向 /api/me 校验一次
    renderAuth();
    const cached = loadAuth();
    if (cached && cached.token) {
      fetchMe(cached.token)
        .then((profile) => {
          saveAuth(Object.assign({}, cached, profile, { token: cached.token }));
          renderAuth();
        })
        .catch((err) => {
          if (err && err.status === 401) {
            clearAuth();
            renderAuth();
          }
        });
    }

    function showMsg(text, isErr) {
      msg.textContent = text;
      msg.classList.toggle("err", !!isErr);
    }

    function setMode(next) {
      mode = next;
      const isRegister = next === "register";
      tabs.forEach((t) => {
        const on = t.dataset.mode === next;
        t.classList.toggle("is-on", on);
        t.setAttribute("aria-selected", String(on));
      });
      registerOnly.forEach((el) => {
        el.hidden = !isRegister;
      });
      passwordIn.setAttribute("autocomplete", isRegister ? "new-password" : "current-password");
      submitBtn.textContent = isRegister ? "注册" : "登录";
      showMsg("", false);
    }

    function openAuth(next) {
      setMode(next === "register" ? "register" : "login");
      if (!dlg.open) dlg.showModal();
      document.body.classList.add("modal-open");
      window.setTimeout(() => usernameIn.focus(), 40);
    }

    function closeAuth() {
      if (dlg.open) dlg.close();
    }

    document.querySelectorAll("[data-auth]").forEach((el) => {
      el.addEventListener("click", (e) => {
        e.preventDefault();
        openAuth(el.getAttribute("data-auth"));
      });
    });

    closeBtn.addEventListener("click", closeAuth);
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) closeAuth();
    });
    dlg.addEventListener("close", () => {
      document.body.classList.remove("modal-open");
      form.reset();
      showMsg("", false);
    });
    tabs.forEach((t) => t.addEventListener("click", () => setMode(t.dataset.mode)));

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const username = usernameIn.value.trim();
      const password = passwordIn.value;
      const invite = inviteIn.value.trim();
      if (!username) return showMsg("请输入用户名", true);
      if (password.length < 6) return showMsg("密码至少 6 位", true);
      if (mode === "register" && !invite) return showMsg("注册需要邀请码", true);

      const endpoint = AUTH_API[mode];

      submitBtn.disabled = true;
      submitBtn.textContent = mode === "login" ? "登录中…" : "注册中…";
      try {
        const payload = { username, password };
        if (mode === "register") payload.invite = invite;
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(data.detail || data.message || "请求失败，请稍后再试");
        if (mode === "register") {
          setMode("login");
          showMsg("注册成功，请登录。", false);
        } else {
          const token = data && data.token;
          if (!token) throw new Error("登录响应缺少 token");
          let profile = null;
          try {
            profile = await fetchMe(token);
          } catch (err) {
            /* 资料暂时拉不到，先按用户名展示 */
          }
          saveAuth({
            token,
            username: (profile && profile.username) || username,
            nickname: (profile && profile.nickname) || "",
            avatar: (profile && profile.avatar) || "",
            label: (profile && profile.label) || "",
          });
          renderAuth();
          showMsg("登录成功。", false);
          window.setTimeout(closeAuth, 700);
        }
      } catch (err) {
        showMsg(err instanceof Error ? err.message : "网络异常，请稍后再试", true);
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = mode === "login" ? "登录" : "注册";
      }
    });
  })();

  /* ═══════════════════════ 年份 ═════════════════════════════ */

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();