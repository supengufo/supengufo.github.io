"""Markdown, frontmatter, benchmark-table, and LaTeX-safe article rendering."""

from __future__ import annotations

import html
import re
from pathlib import Path
from typing import Any

import markdown
import yaml

FRONTMATTER_RE = re.compile(r"\A---\s*\n(.*?)\n---\s*\n?(.*)\Z", re.DOTALL)
OBSIDIAN_PREVIEW_RE = re.compile(
    r"<!--\s*obsidian-preview-start\s*-->.*?<!--\s*obsidian-preview-end\s*-->",
    re.DOTALL,
)
FENCED_CODE_RE = re.compile(r"(```[^\n]*\n.*?\n```|~~~[^\n]*\n.*?\n~~~)", re.DOTALL)
INLINE_CODE_RE = re.compile(r"(`+[^`\n]+?`+)")
DISPLAY_MATH_RE = re.compile(r"(?<!\\)\$\$(.+?)(?<!\\)\$\$", re.DOTALL)
INLINE_MATH_RE = re.compile(r"(?<!\\)(?<!\$)\$(?!\s)([^$\n]+?)(?<!\s)(?<!\\)\$(?!\$)")

VIDEO_EXTS = (".mp4", ".webm", ".mov")
FIGURE_IMG_P_RE = re.compile(
    r"<p>\s*<img\s+([^>]*?)/?>\s*</p>", re.IGNORECASE
)
ATTR_RE = re.compile(r'([a-zA-Z_:][-a-zA-Z0-9_:.]*)\s*=\s*"([^"]*)"')
HEADING_RE = re.compile(r"<h([23])>(.*?)</h\1>", re.DOTALL)
TAG_STRIP_RE = re.compile(r"<[^>]+>")


def parse_markdown_file(path: Path) -> tuple[dict[str, Any], str]:
    """Parse YAML frontmatter and strip Obsidian-only preview blocks."""
    raw = path.read_text(encoding="utf-8")
    match = FRONTMATTER_RE.match(raw)
    if match:
        meta = yaml.safe_load(match.group(1)) or {}
        body = match.group(2)
    else:
        meta = {}
        body = raw
    body = OBSIDIAN_PREVIEW_RE.sub("", body).strip()
    return meta, body


def render_entry_body(body: str) -> str:
    """Render an experience or open-source markdown body with portfolio classes."""
    if not body.strip():
        return ""
    rendered = markdown.markdown(body, extensions=["sane_lists"])
    rendered = rendered.replace("<ul>", '<ul class="entry-list">')
    rendered = rendered.replace("<p>", '<p class="entry-body">')
    return rendered


def extract_benchmark_table(body: str) -> tuple[str, list[dict[str, str]]]:
    """Extract a standard Markdown table into benchmark rows and return remaining body."""
    lines = body.splitlines()
    out_lines: list[str] = []
    benchmarks: list[dict[str, str]] = []
    idx = 0
    while idx < len(lines):
        line = lines[idx]
        if (
            line.strip().startswith("|")
            and idx + 1 < len(lines)
            and re.match(r"^\s*\|[\s:\-|]+\|\s*$", lines[idx + 1])
        ):
            idx += 2
            while idx < len(lines) and lines[idx].strip().startswith("|"):
                cells = [c.strip() for c in lines[idx].strip().strip("|").split("|")]
                if len(cells) >= 2:
                    benchmarks.append(
                        {"label": cells[0], "metrics": " · ".join(cells[1:])}
                    )
                idx += 1
            continue
        out_lines.append(line)
        idx += 1
    return "\n".join(out_lines).strip(), benchmarks


def split_h2_sections(body: str) -> dict[str, str]:
    """Split markdown body by level-2 headings (## key) into rendered HTML snippets."""
    sections: dict[str, str] = {}
    current_key: str | None = None
    buf: list[str] = []
    for line in body.splitlines():
        if line.startswith("## "):
            if current_key is not None:
                sections[current_key] = render_entry_body("\n".join(buf).strip())
            current_key = line[3:].strip()
            buf = []
        else:
            buf.append(line)
    if current_key is not None:
        sections[current_key] = render_entry_body("\n".join(buf).strip())
    return sections


def _slugify(text: str, index: int, seen: set[str]) -> str:
    ascii_slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    base = ascii_slug if ascii_slug else f"section-{index}"
    candidate = base
    suffix = 2
    while candidate in seen:
        candidate = f"{base}-{suffix}"
        suffix += 1
    seen.add(candidate)
    return candidate


def _convert_media_figures(rendered: str) -> str:
    def _replace(match: re.Match[str]) -> str:
        attrs = dict(ATTR_RE.findall(match.group(1)))
        src = attrs.get("src", "")
        alt = attrs.get("alt", "")
        caption = f"<figcaption>{alt}</figcaption>" if alt else ""
        if src.lower().endswith(VIDEO_EXTS):
            aria = f' aria-label="{alt}"' if alt else ""
            return (
                '<figure class="writing-figure">'
                f'<video controls playsinline preload="metadata" src="{src}"{aria}></video>'
                f"{caption}</figure>"
            )
        return (
            '<figure class="writing-figure">'
            f'<img src="{src}" alt="{alt}" loading="lazy" />'
            f"{caption}</figure>"
        )

    return FIGURE_IMG_P_RE.sub(_replace, rendered)


def _extract_toc_and_inject_ids(rendered: str) -> tuple[str, list[dict[str, Any]]]:
    toc: list[dict[str, Any]] = []
    seen: set[str] = set()
    counter = 0

    def _replace(match: re.Match[str]) -> str:
        nonlocal counter
        counter += 1
        level = int(match.group(1))
        inner_html = match.group(2)
        plain = html.unescape(TAG_STRIP_RE.sub("", inner_html)).strip()
        hid = _slugify(plain, counter, seen)
        if level == 2:
            toc.append({"id": hid, "text": plain, "children": []})
        elif level == 3:
            if toc:
                toc[-1]["children"].append({"id": hid, "text": plain})
            else:
                toc.append({"id": hid, "text": plain, "children": []})
        return f'<h{level} id="{hid}">{inner_html}</h{level}>'

    updated = HEADING_RE.sub(_replace, rendered)
    return updated, toc


def render_article_markdown(body: str) -> tuple[str, list[dict[str, Any]]]:
    """Render article Markdown while protecting LaTeX math and converting media."""
    code_store: list[str] = []
    block_math: list[str] = []
    inline_math: list[str] = []

    def _hold_code(match: re.Match[str]) -> str:
        idx = len(code_store)
        code_store.append(match.group(0))
        return f"CODEHOLDTOKEN{idx}END"

    def _hold_display_math(match: re.Match[str]) -> str:
        idx = len(block_math)
        block_math.append(match.group(1).strip())
        return f"\n\nMATHBLOCKTOKEN{idx}END\n\n"

    def _hold_inline_math(match: re.Match[str]) -> str:
        idx = len(inline_math)
        inline_math.append(match.group(1))
        return f"MATHINLINETOKEN{idx}END"

    protected = FENCED_CODE_RE.sub(_hold_code, body)
    protected = INLINE_CODE_RE.sub(_hold_code, protected)
    protected = DISPLAY_MATH_RE.sub(_hold_display_math, protected)
    protected = INLINE_MATH_RE.sub(_hold_inline_math, protected)

    # Restore code before markdown parsing so fenced/inline code renders natively
    for idx in range(len(code_store) - 1, -1, -1):
        protected = protected.replace(f"CODEHOLDTOKEN{idx}END", code_store[idx])

    rendered = markdown.markdown(
        protected,
        extensions=["fenced_code", "tables", "sane_lists"],
    )

    # Restore display math and inline math (HTML-escaped for browser DOM safety)
    for idx, expr in enumerate(block_math):
        escaped = html.escape(expr, quote=False)
        snippet = f'<div class="math-block">$$\n{escaped}\n$$</div>'
        rendered = rendered.replace(f"<p>MATHBLOCKTOKEN{idx}END</p>", snippet)
        rendered = rendered.replace(f"MATHBLOCKTOKEN{idx}END", snippet)

    for idx, expr in enumerate(inline_math):
        escaped = html.escape(expr, quote=False)
        rendered = rendered.replace(f"MATHINLINETOKEN{idx}END", f"${escaped}$")

    rendered = _convert_media_figures(rendered)
    rendered = rendered.replace("<table>", '<div class="writing-table-wrap"><table>')
    rendered = rendered.replace("</table>", "</table></div>")
    rendered, toc = _extract_toc_and_inject_ids(rendered)
    return rendered, toc
