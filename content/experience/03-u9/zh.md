---
id: project-u9
era: era-2
period: 2024 至 2025
role: 智驾侧功能负责人 · 5 人跨模块研发团队
title: 仰望 U9 高速高动态无人驾驶系统
toc_label: 仰望 U9
tech: GNSS/IMU/轮速/VIO ESKF 融合定位 · 动态过程噪声与卡方门控 · 主动悬架联调 · 整车集成
source_url: https://www.bilibili.com/video/BV1ykNoeuEsZ/
source_label: 查看官方来源
media_layout: pair
media:
  - type: video_modal
    video: assets/u9-track.mp4
    poster: assets/u9-track.jpg
    width: 852
    height: 480
    duration: "02:00"
    title: 仰望 U9 · 赛道无人驾驶
    caption: 赛道无人驾驶（官方原声）
    dialog_caption: 仰望汽车官方公开演示完整视频（保留原声），与主机厂及研发伙伴协同完成高动态赛道无人驾驶。
    source: https://www.bilibili.com/video/BV1ykNoeuEsZ/
    aria_label: 播放仰望 U9 赛道无人驾驶完整视频
    alt: 仰望 U9 赛道无人驾驶官方演示画面
  - type: video_modal
    video: assets/u9-jump.mp4
    poster: assets/u9-jump.jpg
    width: 852
    height: 480
    duration: "01:41"
    img_class: media-crop-letterbox
    title: 仰望 U9 · 飞跃障碍
    caption: 120 km/h 连续飞跃障碍（官方原声）
    dialog_caption: 仰望汽车官方公开演示完整视频（保留原声），120 km/h 连续飞跃超 6 米，与主机厂及研发伙伴协同完成。
    source: https://www.bilibili.com/video/BV1yZrTYrE4q/
    aria_label: 播放仰望 U9 飞跃障碍完整视频
    alt: 仰望 U9 飞跃道路障碍的官方演示画面
---

- **智驾侧架构分工与主机厂联调：**担任智驾侧功能负责人，负责功能架构、任务分工与接口设计，协调感知、定位、规划控制与系统软件 5 人跨模块研发团队，与主机厂完成主动悬架联调，交付专业赛道昼夜及复杂光照无人驾驶与 120 km/h 连续飞跃障碍（单次飞跃超 6 米，连续跨越水坑、钉子阵及彩烟区）实车验证。
- **高动态 ESKF 多源融合定位：**设计实现 GNSS / IMU / 轮速 / VIO 的 ESKF 融合定位框架，针对高速急加减速、大曲率过弯、四轮离地滞空（轮速与平面运动约束瞬时失效）及着陆高 G 冲击（IMU 瞬态饱和与图像模糊）等极端工况，结合运动状态判别、动态过程噪声调节与残差卡方门控实现异常观测隔离与快速重收敛，保障状态估计不发散、高速轨迹跟踪稳定及毫秒级起跳触发精度。

<!-- obsidian-preview-start -->
![仰望 U9 赛道无人驾驶](assets/u9-track.jpg)
![仰望 U9 飞跃障碍](assets/u9-jump.jpg)
<!-- obsidian-preview-end -->
