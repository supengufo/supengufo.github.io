---
id: oss-project
period: Open Source
role: C++ · ROS · GitHub
title: depth_clustering_ros
benchmark_aria: Single-core CPU performance benchmarks
tech: 93 Stars · Pure C++17 · Contiguous Memory · Real-Time LiDAR Segmentation
tech_num: true
source_url: https://github.com/supengufo/depth_clustering_ros
source_label: GitHub Repository
media_layout: pair
media:
  - type: loop_video
    video: assets/ground-demo.mp4
    poster: assets/ground-poster.jpg
    box_class: artifact-loop-wide artifact-loop-contain
    caption: Real-time ground segmentation
    aria_label: Real-time ground segmentation
  - type: loop_video
    video: assets/clustering-demo.mp4
    poster: assets/clustering-poster.jpg
    box_class: artifact-loop-wide
    caption: Fast range-image instance clustering
    aria_label: Fast range-image instance clustering
---

Lightweight pure C++17 core library for 3D LiDAR ground removal and instance clustering, decoupled from heavy PCL, OpenCV, and ROS dependencies, using pre-allocated contiguous memory and multi-beam sensor configurations. Single-core throughput runs two orders of magnitude faster than a 10 Hz LiDAR scan, leaving generous compute headroom for downstream perception.

| Benchmark | Latency | Throughput | Memory |
| --- | --- | --- | --- |
| nuScenes 32-beam (Single-Core) | 0.58 ms | 1,713 FPS | 1.09 MB |
| KITTI 64-beam (Single-Core) | 2.79 ms | 359 FPS | 3.61 MB |

<!-- obsidian-preview-start -->
![Real-time ground segmentation](assets/ground-poster.jpg)
![Fast range-image instance clustering](assets/clustering-poster.jpg)
<!-- obsidian-preview-end -->
