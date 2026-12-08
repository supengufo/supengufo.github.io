---
id: oss-project
period: 开源项目
role: C++ · ROS · GitHub
title: depth_clustering_ros
title_lang: en
benchmark_aria: 单核性能实测基准
tech: 93 Stars · C++17 轻量化 · 预分配连续内存 · 实时点云分割
tech_num: true
source_url: https://github.com/supengufo/depth_clustering_ros
source_label: GitHub 仓库
media_layout: pair
media:
  - type: loop_video
    video: assets/ground-demo.mp4
    poster: assets/ground-poster.jpg
    box_class: artifact-loop-wide artifact-loop-contain
    caption: 实时地面点云分割
    aria_label: 实时地面点云分割
  - type: loop_video
    video: assets/clustering-demo.mp4
    poster: assets/clustering-poster.jpg
    box_class: artifact-loop-wide
    caption: Range-Image 快速实例聚类
    aria_label: Range-Image 快速实例聚类
---

纯 C++17 轻量化实现（解耦 PCL / OpenCV / ROS 等重型框架）的三维激光点云地面剔除与实例聚类核心库，采用预分配连续内存、支持多线束通用配置；单核 CPU 吞吐较 10 Hz 激光雷达采样快两个数量级，为下游感知留出充裕算力余量。

| 数据集 | 单帧耗时 | 吞吐 | 内存占用 |
| --- | --- | --- | --- |
| nuScenes 32 线（单核实测） | 0.58 ms | 1,713 FPS | 1.09 MB |
| KITTI 64 线（单核实测） | 2.79 ms | 359 FPS | 3.61 MB |

<!-- obsidian-preview-start -->
![实时地面点云分割](assets/ground-poster.jpg)
![Range-Image 快速实例聚类](assets/clustering-poster.jpg)
<!-- obsidian-preview-end -->
