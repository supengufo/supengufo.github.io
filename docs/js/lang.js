(() => {
  "use strict";

  const STORAGE_KEY = "site_lang";

  window.SITE_I18N = {
    zh: {
      ui: {
        previewTitle: "媒体预览",
        copiedEmail: "已复制邮箱",
        revealedEmail: "已显示邮箱",
        copiedStatus: (email) => `已复制邮箱 ${email}`,
        contactStatus: (email) => `联系邮箱 ${email}`,
        tocCollapse: "收起",
        tocExpand: "目录 +",
      },
    },
    en: {
      ui: {
        previewTitle: "Media Preview",
        copiedEmail: "Email Copied",
        revealedEmail: "Email Revealed",
        copiedStatus: (email) => `Copied email ${email}`,
        contactStatus: (email) => `Contact email ${email}`,
        tocCollapse: "Hide",
        tocExpand: "Contents +",
      },
    },
  };

  function initLangSwitcher() {
    const links = document.querySelectorAll("[data-lang-switch]");
    for (const link of links) {
      link.addEventListener("click", (e) => {
        const targetLang = link.dataset.langSwitch;
        if (targetLang) {
          try {
            window.localStorage.setItem(STORAGE_KEY, targetLang);
          } catch {}
        }

        const hash = window.location.hash;
        const href = link.getAttribute("href");
        if (
          hash &&
          href &&
          link.dataset.preserveHash !== "false" &&
          !href.includes("#")
        ) {
          e.preventDefault();
          window.location.assign(`${href}${hash}`);
        }
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initLangSwitcher);
  } else {
    initLangSwitcher();
  }
})();
