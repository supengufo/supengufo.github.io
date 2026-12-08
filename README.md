# supengufo.github.io

Live site: [https://supengufo.github.io](https://supengufo.github.io) (mirror: [https://physis.dev](https://physis.dev))

Personal bilingual engineering portfolio and technical writing on embodied spatial perception, stereo VIO / SLAM, and robotics systems.

## Structure

- `content/`: Obsidian-friendly Markdown & YAML source vault (`site.yaml`, `experience/`, `open-source/`, `articles/`).
- `templates/`: Jinja2 templates for home, writing index, and article detail pages.
- `static/`: Fixed CSS, JS, avatar, Geist font, and self-hosted KaTeX assets.
- `scripts/build_site.py`: Static site generator compiling `content/` + `templates/` + `static/` into `docs/`.
- `scripts/check_resume_copy.py`: Privacy, copy, typography, CDN, line-limit, and asset verification gate.
- `docs/`: Generated static output (ignored in Git; built automatically in GitHub Actions or locally for mirror sync).

## Local Build & Checks

```bash
pip install -r requirements.txt
python3 scripts/build_site.py
python3 scripts/check_resume_copy.py
pytest
```
