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
      europeModes: {
        munich: {
          img: "assets/europe-munich.jpg",
          alt: "ID. Buzz 慕尼黑城区实测官方演示画面",
          video: "assets/europe-munich.mp4",
          poster: "assets/europe-munich.jpg",
          duration: "03:48",
          title: "慕尼黑城区实测 · ID. Buzz 欧洲路测",
          sub: "慕尼黑城区复杂路况 · ID. Buzz 实测演示（官方原声）",
          caption:
            "ID. Buzz 慕尼黑城区复杂路况实车演示（B 站官方公开视频，保留原声），与 20 余位跨职能伙伴协同完成。",
          source: "https://www.bilibili.com/video/BV1oQJ66tE7j/",
          ariaLabel: "播放慕尼黑城区 ID. Buzz 实测完整视频",
        },
        autobahn: {
          img: "assets/europe-autobahn.jpg",
          alt: "德国高速 Autobahn 巡航与复杂工况实测演示画面",
          video: "assets/europe-autobahn.mp4",
          poster: "assets/europe-autobahn.jpg",
          duration: "03:20",
          title: "德国高速 Autobahn 与复杂工况实测",
          sub: "德国高速 Autobahn 120 km/h · 匝道汇流 · 隧道无 GPS 定位与施工区绕行（精剪原声）",
          caption:
            "德国高速 Autobahn 120 km/h 巡航、左侧加塞应对、大曲率匝道汇流、隧道无 GPS 多传感器融合定位及施工区黄线绕行精剪实测（B 站官方公开视频，保留原声）。",
          source: "https://www.bilibili.com/video/BV1rzHazaESF/",
          ariaLabel: "播放德国高速 Autobahn 与复杂工况精剪实测视频",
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
      europeModes: {
        munich: {
          img: "assets/europe-munich.jpg",
          alt: "ID. Buzz Munich urban road validation demonstration frame",
          video: "assets/europe-munich.mp4",
          poster: "assets/europe-munich.jpg",
          duration: "03:48",
          title: "Munich Urban Road Test · ID. Buzz Validation",
          sub: "Munich Urban Road Test · ID. Buzz Validation (Official Audio)",
          caption:
            "ID. Buzz road validation across complex Munich urban scenarios (official public Bilibili video, original audio), delivered with 20+ cross-functional partners.",
          source: "https://www.bilibili.com/video/BV1oQJ66tE7j/",
          ariaLabel: "Play Munich urban road test video",
        },
        autobahn: {
          img: "assets/europe-autobahn.jpg",
          alt: "German Autobahn 120 km/h cruise and complex scenarios road test frame",
          video: "assets/europe-autobahn.mp4",
          poster: "assets/europe-autobahn.jpg",
          duration: "03:20",
          title: "German Autobahn & Complex Scenarios",
          sub: "Autobahn 120 km/h · Ramp Merge · GPS-Denied Tunnel Fusion & Work Zone (Edited Audio)",
          caption:
            "Edited road-test highlights covering German Autobahn 120 km/h cruise, left cut-in handling, curved ramp merging, GPS-denied tunnel multi-sensor localization, yellow-line work zone, and pedestrian yielding (official Bilibili source, original audio).",
          source: "https://www.bilibili.com/video/BV1rzHazaESF/",
          ariaLabel: "Play German Autobahn and complex scenarios road test video",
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
