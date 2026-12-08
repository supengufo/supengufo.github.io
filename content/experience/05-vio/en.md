---
id: project-vio
era: era-2
period: 2021–2022
role: Core Algorithm Engineer · Hundreds of Thousands of Units Shipped
title: Mass-Production Stereo VIO & End-to-End Calibration System
toc_label: Stereo VIO
tech: Stereo VIO · Tightly Coupled Wheel Pre-Integration · Square-Root QR Marginalization (FP32) · Multi-Temp & Schur Self-Calibration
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

- **Tightly Coupled Automotive Stereo VIO & Data-Driven Iteration:** Architected the production sliding-window nonlinear optimization backend tightly coupling stereo vision, IMU, and wheel-odometry pre-integration; introduced Square-Root QR Marginalization to improve numerical conditioning and transition the backend from FP64 to FP32 without accuracy loss; combined FEJ nullspace consistency, robust kernel reweighting, and field-failure recall loops to drive long-tail accuracy and stability.
- **End-to-End Factory Calibration & Online Self-Calibration:** Led IMU hardware selection and full-pipeline calibration architecture, designing single-sensor divide-and-conquer factory calibration, multi-temperature thermal compensation, and observability-gated (Schur-complement) online self-calibration, alongside production yield gating and long-tail root-cause loops supporting hundreds of thousands of factory-installed vehicles.

<!-- obsidian-preview-start -->
![Multi-camera optical-flow tracking](assets/vio-tracking-demo.jpg)
![Automated factory calibration station](assets/vio-calib-rig.jpg)
<!-- obsidian-preview-end -->
