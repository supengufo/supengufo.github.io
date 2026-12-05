(() => {
  "use strict";

  /**
   * 技术笔记元数据索引（按发布时间倒序排列）
   * 后续新增笔记只需在此数组追加 1 条记录，并将对应 .html 放入 docs/essays/ 目录即可；
   * Tag 筛选栏、计数统计、URL (?tag=...) 同步与列表渲染均由此数组自动驱动。
   */
  const ESSAYS = [
    {
      slug: "stereo-vio-mass-production",
      href: "stereo-vio-mass-production.html",
      date: "2026.05",
      dateIso: "2026-05",
      readTime: "约 7 分钟",
      title: "双目 VIO 的系统上限：为什么最基础的标定工程，决定了量产表现",
      summary:
        "从后端带权正规方程与一阶运动学误差出发，剖析时空偏差如何导致系统性失真与局部调参失效，系统拆解出厂分治标定、多温区温补与基于 Schur 补门控的在线自标定工程体系。",
      tags: ["双目 VIO", "标定与状态估计", "量产架构"],
    },
  ];

  function aggregateTags(essays) {
    const counts = new Map();
    for (const essay of essays) {
      for (const tag of essay.tags) {
        counts.set(tag, (counts.get(tag) || 0) + 1);
      }
    }
    return Array.from(counts.entries()).map(([name, count]) => ({
      name,
      count,
    }));
  }

  function readTagFromUrl() {
    const params = new URLSearchParams(window.location.search);
    return (params.get("tag") || "").trim();
  }

  function syncTagToUrl(tag, mode = "push") {
    const url = new URL(window.location.href);
    if (tag) {
      url.searchParams.set("tag", tag);
    } else {
      url.searchParams.delete("tag");
    }
    const nextUrl = url.pathname + (url.search ? url.search : "") + url.hash;
    if (mode === "replace") {
      window.history.replaceState({ tag }, "", nextUrl);
    } else {
      window.history.pushState({ tag }, "", nextUrl);
    }
  }

  function createFilterButton(label, count, tagValue, isActive) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = isActive ? "tag-filter-btn is-active" : "tag-filter-btn";
    btn.dataset.tag = tagValue;
    btn.setAttribute("aria-pressed", String(isActive));

    const labelSpan = document.createElement("span");
    labelSpan.textContent = label;

    const countSpan = document.createElement("span");
    countSpan.className = "tag-filter-count num";
    countSpan.textContent = `(${count})`;

    btn.append(labelSpan, countSpan);
    return btn;
  }

  function createEssayArticle(essay, activeTag) {
    const article = document.createElement("article");
    article.className = "essay-index-item";

    const meta = document.createElement("div");
    meta.className = "essay-index-meta num";

    const timeEl = document.createElement("time");
    timeEl.className = "essay-index-date";
    timeEl.dateTime = essay.dateIso;
    timeEl.textContent = essay.date;

    const dot = document.createElement("span");
    dot.className = "essay-index-meta-sep";
    dot.setAttribute("aria-hidden", "true");
    dot.textContent = "·";

    const readEl = document.createElement("span");
    readEl.textContent = essay.readTime;

    meta.append(timeEl, dot, readEl);

    const main = document.createElement("div");
    main.className = "essay-index-main";

    const heading = document.createElement("h2");
    heading.className = "essay-index-title";
    const titleLink = document.createElement("a");
    titleLink.className = "essay-index-title-link";
    titleLink.href = essay.href;
    titleLink.textContent = essay.title;
    heading.appendChild(titleLink);

    const summary = document.createElement("p");
    summary.className = "essay-index-summary";
    summary.textContent = essay.summary;

    const footer = document.createElement("div");
    footer.className = "essay-index-footer";

    const tagGroup = document.createElement("div");
    tagGroup.className = "essay-inline-tags";
    tagGroup.setAttribute("aria-label", "笔记标签");

    essay.tags.forEach((tag, index) => {
      if (index > 0) {
        const sep = document.createElement("span");
        sep.className = "essay-inline-sep";
        sep.setAttribute("aria-hidden", "true");
        sep.textContent = "·";
        tagGroup.appendChild(sep);
      }

      const tagLink = document.createElement("a");
      tagLink.className =
        tag === activeTag ? "essay-inline-tag is-active" : "essay-inline-tag";
      tagLink.href = `./index.html?tag=${encodeURIComponent(tag)}`;
      tagLink.dataset.filterTag = tag;
      tagLink.textContent = tag;
      tagGroup.appendChild(tagLink);
    });

    const readLink = document.createElement("a");
    readLink.className = "text-link essay-index-read";
    readLink.href = essay.href;
    readLink.textContent = "阅读全文 ";
    const arrow = document.createElement("span");
    arrow.setAttribute("aria-hidden", "true");
    arrow.textContent = "→";
    readLink.appendChild(arrow);

    footer.append(tagGroup, readLink);
    main.append(heading, summary, footer);
    article.append(meta, main);
    return article;
  }

  function initEssaysIndex() {
    const filterBar = document.getElementById("essay-tag-filters");
    const listEl = document.getElementById("essay-index-list");
    const emptyEl = document.getElementById("essay-empty-state");
    const emptyTextEl = document.getElementById("essay-empty-text");
    const resetBtn = document.getElementById("essay-reset-filter");
    const liveStatusEl = document.getElementById("filter-status");

    if (!filterBar || !listEl) return;

    const tags = aggregateTags(ESSAYS);
    const showFilters = ESSAYS.length >= 3;
    let activeTag = readTagFromUrl();

    function renderFilters() {
      if (!showFilters) {
        filterBar.hidden = true;
        filterBar.textContent = "";
        return;
      }

      filterBar.hidden = false;
      filterBar.textContent = "";

      const allBtn = createFilterButton("全部", ESSAYS.length, "", !activeTag);
      filterBar.appendChild(allBtn);

      if (tags.length > 0) {
        const divider = document.createElement("span");
        divider.className = "tag-filter-divider";
        divider.setAttribute("aria-hidden", "true");
        filterBar.appendChild(divider);
      }

      for (const item of tags) {
        const btn = createFilterButton(
          item.name,
          item.count,
          item.name,
          activeTag === item.name
        );
        filterBar.appendChild(btn);
      }
    }

    function renderList() {
      const matched = activeTag
        ? ESSAYS.filter((essay) => essay.tags.includes(activeTag))
        : ESSAYS;

      listEl.textContent = "";

      if (!matched.length) {
        if (emptyEl) emptyEl.hidden = false;
        if (emptyTextEl) {
          emptyTextEl.textContent = activeTag
            ? `标签「${activeTag}」下暂无已发布笔记。`
            : "暂无已发布笔记。";
        }
      } else {
        if (emptyEl) emptyEl.hidden = true;
        const fragment = document.createDocumentFragment();
        for (const essay of matched) {
          fragment.appendChild(createEssayArticle(essay, activeTag));
        }
        listEl.appendChild(fragment);
      }

      if (liveStatusEl) {
        liveStatusEl.textContent = activeTag
          ? `已筛选标签「${activeTag}」，共 ${matched.length} 篇笔记`
          : `已显示全部 ${matched.length} 篇笔记`;
      }
    }

    function applyTag(nextTag, urlMode = "push") {
      const normalized = (nextTag || "").trim();
      const changed = normalized !== activeTag;
      activeTag = normalized;

      renderFilters();
      renderList();

      if (urlMode && (changed || urlMode === "replace")) {
        syncTagToUrl(activeTag, urlMode);
      }
    }

    filterBar.addEventListener("click", (event) => {
      const btn = event.target.closest("[data-tag]");
      if (!btn) return;
      applyTag(btn.dataset.tag || "", "push");
    });

    listEl.addEventListener("click", (event) => {
      const tagLink = event.target.closest("[data-filter-tag]");
      if (!tagLink) return;
      event.preventDefault();
      applyTag(tagLink.dataset.filterTag || "", "push");
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", () => applyTag("", "push"));
    }

    window.addEventListener("popstate", () => {
      activeTag = readTagFromUrl();
      renderFilters();
      renderList();
    });

    renderFilters();
    renderList();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEssaysIndex);
  } else {
    initEssaysIndex();
  }
})();
