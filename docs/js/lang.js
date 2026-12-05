(() => {
  "use strict";

  const STORAGE_KEY = "site_lang";

  window.SITE_I18N = {
    zh: {
      ui: {
        playVideo: "▶ 播放视频",
        previewTitle: "媒体预览",
        copiedEmail: "已复制邮箱",
        revealedEmail: "已显示邮箱",
        copiedStatus: (email) => `已复制邮箱 ${email}`,
        contactStatus: (email) => `联系邮箱 ${email}`,
        tocCollapse: "收起",
        tocExpand: "目录 +",
      },
      heroModes: {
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
      },
      lidarModes: {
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
      },
    },
    en: {
      ui: {
        playVideo: "▶ Play Video",
        previewTitle: "Media Preview",
        copiedEmail: "Email Copied",
        revealedEmail: "Email Revealed",
        copiedStatus: (email) => `Copied email ${email}`,
        contactStatus: (email) => `Contact email ${email}`,
        tocCollapse: "Hide",
        tocExpand: "Contents +",
      },
      heroModes: {
        track: {
          img: "assets/u9-track.jpg",
          alt: "Yangwang U9 autonomous track driving official demonstration",
          crop: false,
          video: "assets/u9-track.mp4",
          poster: "assets/u9-track.jpg",
          duration: "02:00",
          title: "Yangwang U9 · Autonomous Track Driving",
          sub: "AD Lead · Official Public Demo",
          caption:
            "Official Yangwang demonstration video (original audio), co-developed with OEM and R&D partners for high-dynamic autonomous track driving.",
          source: "https://www.bilibili.com/video/BV1ykNoeuEsZ/",
        },
        jump: {
          img: "assets/u9-jump.jpg",
          alt: "Yangwang U9 autonomous obstacle jumping official demonstration",
          crop: true,
          video: "assets/u9-jump.mp4",
          poster: "assets/u9-jump.jpg",
          duration: "01:41",
          title: "Yangwang U9 · Autonomous Obstacle Jump",
          sub: "AD Lead · 120 km/h · Over 6 m Cleared",
          caption:
            "Official Yangwang demonstration video (original audio), clearing over 6 m at 120 km/h with OEM and R&D partners.",
          source: "https://www.bilibili.com/video/BV1yZrTYrE4q/",
        },
      },
      lidarModes: {
        clustering: {
          src: "assets/clustering-demo.mp4",
          poster: "assets/clustering-poster.jpg",
          title: "depth_clustering_ros · KITTI HDL-64E Point-Cloud Clustering",
          caption:
            "KITTI Velodyne HDL-64E benchmark: pure C++17 lightweight core library for 3D instance clustering, bounding boxes, and BEV projection.",
          meta: "KITTI HDL-64E · 3D Instance Clustering & BEV",
        },
        ground: {
          src: "assets/ground-demo.mp4",
          poster: "assets/ground-poster.jpg",
          title: "depth_clustering_ros · KITTI HDL-64E Ground Segmentation",
          caption:
            "KITTI HDL-64E benchmark: pitch-angle estimation and 5-point Savitzky-Golay filtered BFS ground removal.",
          meta: "KITTI HDL-64E · Pitch Estimation & 5-Point SG Ground Removal",
        },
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
