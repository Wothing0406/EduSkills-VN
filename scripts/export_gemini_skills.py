#!/usr/bin/env python3
"""
Export all skills in skills/ into clean, per-skill ZIP packages ready for
Gemini Web UI upload (Customize > Skills > Upload) and strict cross-platform tools.

Guarantees for every output archive (dist/gemini-skills/<skill-name>.zip):
- UTF-8 (no BOM), LF (\\n) line endings on all text files (.md, .yaml, .yml, .txt, .json)
- Byte 0 of SKILL.md starts with '---'
- Strictly valid YAML frontmatter with name == folder name
- Clean root folder layout: <skill-name>/SKILL.md (+ references/, scripts/, assets/ if present)
- Excludes OpenAI-specific agents/openai.yaml and OS artifacts (.DS_Store, __MACOSX, Thumbs.db)
- Fails fast with explicit diagnostics if any structural or encoding issue is found.
"""

from __future__ import annotations

import argparse
import re
import sys
import zipfile
from pathlib import Path
from typing import List

import yaml

TEXT_EXTS = {".md", ".yaml", ".yml", ".txt", ".json", ".py", ".js", ".html", ".css"}
IGNORED_NAMES = {".DS_Store", "Thumbs.db", "__MACOSX", "__pycache__"}
EXCLUDED_REL_PARTS = {("agents", "openai.yaml"), ("agents",)}
ALLOWED_KEYS = {"name", "description", "license", "allowed-tools", "metadata"}
NAME_RE = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")


def normalize_lf_bytes(raw: bytes) -> bytes:
    if raw.startswith(b"\xef\xbb\xbf"):
        raw = raw[3:]
    text = raw.decode("utf-8")
    text = text.replace("\r\n", "\n").replace("\r", "\n")
    return text.encode("utf-8")


def validate_gemini_frontmatter(skill_name: str, content: bytes) -> List[str]:
    errs: List[str] = []
    if content.startswith(b"\xef\xbb\xbf"):
        errs.append("chứa UTF-8 BOM")
    if b"\r" in content:
        errs.append("chứa CR/CRLF (phải dùng LF \\n)")
    if not content.startswith(b"---\n"):
        errs.append("byte 0 phải bắt đầu bằng '---\\n'")
        return errs

    text = content.decode("utf-8")
    m = re.match(r"^---\n(.*?)\n---\n", text, re.DOTALL)
    if not m:
        errs.append("không tìm thấy dấu đóng YAML frontmatter '---'")
        return errs

    try:
        meta = yaml.safe_load(m.group(1))
    except yaml.YAMLError as exc:
        errs.append(f"lỗi cú pháp YAML: {exc}")
        return errs

    if not isinstance(meta, dict):
        errs.append("frontmatter không phải YAML mapping")
        return errs

    unexpected = set(meta.keys()) - ALLOWED_KEYS
    if unexpected:
        errs.append(f"trường frontmatter lạ: {', '.join(sorted(unexpected))}")

    name = str(meta.get("name", "")).strip()
    if name != skill_name:
        errs.append(f"name '{name}' khác tên thư mục '{skill_name}'")
    if not NAME_RE.match(name) or len(name) > 64:
        errs.append(f"name '{name}' không đúng chuẩn kebab-case <= 64 ký tự")

    desc = meta.get("description")
    if not isinstance(desc, str) or not desc.strip():
        errs.append("thiếu description hợp lệ")
    elif len(desc.strip()) > 1024:
        errs.append(f"description quá dài ({len(desc.strip())} > 1024)")
    elif "<" in desc or ">" in desc:
        errs.append("description chứa '<' hoặc '>'")

    return errs


def should_skip(rel: Path) -> bool:
    parts = rel.parts
    if any(p in IGNORED_NAMES for p in parts):
        return True
    if parts and parts[0] == "agents":
        return True
    return False


def export_skill(skill_dir: Path, out_dir: Path) -> tuple[Path, int, List[str]]:
    skill_name = skill_dir.name
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.exists():
        return out_dir / f"{skill_name}.zip", 0, ["thiếu SKILL.md"]

    md_bytes = normalize_lf_bytes(skill_md.read_bytes())
    errs = validate_gemini_frontmatter(skill_name, md_bytes)
    if errs:
        return out_dir / f"{skill_name}.zip", 0, errs

    out_dir.mkdir(parents=True, exist_ok=True)
    zip_path = out_dir / f"{skill_name}.zip"
    file_count = 0

    with zipfile.ZipFile(zip_path, "w", compression=zipfile.ZIP_DEFLATED) as zf:
        for item in sorted(skill_dir.rglob("*")):
            if not item.is_file():
                continue
            rel = item.relative_to(skill_dir)
            if should_skip(rel):
                continue
            raw = item.read_bytes()
            if item.suffix.lower() in TEXT_EXTS:
                raw = normalize_lf_bytes(raw)
            arcname = f"{skill_name}/{rel.as_posix()}"
            zi = zipfile.ZipInfo(arcname)
            zi.compress_type = zipfile.ZIP_DEFLATED
            zi.external_attr = 0o644 << 16
            zf.writestr(zi, raw)
            file_count += 1

    return zip_path, file_count, []


def main() -> int:
    repo_root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description="Export clean Gemini-ready per-skill ZIPs.")
    parser.add_argument("--skills-dir", default=str(repo_root / "skills"))
    parser.add_argument("--out-dir", default=str(repo_root / "dist" / "gemini-skills"))
    args = parser.parse_args()

    skills_dir = Path(args.skills_dir).resolve()
    out_dir = Path(args.out_dir).resolve()
    if not skills_dir.exists():
        print(f"[ERROR] Không tìm thấy thư mục: {skills_dir}")
        return 1

    skill_dirs = sorted([p for p in skills_dir.iterdir() if p.is_dir()], key=lambda p: p.name)
    failures: List[str] = []
    exported = 0

    for sdir in skill_dirs:
        zip_path, count, errs = export_skill(sdir, out_dir)
        if errs:
            failures.append(f"{sdir.name}: {'; '.join(errs)}")
        else:
            exported += 1

    print(f"Exported {exported}/{len(skill_dirs)} clean Gemini skill ZIPs -> {out_dir}")
    if failures:
        print(f"[FAIL] {len(failures)} skill lỗi:")
        for f in failures:
            print(f"  - {f}")
        return 1
    print("[PASS] Tất cả gói ZIP đạt chuẩn LF, UTF-8 no BOM, không lồng thư mục thừa.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
