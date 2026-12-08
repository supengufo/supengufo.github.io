#!/usr/bin/env python3
"""Static site builder for supengufo.github.io (content/ + templates/ + static/ -> docs/)."""

from __future__ import annotations

import argparse
import datetime
import shutil
import sys
from pathlib import Path
from typing import Any

import yaml
from jinja2 import Environment, FileSystemLoader, select_autoescape

SCRIPT_DIR = Path(__file__).resolve().parent
if str(SCRIPT_DIR) not in sys.path:
    sys.path.insert(0, str(SCRIPT_DIR))

from md_render import (  # noqa: E402
    extract_benchmark_table,
    parse_markdown_file,
    render_article_markdown,
    render_entry_body,
    split_h2_sections,
)


def _copy_tree(src: Path, dst: Path) -> None:
    if not src.exists():
        return
    dst.mkdir(parents=True, exist_ok=True)
    for item in sorted(src.iterdir()):
        if item.name.startswith(".") and item.name != ".nojekyll":
            continue
        target = dst / item.name
        if item.is_dir():
            _copy_tree(item, target)
        elif item.is_file():
            shutil.copy2(item, target)


def _copy_assets_dir(src_assets: Path, dst_assets: Path) -> None:
    if not src_assets.is_dir():
        return
    dst_assets.mkdir(parents=True, exist_ok=True)
    for item in sorted(src_assets.iterdir()):
        if item.name.startswith(".") or not item.is_file():
            continue
        shutil.copy2(item, dst_assets / item.name)


def _load_experience(
    content_dir: Path, lang: str, locale: dict[str, Any], out_assets: Path
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    exp_dir = content_dir / "experience"
    entries_by_era: dict[str, list[dict[str, Any]]] = {}

    for folder in sorted(exp_dir.iterdir()):
        if not folder.is_dir() or folder.name.startswith("_"):
            continue
        md_path = folder / f"{lang}.md"
        if not md_path.is_file():
            continue
        _copy_assets_dir(folder / "assets", out_assets)
        meta, body = parse_markdown_file(md_path)
        layout = meta.get("media_layout", "pair")
        wrapper = "entry-artifact-single" if layout == "single" else "entry-artifact-pair"
        entry = {
            "id": meta["id"],
            "era": meta["era"],
            "period": meta.get("period", ""),
            "role": meta.get("role", ""),
            "status": meta.get("status", ""),
            "title": meta["title"],
            "toc_label": meta.get("toc_label", meta["title"]),
            "tech": meta.get("tech", ""),
            "source_url": meta.get("source_url", ""),
            "source_label": meta.get("source_label", ""),
            "media": meta.get("media", []),
            "media_wrapper_class": wrapper,
            "body_html": render_entry_body(body),
        }
        entries_by_era.setdefault(entry["era"], []).append(entry)

    eras: list[dict[str, Any]] = []
    toc_groups_map: dict[str, dict[str, Any]] = {}
    toc_era_groups: list[dict[str, Any]] = []

    for era_cfg in locale["experience"]["eras"]:
        era_id = era_cfg["id"]
        era_entries = entries_by_era.get(era_id, [])
        eras.append({**era_cfg, "entries": era_entries})

        parent_id = era_cfg.get("toc_parent_era")
        if parent_id and parent_id in toc_groups_map:
            group = toc_groups_map[parent_id]
        else:
            group = {"id": era_id, "label": era_cfg.get("toc_label", era_cfg["org"]), "children": []}
            toc_groups_map[era_id] = group
            toc_era_groups.append(group)
        for entry in era_entries:
            group["children"].append({"id": entry["id"], "label": entry["toc_label"]})

    return eras, toc_era_groups


def _load_open_source(
    content_dir: Path, lang: str, out_assets: Path
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    dc_dir = content_dir / "open-source" / "depth-clustering"
    _copy_assets_dir(dc_dir / "assets", out_assets)
    dc_meta, dc_body = parse_markdown_file(dc_dir / f"{lang}.md")
    dc_prose, benchmarks = extract_benchmark_table(dc_body)
    oss_project = {
        "id": dc_meta["id"],
        "period": dc_meta.get("period", ""),
        "role": dc_meta.get("role", ""),
        "title": dc_meta["title"],
        "title_lang": dc_meta.get("title_lang", ""),
        "benchmark_aria": dc_meta.get("benchmark_aria", ""),
        "benchmarks": benchmarks,
        "tech": dc_meta.get("tech", ""),
        "tech_num": dc_meta.get("tech_num", False),
        "source_url": dc_meta.get("source_url", ""),
        "source_label": dc_meta.get("source_label", ""),
        "media": dc_meta.get("media", []),
        "body_html": render_entry_body(dc_prose),
    }

    pub_dir = content_dir / "open-source" / "publications"
    _copy_assets_dir(pub_dir / "assets", out_assets)
    pub_meta, pub_body = parse_markdown_file(pub_dir / f"{lang}.md")
    pub_sections = split_h2_sections(pub_body)
    publications: list[dict[str, Any]] = []
    for paper in pub_meta.get("papers", []):
        publications.append({**paper, "body_html": pub_sections.get(paper["id"], "")})

    return oss_project, publications


def _format_date(val: Any) -> str:
    if isinstance(val, (datetime.date, datetime.datetime)):
        return val.strftime("%Y-%m-%d")
    return str(val or "")


def _load_articles(content_dir: Path) -> list[dict[str, Any]]:
    articles_dir = content_dir / "articles"
    if not articles_dir.is_dir():
        return []

    records: list[dict[str, Any]] = []
    for folder in sorted(articles_dir.iterdir()):
        if not folder.is_dir() or folder.name.startswith("_"):
            continue
        slug = folder.name
        variants: dict[str, dict[str, Any]] = {}
        for lang in ("zh", "en"):
            md_path = folder / f"{lang}.md"
            if not md_path.is_file():
                continue
            meta, body = parse_markdown_file(md_path)
            if meta.get("draft", False):
                continue
            body_html, toc = render_article_markdown(body)
            variants[lang] = {
                "slug": slug,
                "lang": lang,
                "title": meta.get("title", slug),
                "summary": meta.get("summary", ""),
                "date": _format_date(meta.get("date", "")),
                "tags": list(meta.get("tags") or []),
                "en_visible": meta.get("en_visible", True),
                "body_html": body_html,
                "toc": toc,
            }
        if not variants:
            continue
        sort_date = (variants.get("zh") or variants.get("en") or {}).get("date", "")
        records.append(
            {
                "slug": slug,
                "folder": folder,
                "date": sort_date,
                "variants": variants,
            }
        )

    records.sort(key=lambda r: (r["date"], r["slug"]), reverse=True)
    return records


def _write_html(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content.rstrip() + "\n", encoding="utf-8")


def build_site(
    content_dir: Path, templates_dir: Path, static_dir: Path, out_dir: Path
) -> dict[str, int]:
    """Build complete static site into out_dir."""
    site_cfg = yaml.safe_load((content_dir / "site.yaml").read_text(encoding="utf-8"))
    common = site_cfg["common"]
    locales = site_cfg["locales"]

    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)
    _copy_tree(static_dir, out_dir)

    env = Environment(
        loader=FileSystemLoader(str(templates_dir)),
        autoescape=select_autoescape(["html"]),
        keep_trailing_newline=True,
    )
    home_tpl = env.get_template("home.html")
    writing_idx_tpl = env.get_template("writing_index.html")
    article_tpl = env.get_template("article.html")

    out_assets = out_dir / "assets"
    pages_written = 0

    # 1. Home pages (/ and /en/)
    for lang in ("zh", "en"):
        locale = locales[lang]
        eras, toc_era_groups = _load_experience(content_dir, lang, locale, out_assets)
        oss_project, publications = _load_open_source(content_dir, lang, out_assets)
        is_en = lang == "en"
        ctx = {
            "lang": lang,
            "common": common,
            "locale": locale,
            "is_zh_root": not is_en,
            "asset_prefix": "../" if is_en else "",
            "page_title": locale["title"],
            "page_description": locale["description"],
            "body_class": "",
            "brand_href": "#top",
            "active_nav": "home",
            "nav_work_href": "#experience",
            "nav_writing_href": "writing/",
            "nav_oss_href": "#open-source",
            "nav_about_href": "#about",
            "lang_switch_href": "../" if is_en else "en/",
            "preserve_lang_hash": True,
            "eras": eras,
            "toc_era_groups": toc_era_groups,
            "oss_project": oss_project,
            "publications": publications,
        }
        target = out_dir / "en" / "index.html" if is_en else out_dir / "index.html"
        _write_html(target, home_tpl.render(**ctx))
        pages_written += 1

    # 2. Writing index & articles (/writing/ and /en/writing/)
    articles = _load_articles(content_dir)
    for lang in ("zh", "en"):
        locale = locales[lang]
        is_en = lang == "en"
        index_items: list[dict[str, Any]] = []

        for rec in articles:
            slug = rec["slug"]
            variants = rec["variants"]
            if lang in variants:
                v = variants[lang]
                index_items.append(
                    {
                        "title": v["title"],
                        "summary": v["summary"],
                        "date": v["date"],
                        "tags": v["tags"],
                        "href": f"{slug}/",
                        "lang_badge": "",
                        "content_lang": "",
                    }
                )
            elif is_en and "zh" in variants and variants["zh"].get("en_visible", True):
                v = variants["zh"]
                index_items.append(
                    {
                        "title": v["title"],
                        "summary": v["summary"],
                        "date": v["date"],
                        "tags": v["tags"],
                        "href": f"../../writing/{slug}/",
                        "lang_badge": locale["writing"]["lang_badge_zh"],
                        "content_lang": "zh-CN",
                    }
                )
            elif not is_en and "en" in variants:
                v = variants["en"]
                index_items.append(
                    {
                        "title": v["title"],
                        "summary": v["summary"],
                        "date": v["date"],
                        "tags": v["tags"],
                        "href": f"../en/writing/{slug}/",
                        "lang_badge": locale["writing"]["lang_badge_en"],
                        "content_lang": "en",
                    }
                )

        asset_prefix = "../../" if is_en else "../"
        home_href = "../"
        ctx = {
            "lang": lang,
            "common": common,
            "locale": locale,
            "is_zh_root": False,
            "asset_prefix": asset_prefix,
            "page_title": locale["writing"]["page_title"],
            "page_description": locale["writing"]["description"],
            "body_class": "page-writing",
            "brand_href": home_href,
            "home_href": home_href,
            "active_nav": "writing",
            "nav_work_href": f"{home_href}#experience",
            "nav_writing_href": "./",
            "nav_oss_href": f"{home_href}#open-source",
            "nav_about_href": f"{home_href}#about",
            "lang_switch_href": "../../writing/" if is_en else "../en/writing/",
            "preserve_lang_hash": False,
            "articles": index_items,
        }
        idx_target = (
            out_dir / "en" / "writing" / "index.html"
            if is_en
            else out_dir / "writing" / "index.html"
        )
        _write_html(idx_target, writing_idx_tpl.render(**ctx))
        pages_written += 1

        # Render article detail pages for this language
        for rec in articles:
            slug = rec["slug"]
            variants = rec["variants"]
            if lang not in variants:
                continue
            v = variants[lang]
            other_lang = "zh" if is_en else "en"
            has_other = other_lang in variants
            if is_en:
                lang_href = (
                    f"../../../writing/{slug}/" if has_other else "../../../writing/"
                )
                art_out = out_dir / "en" / "writing" / slug
                art_asset_prefix = "../../../"
                art_home_href = "../../"
            else:
                lang_href = (
                    f"../../en/writing/{slug}/" if has_other else "../../en/writing/"
                )
                art_out = out_dir / "writing" / slug
                art_asset_prefix = "../../"
                art_home_href = "../../"

            _copy_assets_dir(rec["folder"] / "assets", art_out / "assets")
            art_ctx = {
                "lang": lang,
                "common": common,
                "locale": locale,
                "is_zh_root": False,
                "asset_prefix": art_asset_prefix,
                "page_title": f"{v['title']} · {common['brand']}",
                "page_description": v["summary"] or locale["writing"]["description"],
                "body_class": "page-writing",
                "brand_href": art_home_href,
                "home_href": art_home_href,
                "writing_index_href": "../",
                "active_nav": "writing",
                "nav_work_href": f"{art_home_href}#experience",
                "nav_writing_href": "../",
                "nav_oss_href": f"{art_home_href}#open-source",
                "nav_about_href": f"{art_home_href}#about",
                "lang_switch_href": lang_href,
                "preserve_lang_hash": has_other,
                "article": v,
            }
            _write_html(art_out / "index.html", article_tpl.render(**art_ctx))
            pages_written += 1

    return {"pages": pages_written, "articles": len(articles)}


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Build static portfolio site into docs/.")
    parser.add_argument("--content", type=Path, default=root / "content")
    parser.add_argument("--templates", type=Path, default=root / "templates")
    parser.add_argument("--static", type=Path, default=root / "static")
    parser.add_argument("--out", type=Path, default=root / "docs")
    args = parser.parse_args()

    stats = build_site(args.content, args.templates, args.static, args.out)
    print(f"Built {stats['pages']} HTML pages ({stats['articles']} published articles) -> {args.out}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
