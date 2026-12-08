---
id: project-u9
era: era-2
period: 2024–2025
role: AD Project Lead · 4–5 Cross-Module Engineers
title: Yangwang U9 High-Speed, High-Dynamic Autonomous Driving
toc_label: Yangwang U9
tech: Multi-Sensor Fusion Localization · Motion-State & Chi-Squared Gating · Active Suspension Co-Control · Vehicle Integration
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

- **Cross-Module System Design & Full-Vehicle Delivery:** Collaborated with 4–5 cross-module engineers and OEM teams to lead the autonomous-driving architecture for day/night and challenging-lighting circuit driving, plus continuous obstacle jumping at 120 km/h (clearing over 6 m per jump across water pits, spike strips, and colored smoke), integrating perception, localization, planning, and active chassis suspension on production vehicles.
- **Extreme-Dynamics Multi-Sensor Localization:** Led core multi-sensor fusion localization under extreme acceleration, high-curvature cornering, four-wheel airborne phases (instantaneous loss of wheel-odometry and planar motion constraints), and high-G landing impacts (transient IMU saturation and motion blur), designing motion-state classification and chi-squared residual gating for outlier isolation and rapid re-convergence to maintain non-divergent state estimation, stable high-speed tracking, and millisecond jump-trigger timing.

<!-- obsidian-preview-start -->
![Yangwang U9 Track](assets/u9-track.jpg)
![Yangwang U9 Jump](assets/u9-jump.jpg)
<!-- obsidian-preview-end -->
