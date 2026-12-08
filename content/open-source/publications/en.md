---
id: publications
papers:
  - id: pub-tim
    year: "2021"
    role: IEEE TIM · Journal · 2nd Author
    title: 3-D Dense Rangefinder Sensor With a Low-Cost Scanning Mechanism
    tech: "IEEE Transactions on Instrumentation and Measurement (TIM), Vol. 70, pp. 1-11, Art. no. 7500411 (2021) · DOI: 10.1109/TIM.2020.3016415"
    links:
      - label: IEEE Xplore
        url: https://doi.org/10.1109/TIM.2020.3016415
  - id: pub-rcar
    year: "2021"
    role: "IEEE RCAR · Conference · 2nd\u00a0Author"
    title: "Semantic Scan Context: Global Semantic Descriptor for LiDAR-based Place Recognition"
    tech: "2021 IEEE International Conference on Real-time Computing and Robotics (RCAR), pp. 251-256 (2021) · DOI: 10.1109/RCAR52367.2021.9517367"
    diagram:
      image: assets/rcar-ssc-diagram-en.svg
      width: 960
      height: 330
      loading: lazy
      title: Semantic Scan Context Pipeline Diagram
      caption: Semantic Scan Context Pipeline · Click to enlarge
      dialog_caption: IEEE RCAR 2021 · Global descriptor fusing 3D geometry with six static semantic classes and coarse-to-fine loop retrieval.
      source: https://ieeexplore.ieee.org/document/9517367/
      aria_label: Enlarge Semantic Scan Context pipeline diagram
      alt: "Semantic Scan Context diagram: 3D LiDAR point cloud and 6 static semantic classes encoded into polar ring-sector descriptor matrix for coarse-to-fine loop closure"
    links:
      - label: IEEE Xplore
        url: https://ieeexplore.ieee.org/document/9517367/
      - label: Semantic Scholar
        url: https://www.semanticscholar.org/paper/00041b17a6023fd9e394a08a18a45e011f142c86
---

## pub-tim

Addressed the high cost of multi-beam LiDARs by designing a low-cost dense 3D rangefinder combining a sparse LiDAR, camera, brushless motor, and crank-rocker scanning mechanism, delivering high-dynamic point-cloud registration, uncertainty modeling, and image-fused 3D object pose estimation.

## pub-rcar

Addressed perceptual aliasing in geometry-only outdoor LiDAR loop closure by fusing 3D structural features with six static semantic classes (trunks, poles, traffic signs, buildings, roads, sidewalks) into a global descriptor, paired with coarse-to-fine retrieval and three-way weighted similarity scoring for outdoor relocalization.

<!-- obsidian-preview-start -->
![Semantic Scan Context Pipeline Diagram](assets/rcar-ssc-diagram-en.svg)
<!-- obsidian-preview-end -->
