---
id: project-vio
era: era-2
period: 2021–2022
role: Stereo VIO & Calibration Subsystem Lead · TI TDA4 · Hundreds of Thousands Shipped
title: Mass-Production Stereo VIO & End-to-End Calibration System
toc_label: Stereo VIO & Calibration
tech: TI TDA4 Stereo VIO · QR Marginalization (FP32) · Factory Calibration Fixtures & Specs · Schur Self-Calibration · MEMS IMU & 8D Quality
media_layout: pair
media:
  - type: loop_video
    video: assets/vio-tracking-demo.mp4
    poster: assets/vio-tracking-demo.jpg
    box_class: artifact-loop-wide artifact-loop-contain
    caption: Multi-camera optical-flow tracking & real-time 3D odometry
    aria_label: Multi-camera optical-flow tracking and real-time 3D odometry
  - type: loop_video
    video: assets/vio-calib-rig.mp4
    poster: assets/vio-calib-rig.jpg
    box_class: artifact-loop-wide
    caption: Automated factory calibration station for stereo/multi-sensor modules
    aria_label: Automated factory calibration station for stereo and multi-sensor modules
---

- **TI TDA4 Tightly Coupled Stereo VIO:** Led frontend and backend development for sliding-window stereo/IMU/wheel-odometry VIO; on TI TDA4, combined Square-Root QR Marginalization with FEJ nullspace consistency and robust kernel reweighting to convert the backend from FP64 to FP32, matching trajectory accuracy while reducing single-core CPU usage from 20% to 17% across hundreds of thousands of factory-installed vehicles.
- **Module-Level Factory & Online Road Self-Calibration:** Owned end-to-end module-level stereo and IMU factory calibration covering site planning, calibration target and mechanical fixture design, solver algorithms, technical specifications, and acceptance criteria; implemented online road self-calibration jointly estimating relative stereo roll/pitch and stereo-IMU extrinsics, with Schur-complement observability checks for safe updates under weak excitation.
- **Automotive MEMS IMU Qualification & Lifecycle Quality Monitoring:** Led automotive MEMS IMU selection and localization-oriented validation workflows, optimizing BOM cost while preserving localization accuracy; conducted root-cause analysis on long-term thermal and mechanical stress degradation in IMUs and cameras, collaborating with suppliers through the 8D quality process to isolate failure mechanisms and strengthen full-lifecycle sensor validity monitoring.

<!-- obsidian-preview-start -->
![Multi-camera optical-flow tracking](assets/vio-tracking-demo.jpg)
![Automated factory calibration station](assets/vio-calib-rig.jpg)
<!-- obsidian-preview-end -->
