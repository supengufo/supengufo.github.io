---
id: project-slam
era: era-2
period: 2022–2024
role: Technical Lead · Integrated SLAM · 3-Engineer Team · Multi-Model Production
title: Memory Parking & Memory Driving Integrated SLAM System
toc_label: Integrated SLAM
tech: Integrated Driving-Parking SLAM · Keyframe SuperPoint + KLT Shared Frontend · Road Semantic Graph Matching · Multi-Floor Loop Closure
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

- **Memory Driving Road Semantic Map Localization:** Led a 3-engineer localization and mapping team delivering integrated driving and parking SLAM across multiple mass-production vehicle models; owned road semantic map localization using Graph Matching to associate static perception elements with map poses, backed by an independent backend performing multi-frame joint optimization for stable urban localization.
- **Keyframe SuperPoint + KLT Shared Visual Frontend:** Refactored the shared visual frontend across driving, parking, and VIO into a keyframe SuperPoint + KLT pipeline, lowering compute load, codebase complexity, and maintenance cost while maintaining accuracy; after launch, the calibration module also reused this frontend, paired with geometric consistency and temporal verification to handle repetitive garages and abrupt lighting shifts.
- **Lightweight Memory Parking Mapping & Multi-Floor Loop Closure:** Addressed multi-floor ramp drift and onboard storage budgets with a lightweight map fusing 3D semantic parking slots, static road elements, and sparse visual features, backed by multi-floor pose-graph loop closure and local incremental map updates for reliable production deployment.

<!-- obsidian-preview-start -->
![Underground Garage 3D Semantic Mapping](assets/slam-garage-map.jpg)
![Cross-View Relocalization](assets/slam-reloc-match.jpg)
<!-- obsidian-preview-end -->
