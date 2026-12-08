"""End-to-end build, LaTeX, media, bilingual fallback, and ratchet tests."""

from __future__ import annotations

import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "scripts"))

import build_site  # noqa: E402
import check_resume_copy  # noqa: E402


def test_production_build_empty_writing_and_ratchet(tmp_path: Path) -> None:
    out_dir = tmp_path / "docs"
    stats = build_site.build_site(
        ROOT / "content", ROOT / "templates", ROOT / "static", out_dir
    )
    assert stats["pages"] == 4
    assert stats["articles"] == 0

    zh_home = (out_dir / "index.html").read_text(encoding="utf-8")
    en_home = (out_dir / "en" / "index.html").read_text(encoding="utf-8")
    assert 'href="writing/"' in zh_home and ">文章<" in zh_home
    assert 'href="writing/"' in en_home and ">Writing<" in en_home
    assert "0.58 ms · 1,713 FPS · 1.09 MB" in zh_home
    assert "2.79 ms · 359 FPS · 3.61 MB" in en_home
    assert "vendor/katex" not in zh_home
    assert "obsidian-preview-start" not in zh_home

    zh_writing = (out_dir / "writing" / "index.html").read_text(encoding="utf-8")
    en_writing = (out_dir / "en" / "writing" / "index.html").read_text(encoding="utf-8")
    assert "writing-empty" in zh_writing
    assert "writing-empty" in en_writing
    assert 'href="../en/writing/"' in zh_writing
    assert 'href="../../writing/"' in en_writing

    errors, _ = check_resume_copy.run_checks(ROOT, out_dir, ROOT / "content")
    assert errors == []


def test_fixture_articles_latex_media_and_bilingual_fallback(tmp_path: Path) -> None:
    content_copy = tmp_path / "content"
    shutil.copytree(ROOT / "content", content_copy)

    # 1. Published ZH-only article with complex LaTeX, code, GFM table, image & MP4
    art_dir = content_copy / "articles" / "vio-calibration-fixture"
    assets_dir = art_dir / "assets"
    assets_dir.mkdir(parents=True)
    (assets_dir / "plot.svg").write_text(
        '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"></svg>',
        encoding="utf-8",
    )
    (assets_dir / "demo.mp4").write_bytes(b"\x00\x00\x00\x18ftypmp42")
    (art_dir / "zh.md").write_text(
        """---
title: 测试文章：时空标定与公式验证
summary: 验证多行公式、代码块、表格、本地图片与视频、以及中英回退。
date: 2026-12-05
tags:
  - VIO
  - Calibration
draft: false
en_visible: true
---

## 数学推导

行内公式包含下划线与上标：$x_{k+1} = F_k x_k + G_k u_k$，且 $a_1 < b_2$。

$$
\\begin{aligned}
H_{mm} \\Delta x_m + H_{mr} \\Delta x_r &= -b_m \\\\
S &= H_{rr} - H_{rm} H_{mm}^{-1} H_{mr}
\\end{aligned}
$$

### 代码与表格

```bash
export VAR_A=$HOME/test_dir
echo "$VAR_A"
```

| 传感器 | 频率 | 误差 |
| --- | --- | --- |
| IMU | 200 Hz | 0.02 deg |
| Stereo | 20 Hz | 0.15 px |

## 本地媒体

![标定曲线示意图](assets/plot.svg)

![在线标定演示](assets/demo.mp4)
""",
        encoding="utf-8",
    )

    # 2. Hidden-in-EN article
    hidden_dir = content_copy / "articles" / "zh-private-note"
    hidden_dir.mkdir(parents=True)
    (hidden_dir / "zh.md").write_text(
        """---
title: 仅中文列表可见笔记
summary: 测试 en_visible 为 false 时不在英文列表展示。
date: 2026-12-01
draft: false
en_visible: false
---

## 正文

简单内容。
""",
        encoding="utf-8",
    )

    # 3. Draft article (should never be published)
    draft_dir = content_copy / "articles" / "unpublished-draft"
    draft_dir.mkdir(parents=True)
    (draft_dir / "zh.md").write_text(
        """---
title: 草稿文章
date: 2026-12-08
draft: true
---

不应生成。
""",
        encoding="utf-8",
    )

    out_dir = tmp_path / "docs"
    stats = build_site.build_site(content_copy, ROOT / "templates", ROOT / "static", out_dir)
    assert stats["articles"] == 2
    assert not (out_dir / "writing" / "unpublished-draft").exists()

    # Verify ZH & EN writing index
    zh_idx = (out_dir / "writing" / "index.html").read_text(encoding="utf-8")
    en_idx = (out_dir / "en" / "writing" / "index.html").read_text(encoding="utf-8")
    assert 'href="vio-calibration-fixture/"' in zh_idx
    assert 'href="zh-private-note/"' in zh_idx
    assert "草稿文章" not in zh_idx

    # EN index shows ZH-only article with ZH badge, hides en_visible=false
    assert 'href="../../writing/vio-calibration-fixture/"' in en_idx
    assert ">ZH<" in en_idx
    assert "zh-private-note" not in en_idx

    # Verify rendered article HTML
    art_html_path = out_dir / "writing" / "vio-calibration-fixture" / "index.html"
    art_html = art_html_path.read_text(encoding="utf-8")
    # Self-hosted KaTeX loaded locally
    assert "../../vendor/katex/katex.min.css" in art_html
    assert "../../vendor/katex/katex.min.js" in art_html
    assert "../../vendor/katex/auto-render.min.js" in art_html
    # Math preserved without Markdown italic corruption
    assert "$x_{k+1} = F_k x_k + G_k u_k$" in art_html
    assert "$a_1 &lt; b_2$" in art_html
    assert '<div class="math-block">$$' in art_html
    assert "H_{mm} \\Delta x_m + H_{mr} \\Delta x_r &amp;= -b_m \\\\" in art_html
    assert "<em>" not in art_html
    # Code block kept intact (not treated as math)
    assert "export VAR_A=$HOME/test_dir" in art_html
    # GFM table wrapped
    assert '<div class="writing-table-wrap"><table>' in art_html
    # Media converted & copied
    assert '<img src="assets/plot.svg" alt="标定曲线示意图" loading="lazy" />' in art_html
    assert (
        '<video controls playsinline preload="metadata" src="assets/demo.mp4" aria-label="在线标定演示"></video>'
        in art_html
    )
    assert (out_dir / "writing" / "vio-calibration-fixture" / "assets" / "plot.svg").is_file()
    assert (out_dir / "writing" / "vio-calibration-fixture" / "assets" / "demo.mp4").is_file()
    # Right-rail TOC populated
    assert 'id="essay-toc"' in art_html
    assert "数学推导" in art_html
    assert "代码与表格" in art_html
    # Language switcher safe fallback to /en/writing/
    assert 'href="../../en/writing/"' in art_html
    assert 'data-preserve-hash="false"' in art_html

    # Full ratchet passes on temporary site with fixture articles
    errors, _ = check_resume_copy.run_checks(ROOT, out_dir, content_copy)
    assert errors == []
