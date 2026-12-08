---
id: project-slam
era: era-2
period: 2022 至 2024
role: 行泊一体 SLAM 技术负责人
title: 记忆泊车与记忆行车 SLAM 系统
toc_label: 行泊一体 SLAM
tech: 行泊一体 SLAM · NN-Feature 统一前端 · 3D 语义车位建图 · 跨层闭环优化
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

- **行泊一体 SLAM 架构定型与量产落地：**统筹记忆泊车与记忆行车的建图定位架构定型，在车规级算力与存储约束下支撑复杂跨层地库记忆泊车与城市道路记忆行车多车型规模化量产。
- **统一视觉前端与跨时序重定位：**针对行车远距与泊车鱼眼近距的视角及算力矛盾，主导行泊与 VIO 统一 NN-Feature 前端演进，平衡跨光照召回与亚像素跟踪精度；结合几何一致性检验与时序验证，解决地库重复结构与光照突变下的误匹配及重定位难题。
- **语义几何融合建图与跨层闭环优化：**面向跨层坡道与长距行车漂移及车端存储约束，主导设计融合 3D 语义车位、静态道路要素与稀疏视觉特征的轻量化地图表征、跨层闭环位姿图优化及局部增量更新，支撑多层地库长时稳定建图与复用。

<!-- obsidian-preview-start -->
![地下车库记忆泊车 3D 语义建图](assets/slam-garage-map.jpg)
![跨视角特征重定位](assets/slam-reloc-match.jpg)
<!-- obsidian-preview-end -->
