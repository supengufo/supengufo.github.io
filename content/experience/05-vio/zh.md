---
id: project-vio
era: era-2
period: 2021 至 2022
role: 双目 VIO 与标定子系统负责人 · TI TDA4 数十万台前装量产
title: 双目 VIO 核心算法与全链路标定系统
toc_label: 双目 VIO 与标定
tech: TI TDA4 双目 VIO · QR 边缘化 (FP32) · 模组产线标定与工装规格书 · Schur 补在线自标定 · MEMS IMU 导入与 8D 质量分析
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

- **TI TDA4 紧耦合双目 VIO 量产：**负责双目、IMU 与轮速预积分紧耦合滑窗 VIO 前后端算法研发；在 TI TDA4 平台引入 QR 边缘化配合 FEJ 零空间保真与鲁棒核重加权，将后端求解由 FP64 转为 FP32，轨迹精度持平的同时单核 CPU 占用由 20% 降至 17%，支撑数十万台级前装量产。
- **模组产线标定与道路在线自标定：**负责模组级双目内外参与 IMU 产线标定全链路落地，涵盖标定场地规划、标定板与工装机械结构设计、求解算法开发及技术规格书与验收标准制定；在里程计中联合估计左右相机相对横滚/俯仰角及双目-IMU 外参，基于 Schur 补评估可观性，设计运动激励不足时的安全参数更新机制。
- **车载 MEMS IMU 导入与长尾质量监控：**主导车载 MEMS IMU 选型与面向定位算法的导入验证流程，在保障定位精度的前提下实现 BOM 成本优化；负责 IMU 与相机长期温度及应力退化根因分析，通过 8D 质量流程与供应链协同定位器件失效机理，完善定位相关传感器的全生命周期有效性监控。

<!-- obsidian-preview-start -->
![多视角视觉里程计光流追踪](assets/vio-tracking-demo.jpg)
![双目/多传感器模组自动化产线标定工位](assets/vio-calib-rig.jpg)
<!-- obsidian-preview-end -->
