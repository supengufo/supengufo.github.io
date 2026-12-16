---
id: project-spatial
era: era-1
role: Humanoid & Wheeled-Legged Robot SLAM Lead (Senior Algorithm Engineer)
status: Current
title: Multi-Form-Factor Robot SLAM Refactoring, Calibration & Evaluation
toc_label: Multi-Form-Factor SLAM
tech: Multi-Form-Factor SLAM · Ultra-Wide Stereo & IMU Calibration · Multi-Source Time Sync · CI Regression Evaluation
---

- **SLAM Architecture Refactoring:** Addressed the distinct kinematics, sensor suites, and compute constraints of humanoid and wheeled-legged robots by preserving the existing filtering backend while refactoring visual observation matching, mapping, and map-based localization, substantially reducing odometry drift and loop-closed 3D trajectory error.
- **Sensor Selection, Sync & Joint Calibration:** Led selection and evaluation of ultra-wide-FoV stereo cameras and IMUs for humanoid platforms along with multi-source time synchronization; architected factory and online calibration schemes covering high-distortion stereo intrinsics/extrinsics as well as camera-IMU extrinsics and time offsets.
- **Automated Regression Evaluation:** Built a CPU/GPU parallel automated regression evaluation system supporting CI and Daily Builds, completing full-suite regression comparisons within minutes and introducing modular benchmark leaderboards to accelerate daily iteration.
