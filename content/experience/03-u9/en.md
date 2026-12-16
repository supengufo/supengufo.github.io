---
id: project-u9
era: era-2
period: 2024–2025
role: AD Function Lead · 5-Engineer Cross-Module Team
title: Yangwang U9 High-Speed, High-Dynamic Autonomous Driving
toc_label: Yangwang U9
tech: GNSS/IMU/Wheel/VIO ESKF Localization · Dynamic Process Noise & Chi-Squared Gating · Active Suspension Co-Tuning · Vehicle Integration
source_url: https://www.bilibili.com/video/BV1ykNoeuEsZ/
source_label: Official Source
media_layout: pair
media:
  - type: video_modal
    video: assets/u9-track.mp4
    poster: assets/u9-track.jpg
    width: 852
    height: 480
    duration: "02:00"
    title: Yangwang U9 · Autonomous Track Driving
    caption: Autonomous Track Driving (Official Audio)
    dialog_caption: Official Yangwang demonstration video (original audio), co-developed with OEM and R&D partners for high-dynamic autonomous track driving.
    source: https://www.bilibili.com/video/BV1ykNoeuEsZ/
    aria_label: Play Yangwang U9 autonomous track driving full video
    alt: Yangwang U9 autonomous track driving official demonstration
  - type: video_modal
    video: assets/u9-jump.mp4
    poster: assets/u9-jump.jpg
    width: 852
    height: 480
    duration: "01:41"
    img_class: media-crop-letterbox
    title: Yangwang U9 · Autonomous Obstacle Jump
    caption: 120 km/h Continuous Obstacle Jump (Official Audio)
    dialog_caption: Official Yangwang demonstration video (original audio), clearing over 6 m at 120 km/h with OEM and R&D partners.
    source: https://www.bilibili.com/video/BV1yZrTYrE4q/
    aria_label: Play Yangwang U9 continuous obstacle jump full video
    alt: Yangwang U9 autonomous obstacle jumping official demonstration
---

- **AD Architecture, Team Coordination & OEM Integration:** Served as autonomous-driving function lead responsible for system architecture, task breakdown, and interface design across a 5-engineer team spanning perception, localization, planning/control, and system software; co-tuned active suspension integration with the OEM to validate day/night autonomous circuit driving and 120 km/h continuous obstacle jumps (clearing over 6 m per jump across water pits, spike strips, and colored smoke).
- **High-Dynamic ESKF Multi-Sensor Localization:** Designed and implemented an ESKF fusion localization framework combining GNSS, IMU, wheel odometry, and VIO to handle extreme acceleration, high-curvature cornering, four-wheel airborne phases (loss of wheel-odometry and planar constraints), and high-G landing impacts (transient IMU saturation and motion blur), applying motion-state classification, dynamic process-noise adaptation, and chi-squared residual gating for outlier isolation and rapid re-convergence to preserve non-divergent state estimation and millisecond jump-trigger timing.

<!-- obsidian-preview-start -->
![Yangwang U9 Track](assets/u9-track.jpg)
![Yangwang U9 Jump](assets/u9-jump.jpg)
<!-- obsidian-preview-end -->
