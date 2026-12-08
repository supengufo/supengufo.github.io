# 内容写作与发版速查（Obsidian Vault）

本目录 `content/` 可直接作为独立 Obsidian Vault 打开。以 `_` 开头的文件与目录仅用于阅读预览或模板，构建器会自动跳过。

## 目录分工

- `site.yaml`：全站双语 Hero、导航、关于我（Now）、页脚与邮箱 Base64 配置。
- `experience/<序号-slug>/`：每段经历一个目录，含 `zh.md`、`en.md` 与同级 `assets/` 媒体。
- `open-source/`：开源项目（`depth-clustering` 的性能基准直接写 Markdown 表格）与论文列表。
- `articles/<slug>/`：文章区，每篇文章独立目录，含 `zh.md`（可选 `en.md`）与 `assets/`。
- `_预览总览-ZH.md` / `_预览总览-EN.md`：在 Obsidian 中一页通读全部经历与开源内容。

## 新增一篇文章

1. 复制 `articles/_template/` 为 `articles/<your-slug>/`。
2. 编辑 `zh.md`（需要英文版时再补充 `en.md`），图片与 MP4 视频放入同级 `assets/` 并用标准相对路径引用：
   - 图片：`![图注](assets/fig.png)`
   - 视频：`![演示](assets/demo.mp4)`（构建时自动渲染为原生 `<video controls>`）
   - 公式：行内 `$...$`、块级 `$$...$$`（由本地自托管 KaTeX 渲染，无外部 CDN）。
3. 准备发布时将 Frontmatter 中 `draft: true` 改为 `draft: false`。
   - 仅有中文版时，中文 `/writing/` 正常显示；英文 `/en/writing/` 默认带 `ZH` 徽标指向中文页（设置 `en_visible: false` 可在英文列表隐藏）。

## 本地构建与质量检查

```bash
python3 scripts/build_site.py        # 编译生成纯静态 docs/
python3 scripts/check_resume_copy.py # 隐私、禁用词、排版、行数与全资产门禁
```

推送至 `main` 后，GitHub Actions 会自动执行构建、门禁检查并部署 GitHub Pages。
国内镜像同步时先在本地运行 `python3 scripts/build_site.py` 生成最新 `docs/`，再执行同步脚本。
