(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------------------------------------------------------------------------
  // 1. Subtle Header Surface Separation on Scroll
  // ---------------------------------------------------------------------------
  function initHeaderScroll() {
    const header = document.getElementById("site-header");
    if (!header) return;

    function update() {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  // ---------------------------------------------------------------------------
  // 2. Hero Framed Artifact Switcher (U9 Track / Jump)
  // ---------------------------------------------------------------------------
  function initHeroArtifactSwitcher() {
    const frameTrigger = document.getElementById("hero-frame-trigger");
    const frameImg = document.getElementById("hero-frame-img");
    const playCue = document.getElementById("hero-play-cue");
    const titleEl = document.getElementById("hero-stage-title");
    const subEl = document.getElementById("hero-stage-sub");
    const tabs = Array.from(document.querySelectorAll("[data-hero-mode]"));

    if (!frameTrigger || !frameImg || !tabs.length) return;

    const modes = {
      track: {
        img: "assets/u9-track.jpg",
        alt: "仰望 U9 赛道无人驾驶官方演示画面",
        crop: false,
        video: "assets/u9-track.mp4",
        poster: "assets/u9-track.jpg",
        duration: "02:00",
        title: "仰望 U9 · 赛道无人驾驶",
        sub: "智驾侧项目负责人 · 官方公开演示",
        caption:
          "仰望汽车官方公开演示完整视频（保留原声），与主机厂及研发伙伴协同完成高动态赛道无人驾驶。",
        source: "https://www.bilibili.com/video/BV1ykNoeuEsZ/",
      },
      jump: {
        img: "assets/u9-jump.jpg",
        alt: "仰望 U9 飞跃道路障碍的官方演示画面",
        crop: true,
        video: "assets/u9-jump.mp4",
        poster: "assets/u9-jump.jpg",
        duration: "01:41",
        title: "仰望 U9 · 飞跃障碍",
        sub: "智驾侧项目负责人 · 120 km/h 连续飞跃超 6 米",
        caption:
          "仰望汽车官方公开演示完整视频（保留原声），120 km/h 连续飞跃超 6 米，与主机厂及研发伙伴协同完成。",
        source: "https://www.bilibili.com/video/BV1yZrTYrE4q/",
      },
    };

    function applyMode(key) {
      const cfg = modes[key];
      if (!cfg) return;

      frameImg.src = cfg.img;
      frameImg.alt = cfg.alt;
      frameImg.classList.toggle("media-crop-letterbox", cfg.crop);

      frameTrigger.dataset.video = cfg.video;
      frameTrigger.dataset.poster = cfg.poster;
      frameTrigger.dataset.title = cfg.title;
      frameTrigger.dataset.caption = cfg.caption;
      frameTrigger.dataset.source = cfg.source;

      if (playCue) {
        playCue.innerHTML = `▶ 播放视频 <span class="num">${cfg.duration}</span>`;
      }
      if (titleEl) titleEl.textContent = cfg.title;
      if (subEl) subEl.textContent = cfg.sub;

      for (const tab of tabs) {
        const active = tab.dataset.heroMode === key;
        tab.classList.toggle("is-active", active);
        tab.setAttribute("aria-selected", String(active));
      }
    }

    for (const tab of tabs) {
      tab.addEventListener("click", () => applyMode(tab.dataset.heroMode));
    }
  }

  // ---------------------------------------------------------------------------
  // 3. Research & Open-Source Point-Cloud Switcher
  // ---------------------------------------------------------------------------
  function initLidarSwitcher() {
    const video = document.getElementById("lidar-video");
    const expandBtn = document.getElementById("lidar-expand-btn");
    const captionEl = document.getElementById("lidar-caption");
    const tabs = Array.from(document.querySelectorAll("[data-lidar-mode]"));
    if (!video || !expandBtn || !tabs.length) return;

    const modes = {
      clustering: {
        src: "assets/clustering-demo.mp4",
        poster: "assets/clustering-poster.jpg",
        title: "depth_clustering_ros · KITTI HDL-64E 点云聚类",
        caption:
          "KITTI Velodyne HDL-64E 实测：纯 C++17 轻量化核心库 3D 实例聚类、边界框与 BEV 视角输出。",
        meta: "KITTI HDL-64E 实测 · 3D 实例聚类与 BEV 视角",
      },
      ground: {
        src: "assets/ground-demo.mp4",
        poster: "assets/ground-poster.jpg",
        title: "depth_clustering_ros · KITTI HDL-64E 地面剔除",
        caption:
          "KITTI HDL-64E 实测：俯仰角估计与 5 点 Savitzky-Golay 滤波 BFS 地面剔除对比。",
        meta: "KITTI HDL-64E 实测 · 俯仰角估计与 5 点 SG 滤波地面剔除",
      },
    };

    if (reducedMotion.matches) {
      video.pause();
    }

    for (const tab of tabs) {
      tab.addEventListener("click", () => {
        const cfg = modes[tab.dataset.lidarMode];
        if (!cfg) return;

        video.pause();
        video.poster = cfg.poster;
        video.src = cfg.src;
        video.load();
        if (!reducedMotion.matches) {
          video.play().catch(() => {});
        }

        expandBtn.dataset.video = cfg.src;
        expandBtn.dataset.poster = cfg.poster;
        expandBtn.dataset.title = cfg.title;
        expandBtn.dataset.caption = cfg.caption;
        if (captionEl) captionEl.textContent = cfg.meta;

        for (const other of tabs) {
          const active = other === tab;
          other.classList.toggle("is-active", active);
          other.setAttribute("aria-selected", String(active));
        }
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 4. Accessible Media Lightbox (<dialog>)
  // ---------------------------------------------------------------------------
  function initLightbox() {
    const dialog = document.getElementById("media-dialog");
    if (!dialog) return;

    const titleEl = document.getElementById("media-title");
    const captionEl = document.getElementById("media-caption");
    const sourceEl = document.getElementById("media-source");
    const videoEl = document.getElementById("dialog-video");
    const imageEl = document.getElementById("dialog-image");
    const closeBtn = dialog.querySelector(".dialog-close");

    function resetMedia() {
      videoEl.pause();
      videoEl.removeAttribute("src");
      videoEl.removeAttribute("poster");
      videoEl.load();
      videoEl.hidden = true;

      imageEl.removeAttribute("src");
      imageEl.alt = "";
      imageEl.hidden = true;
    }

    function openFromTrigger(trigger) {
      resetMedia();
      const { video, poster, image, title, caption, source } = trigger.dataset;

      titleEl.textContent = title || "媒体预览";
      captionEl.textContent = caption || "";

      if (source) {
        sourceEl.href = source;
        sourceEl.hidden = false;
      } else {
        sourceEl.hidden = true;
      }

      if (video) {
        if (poster) videoEl.poster = poster;
        videoEl.src = video;
        videoEl.hidden = false;
        dialog.showModal();
        videoEl.play().catch(() => {});
        return;
      }

      if (image) {
        imageEl.src = image;
        imageEl.alt = title || "";
        imageEl.hidden = false;
        dialog.showModal();
      }
    }

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-video], [data-image]");
      if (!trigger) return;
      e.preventDefault();
      openFromTrigger(trigger);
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => dialog.close());
    }

    dialog.addEventListener("click", (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });

    dialog.addEventListener("close", resetMedia);
  }

  // 5. Base64-Obfuscated Email Decode, Reveal & One-Click Copy
  function initCopyEmail() {
    const buttons = Array.from(document.querySelectorAll("[data-email-b64]"));
    if (!buttons.length) return;
    const statusEl = document.getElementById("copy-status");
    const timers = new WeakMap();

    async function copyText(text) {
      if (navigator.clipboard && window.isSecureContext) {
        try { await navigator.clipboard.writeText(text); return true; } catch {}
      }
      const helper = document.createElement("textarea");
      helper.value = text;
      helper.setAttribute("readonly", "");
      helper.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(helper);
      helper.select();
      let ok = false;
      try { ok = document.execCommand("copy"); } catch {}
      helper.remove();
      return ok;
    }

    function revealEmail(slot, email) {
      if (!slot || !slot.classList.contains("email-reveal")) return;
      slot.textContent = "";
      const link = document.createElement("a");
      link.className = "email-reveal-link";
      link.href = `mailto:${email}`;
      link.textContent = email;
      slot.appendChild(link);
      slot.hidden = false;
    }

    for (const btn of buttons) {
      const originalLabel = btn.textContent.trim();
      btn.addEventListener("click", async () => {
        let email = "";
        try { email = window.atob(btn.dataset.emailB64 || "").trim(); } catch { return; }
        if (!email) return;
        const copied = await copyText(email);
        revealEmail(btn.nextElementSibling, email);
        if (timers.has(btn)) clearTimeout(timers.get(btn));
        btn.textContent = copied ? btn.dataset.copiedLabel || "已复制邮箱" : "已显示邮箱";
        btn.classList.add("is-copied");
        if (statusEl) statusEl.textContent = copied ? `已复制邮箱 ${email}` : `联系邮箱 ${email}`;
        timers.set(btn, setTimeout(() => {
          btn.textContent = originalLabel;
          btn.classList.remove("is-copied");
          timers.delete(btn);
        }, 2000));
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 6. Sticky TOC Rail, Mobile Sheet / Popover & Unified ScrollSpy
  // ---------------------------------------------------------------------------
  function initTocAndScrollSpy() {
    const toc = document.getElementById("page-toc");
    const hero = document.getElementById("hero");
    if (!toc || !hero) return;

    const toggleBtn = document.getElementById("toc-toggle");
    const fab = document.getElementById("toc-fab");
    const fabLabel = document.getElementById("toc-fab-label");
    const closeBtn = document.getElementById("toc-sheet-close");
    const backdrop = document.getElementById("toc-backdrop");
    const header = document.getElementById("site-header");
    const navLinks = Array.from(document.querySelectorAll("[data-nav-section]"));
    const tocLinks = Array.from(toc.querySelectorAll("[data-toc-target]"));

    const items = [
      { id: "project-spatial", section: "experience", parent: "era-1", label: "具身空间记忆" },
      { id: "project-europe", section: "experience", parent: "era-2", label: "欧洲智驾平台" },
      { id: "project-u9", section: "experience", parent: "era-2", label: "仰望 U9" },
      { id: "project-slam", section: "experience", parent: "era-2", label: "行泊一体 SLAM" },
      { id: "project-vio", section: "experience", parent: "era-2", label: "双目 VIO 与标定" },
      { id: "project-campus", section: "experience", parent: "era-3", label: "哈工大（深圳）" },
      { id: "project-robocon", section: "experience", parent: "era-3", label: "东北大学 · Robocon" },
      { id: "oss-project", section: "open-source", label: "点云聚类开源" },
      { id: "publications", section: "open-source", label: "发表论文" },
      { id: "essays", section: "essays", label: "笔记与实验" },
      { id: "about", section: "about", label: "关于我" },
    ];

    const targets = items
      .map((item) => ({ ...item, el: document.getElementById(item.id) }))
      .filter((item) => item.el);

    if (!targets.length) return;

    const desktopQuery = window.matchMedia("(min-width: 1280px)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const visibleSet = new Set();
    let activeId = null;
    let isPastHero = false;

    function setOverlayOpen(open) {
      toc.dataset.open = String(open);
      if (fab) fab.setAttribute("aria-expanded", String(open));
      if (backdrop) {
        if (open && mobileQuery.matches) {
          backdrop.hidden = false;
          requestAnimationFrame(() => backdrop.classList.add("is-active"));
        } else {
          backdrop.classList.remove("is-active");
          backdrop.hidden = true;
        }
      }
    }

    function applyActive(id) {
      if (id === activeId) return;
      activeId = id;
      const current = targets.find((t) => t.id === id) || null;

      for (const link of tocLinks) {
        const targetId = link.dataset.tocTarget;
        const isExact = Boolean(current && targetId === current.id);
        const isParent = Boolean(
          current &&
            ((link.classList.contains("toc-link-l1") &&
              targetId === current.section &&
              current.id !== current.section) ||
              (link.classList.contains("toc-link-l2") &&
                targetId === current.parent))
        );
        link.classList.toggle("is-active", isExact);
        link.classList.toggle("is-parent-active", isParent);
        if (isExact) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      }

      for (const navLink of navLinks) {
        const isCurrent = Boolean(
          isPastHero && current && navLink.dataset.navSection === current.section
        );
        navLink.classList.toggle("is-current", isCurrent);
        if (isCurrent) {
          navLink.setAttribute("aria-current", "location");
        } else {
          navLink.removeAttribute("aria-current");
        }
      }

      if (fabLabel && current) {
        fabLabel.textContent = current.label;
      }
    }

    function resolveActiveId() {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) return "about";

      let lastVisible = null;
      for (const item of targets) {
        if (visibleSet.has(item.id)) lastVisible = item.id;
      }
      if (lastVisible) return lastVisible;

      const navH = header ? header.offsetHeight : 64;
      const threshold = Math.max(navH + 80, window.innerHeight * 0.28);
      let fallback = targets[0].id;
      for (const item of targets) {
        if (item.el.getBoundingClientRect().top <= threshold) {
          fallback = item.id;
        }
      }
      return fallback;
    }

    function updateVisibilityAndActive() {
      const navH = header ? header.offsetHeight : 64;
      const nextPastHero = hero.getBoundingClientRect().bottom <= navH + 36;
      if (nextPastHero !== isPastHero) {
        isPastHero = nextPastHero;
        toc.dataset.visible = String(isPastHero);
        if (fab) fab.dataset.visible = String(isPastHero);
        if (!isPastHero) {
          setOverlayOpen(false);
        }
      }

      if (!isPastHero) {
        applyActive(null);
      } else {
        applyActive(resolveActiveId());
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visibleSet.add(entry.target.id);
          } else {
            visibleSet.delete(entry.target.id);
          }
        }
        if (isPastHero) {
          applyActive(resolveActiveId());
        }
      },
      { rootMargin: "-18% 0px -65% 0px", threshold: 0 }
    );

    for (const item of targets) {
      observer.observe(item.el);
    }

    window.addEventListener("scroll", updateVisibilityAndActive, {
      passive: true,
    });
    window.addEventListener("resize", updateVisibilityAndActive, {
      passive: true,
    });

    if (toggleBtn) {
      toggleBtn.addEventListener("click", () => {
        const nextCollapsed = toc.dataset.collapsed !== "true";
        toc.dataset.collapsed = String(nextCollapsed);
        toggleBtn.setAttribute("aria-expanded", String(!nextCollapsed));
        toggleBtn.textContent = nextCollapsed ? "目录 +" : "收起";
      });
    }

    if (fab) {
      fab.addEventListener("click", () => {
        setOverlayOpen(toc.dataset.open !== "true");
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOverlayOpen(false));
    }

    if (backdrop) {
      backdrop.addEventListener("click", () => setOverlayOpen(false));
    }

    for (const link of tocLinks) {
      link.addEventListener("click", () => {
        if (!desktopQuery.matches) {
          setOverlayOpen(false);
        }
      });
    }

    document.addEventListener("click", (e) => {
      if (desktopQuery.matches || toc.dataset.open !== "true") return;
      if (!toc.contains(e.target) && (!fab || !fab.contains(e.target))) {
        setOverlayOpen(false);
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && toc.dataset.open === "true") {
        setOverlayOpen(false);
        if (fab) fab.focus();
      }
    });

    desktopQuery.addEventListener("change", () => {
      if (desktopQuery.matches) {
        setOverlayOpen(false);
      }
    });

    updateVisibilityAndActive();
  }

  // ---------------------------------------------------------------------------
  // 7. Essay Right-Rail TOC ScrollSpy
  // ---------------------------------------------------------------------------
  function initEssayTocSpy() {
    const toc = document.getElementById("essay-toc");
    if (!toc) return;

    const links = Array.from(toc.querySelectorAll("[data-essay-toc-target]"));
    const header = document.getElementById("site-header");
    const targets = links
      .map((link) => ({
        id: link.dataset.essayTocTarget,
        parent: link.dataset.essayTocParent || null,
        link,
        el: document.getElementById(link.dataset.essayTocTarget),
      }))
      .filter((item) => item.el);

    if (!targets.length) return;

    let activeId = null;

    function applyActive(id) {
      if (id === activeId) return;
      activeId = id;
      const current = targets.find((t) => t.id === id) || targets[0];

      for (const item of targets) {
        const isExact = item.id === current.id;
        const isParent = Boolean(current.parent && item.id === current.parent);
        item.link.classList.toggle("is-active", isExact);
        item.link.classList.toggle("is-parent-active", isParent);
        if (isExact) {
          item.link.setAttribute("aria-current", "location");
        } else {
          item.link.removeAttribute("aria-current");
        }
      }
    }

    function update() {
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24;
      if (nearBottom) {
        applyActive(targets[targets.length - 1].id);
        return;
      }

      const navH = header ? header.offsetHeight : 64;
      const threshold = Math.max(navH + 88, window.innerHeight * 0.28);
      let current = targets[0].id;
      for (const item of targets) {
        if (item.el.getBoundingClientRect().top <= threshold) {
          current = item.id;
        }
      }
      applyActive(current);
    }

    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update, { passive: true });
    update();
  }

  function bootstrap() {
    initHeaderScroll();
    initHeroArtifactSwitcher();
    initLidarSwitcher();
    initLightbox();
    initCopyEmail();
    initTocAndScrollSpy();
    initEssayTocSpy();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bootstrap);
  } else {
    bootstrap();
  }
})();
