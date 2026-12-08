---
title: 文章标题模板
summary: 用一到两句话概括核心工程问题、方法与结论。
date: 2026-12-01
tags:
  - VIO
  - Calibration
draft: true
en_visible: true
---

## 引言

这里写正文，支持标准 Markdown 语法、代码块、表格与 LaTeX 公式。

行内公式示例：状态向量 $x_k = [p_k, v_k, q_k, b_g, b_a]^\top$，块级公式示例：

$$
\min_{\mathbf{x}} \sum_{i} \rho\left( \| r_i(\mathbf{x}) \|_{\Sigma_i}^2 \right)
$$

## 系统与实验

本地图片直接放进同级 `assets/` 并用相对路径引用：

```markdown
![示意说明](assets/figure.png)
![演示视频](assets/demo.mp4)
```

| 指标 | 基线方案 | 改进方案 |
| --- | --- | --- |
| 均方根误差 | 1.20% | 0.42% |
