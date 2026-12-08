---
id: project-vio
era: era-2
period: 2021 至 2022
role: 核心算法工程师 · 数十万台级前装量产
title: 双目 VIO 核心算法与全链路标定系统
toc_label: 双目 VIO 与标定
tech: 双目 VIO · 轮速预积分紧耦合 · QR 边缘化 (FP32) · 多温区标定与 Schur 补自标定 · 异常 Case 数据闭环
media_layout: pair
media:
  - type: loop_video
    video: assets/vio-tracking-demo.mp4
    poster: assets/vio-tracking-demo.jpg
    box_class: artifact-loop-wide artifact-loop-contain
    caption: 多视角视觉里程计光流追踪与 3D 语义建图实时输出
    aria_label: 多视角视觉里程计光流追踪与 3D 语义建图实时输出
  - type: loop_video
    video: assets/vio-calib-rig.mp4
    poster: assets/vio-calib-rig.jpg
    box_class: artifact-loop-wide
    caption: 双目/多传感器模组自动化产线标定工位
    aria_label: 双目/多传感器模组自动化产线标定工位
---

- **车规双目 VIO 紧耦合架构与数据迭代：**主导前装滑窗非线性优化架构设计，实现双目、IMU 与轮速预积分紧耦合；引入基于 QR 边缘化（QR Marginalization）的后端求解，改善数值条件数并实现后端从 FP64 到 FP32 的精度无损降载；结合 FEJ 零空间保真、鲁棒核重加权与量产异常 Case 召回验证闭环，持续驱动复杂长尾工况下的精度与稳定性迭代。
- **全链路产线标定与在线自标定体系：**主导 IMU 硬件选型及全链路标定架构，设计单传感器分治与多温区温补的产线标定方案，以及基于可观性（Schur 补）激励门控的在线自标定算法，建立面向大规模制造的产线质量闭环与长尾归因机制，支撑数十万台级前装量产交付。

<!-- obsidian-preview-start -->
![多视角视觉里程计光流追踪](assets/vio-tracking-demo.jpg)
![双目/多传感器模组自动化产线标定工位](assets/vio-calib-rig.jpg)
<!-- obsidian-preview-end -->
