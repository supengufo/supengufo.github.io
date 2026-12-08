---
id: project-slam
era: era-2
period: 2022–2024
role: Technical Lead · Integrated Driving & Parking SLAM
title: Memory Parking & Memory Driving Integrated SLAM System
toc_label: Integrated SLAM
tech: Integrated Driving-Parking SLAM · Unified NN-Feature Frontend · 3D Semantic Slot Mapping · Multi-Floor Loop Closure
media_layout: pair
media:
  - type: loop_video
    video: assets/slam-garage-map.mp4
    poster: assets/slam-garage-map.jpg
    box_class: artifact-loop-box
    caption: Underground garage 3D semantic mapping & loop closure
    aria_label: Underground garage 3D semantic mapping and loop closure
  - type: loop_video
    video: assets/slam-reloc-match.mp4
    poster: assets/slam-reloc-match.jpg
    box_class: artifact-loop-box artifact-loop-contain
    caption: Cross-view feature relocalization & 3D sparse map matching
    aria_label: Cross-view feature relocalization and 3D sparse map matching
---

- **Integrated Driving-Parking SLAM Architecture & Production Rollout:** Defined the unified mapping and localization architecture for Memory Parking and Memory Driving, delivering multi-floor underground garage parking and urban memory driving across multiple mass-production vehicle lines under strict automotive compute and storage budgets.
- **Unified Visual Frontend & Cross-Temporal Relocalization:** Resolved the field-of-view and compute tension between long-range driving cameras and close-range fisheye parking cameras by unifying driving, parking, and VIO onto a single NN-Feature frontend, balancing cross-illumination recall with sub-pixel tracking accuracy; paired geometric consistency checks with temporal verification to eliminate false matches in repetitive garages and abrupt lighting shifts.
- **Semantic-Geometric Mapping & Multi-Floor Loop Closure:** Addressed multi-floor ramp drift, long-route accumulation, and onboard storage constraints with a lightweight map combining 3D semantic parking slots, static road elements, and sparse visual features, backed by multi-floor pose-graph optimization and local incremental map updates for reliable long-term reuse.

<!-- obsidian-preview-start -->
![Underground Garage 3D Semantic Mapping](assets/slam-garage-map.jpg)
![Cross-View Relocalization](assets/slam-reloc-match.jpg)
<!-- obsidian-preview-end -->
