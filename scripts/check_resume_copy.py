#!/usr/bin/env python3
"""Deterministic copy, privacy, CDN, line-limit & asset ratchet for content/ and docs/."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

MAX_LINES = 600

FORBIDDEN_GROUPS: dict[str, list[tuple[str, str]]] = {
    "口语/黑话": [
        ("踩点", r"踩点"),
        ("拍板", r"拍板"),
        ("拉通", r"拉通"),
        ("拓荒", r"拓荒"),
        ("底座", r"底座"),
        ("攻坚", r"攻坚"),
        ("跨线", r"跨线"),
        ("深耕", r"深耕"),
        ("痛点", r"痛点"),
        ("打磨", r"打磨"),
        ("把关", r"把关"),
        ("高速走线", r"高速走线"),
        ("整个.*模块", r"整个[^\n。；，,]{0,20}模块"),
        ("打通.*闭环", r"打通[^\n。；，,]{0,20}闭环"),
    ],
    "自评/旁白": [
        ("能上能下", r"能上能下"),
        ("深厚技术背景", r"深厚技术背景"),
        ("进阶为", r"进阶为"),
        ("首次跳出", r"首次跳出"),
        ("精干", r"精干"),
        ("亲自主导", r"亲自主导"),
        ("优秀团队成员", r"优秀团队成员"),
        ("显著提升", r"显著提升"),
        ("高效协同", r"高效协同"),
    ],
    "生造/降格": [
        ("高动态工程", r"高动态工程"),
        ("零重依赖", r"零重依赖"),
        ("机器学习算法工程师", r"(?<!高级)机器学习算法工程师"),
        ("地点识别", r"地点识别"),
        ("2026 至 至今", r"2026\s*至\s*至今"),
    ],
    "NDA/实体": [
        ("大众", r"大众"),
        ("HERE", r"\bHERE\b"),
        ("2021-26 大疆", r"2021-26\s*大疆"),
        ("实车 Demo", r"实车\s*Demo"),
    ],
    "隐私合规": [
        ("中文真名(苏鹏鹏)", r"苏鹏鹏"),
        ("中文真名(苏鹏)", r"苏鹏"),
        ("英文真名(Alex Su)", r"(?i)\bAlex\s+Su\b"),
        ("英文全名(Pengpeng Su)", r"(?i)\bPengpeng\s+Su\b"),
        ("明文邮箱(supengcc@163.com)", r"(?i)supengcc@163\.com"),
    ],
}

ASSET_REF_RE = re.compile(
    r"""["']((?:\.\./)*(?:assets|styles|js|vendor)/[A-Za-z0-9._/\-]+)["']"""
)
TRANSITION_ALL_RE = re.compile(r"transition\s*:\s*all\b", re.IGNORECASE)
EXTERNAL_CDN_RE = re.compile(
    r"""(?:cdn\.jsdelivr\.net|unpkg\.com|cdnjs\.cloudflare\.com|fonts\.googleapis\.com|fonts\.gstatic\.com|player\.bilibili\.com|youtube\.com/embed|player\.vimeo\.com)""",
    re.IGNORECASE,
)
EXTERNAL_TAG_RE = re.compile(
    r"""<(?:script|iframe)\b[^>]*\bsrc\s*=\s*["']https?://|<link\b[^>]*\bhref\s*=\s*["']https?://""",
    re.IGNORECASE,
)


def rel(path: Path, root: Path) -> str:
    try:
        return path.relative_to(root).as_posix()
    except ValueError:
        return path.as_posix()


def _is_vendor(path: Path) -> bool:
    return "vendor" in path.parts


def collect_scan_files(root: Path, docs_dir: Path, content_dir: Path) -> list[Path]:
    targets: list[Path] = []
    if content_dir.is_dir():
        for ext in ("*.md", "*.yaml", "*.yml"):
            targets.extend(sorted(content_dir.rglob(ext)))
    templates_dir = root / "templates"
    if templates_dir.is_dir():
        targets.extend(sorted(templates_dir.rglob("*.html")))
    if docs_dir.is_dir():
        for p in sorted(docs_dir.rglob("*")):
            if not p.is_file() or _is_vendor(p):
                continue
            if p.suffix.lower() in {".html", ".css", ".js"}:
                targets.append(p)
    return targets


def check_forbidden_and_typography(
    files: list[Path], root: Path
) -> tuple[list[str], int]:
    errors: list[str] = []
    em_dash_count = 0

    for path in files:
        if not path.is_file():
            errors.append(f"[MISSING] 缺少待检文件: {rel(path, root)}")
            continue
        lines = path.read_text(encoding="utf-8").splitlines()
        rpath = rel(path, root)
        suffix = path.suffix.lower()

        for lineno, line in enumerate(lines, start=1):
            for group, patterns in FORBIDDEN_GROUPS.items():
                for label, pattern in patterns:
                    match = re.search(pattern, line)
                    if match:
                        errors.append(
                            f"[FORBIDDEN:{group}] {rpath}:{lineno} "
                            f"命中「{match.group(0)}」(规则: {label})"
                        )

            if "—" in line:
                em_dash_count += line.count("—")
                errors.append(
                    f"[TYPOGRAPHY:em-dash] {rpath}:{lineno} 命中英文破折号「—」"
                )
            if " – " in line:
                errors.append(
                    f"[TYPOGRAPHY:en-dash] {rpath}:{lineno} 命中带空格 en-dash「 – 」"
                )
            if suffix == ".css" and TRANSITION_ALL_RE.search(line):
                errors.append(
                    f"[CSS:transition-all] {rpath}:{lineno} 禁止使用 transition: all"
                )
            if suffix in {".html", ".css", ".js"}:
                cdn_match = EXTERNAL_CDN_RE.search(line)
                if cdn_match:
                    errors.append(
                        f"[EXTERNAL_CDN] {rpath}:{lineno} 禁止外部 CDN/视频嵌入: {cdn_match.group(0)}"
                    )
                if suffix == ".html" and EXTERNAL_TAG_RE.search(line):
                    errors.append(
                        f"[EXTERNAL_RESOURCE] {rpath}:{lineno} 禁止外部 script/link/iframe 资源"
                    )

    return errors, em_dash_count


def check_line_limits(root: Path, docs_dir: Path) -> tuple[list[str], list[tuple[str, int]]]:
    errors: list[str] = []
    counts: list[tuple[str, int]] = []

    candidates: list[Path] = []
    if docs_dir.is_dir():
        for p in sorted(docs_dir.rglob("*")):
            if p.is_file() and not _is_vendor(p) and p.suffix.lower() in {".html", ".css", ".js"}:
                candidates.append(p)
    for folder, exts in (
        (root / "templates", {".html"}),
        (root / "static" / "styles", {".css"}),
        (root / "static" / "js", {".js"}),
        (root / "scripts", {".py"}),
    ):
        if folder.is_dir():
            for p in sorted(folder.rglob("*")):
                if p.is_file() and p.suffix.lower() in exts:
                    candidates.append(p)

    for path in candidates:
        line_count = len(path.read_text(encoding="utf-8").splitlines())
        rpath = rel(path, root)
        counts.append((rpath, line_count))
        if line_count > MAX_LINES:
            errors.append(
                f"[LINE_LIMIT] {rpath} 共 {line_count} 行，超过上限 {MAX_LINES} 行"
            )

    return errors, counts


def check_assets(docs_dir: Path, root: Path) -> tuple[list[str], int]:
    errors: list[str] = []
    required = [
        docs_dir / ".nojekyll",
        docs_dir / "index.html",
        docs_dir / "en" / "index.html",
        docs_dir / "writing" / "index.html",
        docs_dir / "en" / "writing" / "index.html",
    ]
    for req in required:
        if not req.is_file():
            errors.append(f"[MISSING_CORE] 缺少核心产物文件: {rel(req, root)}")

    asset_sources = [
        p
        for p in sorted(docs_dir.rglob("*"))
        if p.is_file() and not _is_vendor(p) and p.suffix.lower() in {".html", ".js"}
    ]
    checked: set[str] = set()

    for src in asset_sources:
        rsrc = rel(src, root)
        for lineno, line in enumerate(
            src.read_text(encoding="utf-8").splitlines(), start=1
        ):
            for match in ASSET_REF_RE.finditer(line):
                asset_ref = match.group(1)
                if src.suffix.lower() == ".html":
                    asset_path = (src.parent / asset_ref).resolve()
                else:
                    asset_path = (docs_dir / asset_ref).resolve()
                try:
                    canonical = asset_path.relative_to(docs_dir.resolve()).as_posix()
                except ValueError:
                    canonical = asset_ref
                checked.add(canonical)
                if not asset_path.is_file():
                    errors.append(
                        f"[ASSET_MISSING] {rsrc}:{lineno} 引用资源不存在: {asset_ref}"
                    )

    return errors, len(checked)


def run_checks(root: Path, docs_dir: Path, content_dir: Path) -> tuple[list[str], dict[str, object]]:
    scan_files = collect_scan_files(root, docs_dir, content_dir)
    forbidden_errors, em_dash_count = check_forbidden_and_typography(scan_files, root)
    line_errors, line_counts = check_line_limits(root, docs_dir)
    asset_errors, asset_total = check_assets(docs_dir, root)
    all_errors = forbidden_errors + line_errors + asset_errors
    summary = {
        "scan_files": len(scan_files),
        "em_dash_count": em_dash_count,
        "line_counts": line_counts,
        "asset_total": asset_total,
    }
    return all_errors, summary


def main() -> int:
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Run copy, privacy, CDN & asset checks.")
    parser.add_argument("--docs", type=Path, default=root / "docs")
    parser.add_argument("--content", type=Path, default=root / "content")
    args = parser.parse_args()

    all_errors, summary = run_checks(root, args.docs, args.content)
    if all_errors:
        print(f"FAIL: 共发现 {len(all_errors)} 项违规：")
        for item in all_errors:
            print(f"  - {item}")
        return 1

    line_counts: list[tuple[str, int]] = summary["line_counts"]  # type: ignore[assignment]
    max_file, max_count = max(line_counts, key=lambda x: x[1], default=("-", 0))
    print("PASS: 简历文案、隐私合规与架构棘轮全部通过")
    print(
        f"  - 扫描文件数: {summary['scan_files']} ({len(FORBIDDEN_GROUPS)} 组禁用词规则, 0 命中, 0 外部 CDN)"
    )
    print(f"  - 英文破折号 (—) 数量: {summary['em_dash_count']}")
    print(
        f"  - 代码与模板文件行数: {len(line_counts)} 个文件全部 <= {MAX_LINES} 行 "
        f"(最大: {max_file} {max_count} 行)"
    )
    print(f"  - 本地静态与媒体资源核验: {summary['asset_total']} 个唯一资源 100% 存在")
    return 0


if __name__ == "__main__":
    sys.exit(main())
