---
id: project-slam
era: era-2
period: 2022 至 2024
role: 行泊一体 SLAM 技术负责人 · 3 人定位建图小组 · 多款前装车型量产
title: 记忆泊车与记忆行车 SLAM 系统
toc_label: 行泊一体 SLAM
tech: 行泊一体 SLAM · 关键帧 SuperPoint + KLT 共用前端 · 道路语义图匹配定位 · 跨层闭环优化
media_layout: pair
media:
  - type: loop_video
    video: assets/slam-garage-map.mp4
    poster: assets/slam-garage-map.jpg
    box_class: artifact-loop-box
    caption: 地下车库记忆泊车 3D 语义建图与闭环定位
    aria_label: 地下车库记忆泊车 3D 语义建图与闭环定位
  - type: loop_video
    video: assets/slam-reloc-match.mp4
    poster: assets/slam-reloc-match.jpg
    box_class: artifact-loop-box artifact-loop-contain
    caption: 跨视角特征重定位与 3D 稀疏点云轨迹匹配
    aria_label: 跨视角特征重定位与 3D 稀疏点云轨迹匹配
---

- **记忆行车道路语义地图定位：**带领 3 人定位建图小组推进记忆行车与记忆泊车量产落地；针对城市道路场景，负责道路语义地图定位，通过图匹配（Graph Matching）建立静态感知元素与地图的位姿关联，并由独立后端联合优化多帧观测，提升复杂路况下的定位稳定性。
- **关键帧 SuperPoint + KLT 共用视觉前端：**针对行车远距、泊车鱼眼近距与 VIO 的视角及算力矛盾，主导共用视觉前端重构，升级为关键帧 SuperPoint + KLT 方案，在保证精度稳中有升的同时降低算力负载、代码复杂度与维护成本，上线后标定模块亦复用该前端；结合几何一致性检验与时序验证解决地库重复结构与光照突变重定位难题。
- **记忆泊车轻量化建图与跨层闭环：**面向跨层坡道漂移与车端存储约束，主导融合 3D 语义车位、静态道路要素与稀疏视觉特征的轻量化建图、跨层闭环位姿图优化及局部增量更新，支撑多款前装车型规模化量产交付。

<!-- obsidian-preview-start -->
![地下车库记忆泊车 3D 语义建图](assets/slam-garage-map.jpg)
![跨视角特征重定位](assets/slam-reloc-match.jpg)
<!-- obsidian-preview-end -->
