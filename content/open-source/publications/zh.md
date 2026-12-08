---
id: publications
papers:
  - id: pub-tim
    year: "2021"
    role: IEEE TIM · 期刊 · 二作
    title: 3-D Dense Rangefinder Sensor With a Low-Cost Scanning Mechanism
    title_lang: en
    tech: "IEEE Transactions on Instrumentation and Measurement (TIM), Vol. 70, pp. 1-11, Art. no. 7500411 (2021) · DOI: 10.1109/TIM.2020.3016415"
    tech_lang: en
    links:
      - label: IEEE Xplore
        url: https://doi.org/10.1109/TIM.2020.3016415
  - id: pub-rcar
    year: "2021"
    role: IEEE RCAR · 会议 · 二作
    title: "Semantic Scan Context: Global Semantic Descriptor for LiDAR-based Place Recognition"
    title_lang: en
    tech: "2021 IEEE International Conference on Real-time Computing and Robotics (RCAR), pp. 251-256 (2021) · DOI: 10.1109/RCAR52367.2021.9517367"
    tech_lang: en
    diagram:
      image: assets/rcar-ssc-diagram.svg
      width: 960
      height: 330
      loading: lazy
      title: Semantic Scan Context 原理流程图
      caption: Semantic Scan Context 原理流程图 · 点击放大查看
      dialog_caption: IEEE RCAR 2021 · 融合 3D 几何结构与 6 类静态语义分布的全局描述子及 Coarse-to-Fine 闭环检索流程。
      source: https://ieeexplore.ieee.org/document/9517367/
      aria_label: 放大查看 Semantic Scan Context 原理流程图
      alt: Semantic Scan Context 原理图：3D LiDAR 点云与 6 类静态语义经极坐标环扇区网格编码为联合描述子矩阵，并通过 Coarse-to-Fine 分层检索与三路加权相似性度量实现闭环判定
    links:
      - label: IEEE Xplore
        url: https://ieeexplore.ieee.org/document/9517367/
      - label: Semantic Scholar
        url: https://www.semanticscholar.org/paper/00041b17a6023fd9e394a08a18a45e011f142c86
---

## pub-tim

针对高线束激光雷达成本高昂的问题，提出由低线束雷达、相机、无刷电机与曲柄连杆扫描机构组成的低成本三维稠密测距传感器，完成高动态点云配准、测量不确定度分析及融合图像的三维目标位姿估计。

## pub-rcar

围绕室外 LiDAR SLAM 闭环检测中纯几何特征易混淆的问题，构建融合 3D 几何结构与 6 类静态语义（树干、杆状物、交通标志、建筑、道路、人行道）分布的全局描述子，并结合 Coarse-to-Fine 分层检索与三路加权相似性度量实现室外大场景闭环重定位。

<!-- obsidian-preview-start -->
![Semantic Scan Context 原理流程图](assets/rcar-ssc-diagram.svg)
<!-- obsidian-preview-end -->
