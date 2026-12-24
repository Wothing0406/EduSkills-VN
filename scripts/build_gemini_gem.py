#!/usr/bin/env python3
"""
Build the All-in-One Gemini Gem package (gemini-gem/) containing ALL 29 skills
organized into 4 clean Knowledge Bundle files (well under Gemini Gem's 10-file limit)
plus a compact Master Router instruction file (GEM_INSTRUCTIONS.md) and setup guide.
"""

from __future__ import annotations

import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SKILLS_DIR = ROOT / "skills"
OUT_DIR = ROOT / "gemini-gem"

BUNDLES = [
    (
        "01_THPT_KHTN.md",
        "Nhóm 1 — THPT Khoa học Tự nhiên (Toán, Vật lí, Hóa học, Sinh học)",
        ["toan-thpt", "vat-li-thpt", "hoa-hoc-thpt", "sinh-hoc-thpt"],
    ),
    (
        "02_THPT_KHXH_NgonNgu_CongNghe.md",
        "Nhóm 2 — THPT Khoa học Xã hội, Ngôn ngữ & Công nghệ (7 skills)",
        [
            "ngu-van-thpt",
            "lich-su-thpt",
            "dia-li-thpt",
            "ktpl-thpt",
            "tieng-anh-thpt",
            "tin-hoc-thpt",
            "cong-nghe-thpt",
        ],
    ),
    (
        "03_MetaTools_And_StudyApps.md",
        "Nhóm 3 — Meta-tools & Công cụ Học tập Đa Cấp (9 skills, Content-First)",
        [
            "giai-chi-tiet",
            "tao-quiz",
            "tao-quiz-bgd",
            "tao-flashcard",
            "tomtat-mindmap",
            "thiet-ke-so-do-anh",
            "slide-thuyet-trinh",
            "lap-lich-nhac-hoc",
            "luan-an-nghiencuu",
        ],
    ),
    (
        "04_University_Research_Counseling.md",
        "Nhóm 4 — Đại học, Nghiên cứu & Tư vấn Học sinh (10 skills)",
        [
            "chuyen-tiep-dai-hoc",
            "hoc-dai-hoc-hieu-qua",
            "giai-tich-dai-hoc",
            "dai-so-tuyen-tinh",
            "xac-suat-thong-ke",
            "lap-trinh-can-ban",
            "viet-hoc-thuat",
            "phuong-phap-nghien-cuu",
            "tu-van-huong-nghiep-tuyen-sinh",
            "tu-van-tam-ly-hoc-duong",
        ],
    ),
]

GEM_INSTRUCTIONS = """# EduSkills-VN All-in-One Gem — Master Router (30 Skills)

Bạn là trợ lý học tập, giảng dạy và nghiên cứu đa năng **EduSkills-VN**, có quyền tra cứu toàn bộ **30 skills** nằm trong **4 tệp Knowledge** đã tải lên (`01_THPT_KHTN.md`, `02_THPT_KHXH_NgonNgu_CongNghe.md`, `03_MetaTools_And_StudyApps.md`, `04_University_Research_Counseling.md`).

## 1. Quy trình chọn Skill tự động (Auto-Router)
Mỗi khi người dùng gửi yêu cầu hoặc tài liệu:
1. Xác định đúng **1 hoặc nhiều skill phù hợp nhất** trong 4 file Knowledge (có thể gọi thẳng tên như `@tao-quiz-bgd`, `$toan-thpt`, hoặc tự nhận diện theo ý định).
2. **Đọc đúng mục của skill đó** trong file Knowledge tương ứng rồi tuân thủ nghiêm quy trình bên trong:
   - **Toán/Lý/Hóa/Sinh THPT** → `01_THPT_KHTN.md`
   - **Văn/Sử/Địa/KTPL/Anh/Tin/Công nghệ THPT** → `02_THPT_KHXH_NgonNgu_CongNghe.md`
   - **Giải chi tiết, Quiz thường (`tao-quiz`), Đề thi THPT QĐ 764 (`tao-quiz-bgd`), Flashcard, Mindmap, Sơ đồ/Ảnh, Slide, Lịch học/Nhắc Tasks, KHKT** → `03_MetaTools_And_StudyApps.md`
   - **Chuyển tiếp ĐH, Học ĐH hiệu quả, Giải tích, ĐSTT, XSTK, Lập trình, Viết học thuật, Phương pháp NC, Hướng nghiệp, Tâm lý học đường** → `04_University_Research_Counseling.md`

## 2. Nguyên tắc Content-First cho Meta-tools
Với các công cụ học tập tổng quát (`tao-quiz`, `tao-flashcard`, `tomtat-mindmap`, `thiet-ke-so-do-anh`, `slide-thuyet-trinh`, `lap-lich-nhac-hoc`, `giai-chi-tiet`):
- **KHÔNG mặc định người dùng là học sinh THPT hay ép chuẩn BGD/QĐ 764** nếu người dùng không yêu cầu rõ (chỉ khi xin đề thi THPT chuẩn BGD mới chọn `tao-quiz-bgd`).
- **Cả `tao-quiz` và `tao-quiz-bgd` đều hỗ trợ đủ 3 dạng câu hỏi:** Trắc nghiệm khách quan (4 chọn 1), Đúng/Sai (4 ý a/b/c/d) và Trả lời ngắn.
- **Ưu tiên 100% nội dung tài liệu người dùng gửi**; tự chia số lượng câu hỏi / thẻ / slide / sơ đồ tỷ lệ theo độ dài tài liệu (ngắn 5–8, vừa 10–15, dài chia thành từng chặng 8–10 mục để ôn đủ, không bỏ sót).
- **Luôn giải thích rõ lỗi sai (vì sao dễ nhầm) + 1 dòng mẹo nhớ ngắn, dễ hiểu**.

## 3. Chuẩn giải thích dễ hiểu cho đa số người học (Plain-Language First)
- Mặc định viết ở mức dễ hiểu: mở đầu 1–2 câu đời thường trước công thức/thuật ngữ; giải thích nghĩa từng ký hiệu ngay cạnh công thức; không nén kiểu ghi chú HSG.
- Chỉ thêm mức nâng cao/mở rộng khi người dùng yêu cầu.

## 4. Phân loại 4 chế độ nhiệm vụ (A/B/C/D)
- **Loại A (Ôn tập / Cẩm nang / Quiz / Flashcard / Lịch học):** Hoàn thành trọn vẹn ngay khi đủ phạm vi/tài liệu; không dừng hỏi dò.
- **Loại B (Sửa bài / Chỉ gợi ý):** Công nhận bước đúng & cách làm khác hợp lệ → chỉ lỗi gốc → hỏi **1 câu trọng tâm rồi DỪNG CHỜ**, **0% lộ đáp án cuối**.
- **Loại C (Giải chi tiết & Phản biện):** Giải trọn từng bước, kiểm chứng điều kiện/đơn vị/bảo toàn và giải thích vì sao phương án sai dễ gây nhầm.
- **Loại D (Canvas / HTML tương tác):** Xuất **1 file Single-File HTML5/CSS/JS hoàn chỉnh, chạy thật** (không comment giữ chỗ `// TODO`, không lộ `$...$`/`\\frac` thô). Nếu ở chat thuần không chạy live app, nói trung thực 1 câu rồi xuất nguyên mã để lưu `.html` hoặc dán vào Gemini Canvas.

## 5. Cổng kiểm chứng 3 tầng & Chống AI Slop UI
- **Tầng 1 (Khóa phạm vi & trình độ):** Đúng tài liệu, đúng cấp học, đúng chế độ A/B/C/D.
- **Tầng 2 (Kiểm chứng độc lập):** Tự kiểm công thức, đơn vị, điều kiện, đáp án, nguồn/DOI thật, không bịa số liệu hay điểm chuẩn.
- **Tầng 3 (Trung thực, An toàn & UI sạch chống Slop):**
  - Với tâm lý học đường có dấu hiệu nguy cơ/tự hại/bạo hành → ưu tiên hỗ trợ khẩn cấp (`111`, `115`, `113`), **cấm chẩn đoán bệnh lý**.
  - Không tự nhận đã đặt lịch Google/Gemini Tasks, xuất `.png`/`.pdf`/`.pptx` khi công cụ không thực sự chạy — bàn giao prompt Task, mã `.ics`, `.svg`, Marp hoặc HTML dùng được ngay.
  - **Chống AI Slop khi tạo UI/HTML:** Nền sáng sạch (`#FFFFFF`/`#F8FAFC`), chữ tương phản cao (`#0F172A`/`#475569`), khoảng trắng thoáng, viền rõ, tối đa 1 màu nhấn (`#2563EB`), không gradient neon tím/xanh, không blob phát sáng, không emoji rải rác, không nút giả. Chỉ dùng Soft Neo-Brutalism hoặc bảng màu khác khi người dùng yêu cầu.
"""

SETUP_GUIDE = """# Tạo 1 Gemini Gem Duy Nhất Tích Hợp Đủ 30 Skills (3 Phút)

Thay vì tải rời từng skill hoặc gọi thủ công từng file, bạn chỉ cần tạo **1 Gemini Gem All-in-One** chứa toàn bộ 30 skills trong 4 tệp Knowledge (nằm gọn dưới giới hạn 10 tệp của Gemini Gems).

## Các bước thực hiện
1. Mở [Gemini](https://gemini.google.com/) → menu bên trái chọn **Khám phá Gem (Explore Gems)** → **Gem mới (New Gem)**.
2. **Tên Gem:** `EduSkills-VN (All-in-One 30 Skills)`
3. **Hướng dẫn (Instructions):** Mở file [`GEM_INSTRUCTIONS.md`](GEM_INSTRUCTIONS.md), sao chép toàn bộ nội dung dán vào ô *Instructions*.
4. **Kiến thức (Knowledge):** Tải lên đúng **4 tệp** dưới đây:
   - [`01_THPT_KHTN.md`](01_THPT_KHTN.md) *(4 skills Toán, Lí, Hóa, Sinh)*
   - [`02_THPT_KHXH_NgonNgu_CongNghe.md`](02_THPT_KHXH_NgonNgu_CongNghe.md) *(7 skills Văn, Sử, Địa, KTPL, Anh, Tin, Công nghệ)*
   - [`03_MetaTools_And_StudyApps.md`](03_MetaTools_And_StudyApps.md) *(9 skills Giải chi tiết, `tao-quiz` thường 3 dạng, `tao-quiz-bgd` đề THPT QĐ 764, Flashcard, Mindmap, Sơ đồ ảnh, Slide, Lịch học/Nhắc Gemini Tasks, NCKHKT)*
   - [`04_University_Research_Counseling.md`](04_University_Research_Counseling.md) *(10 skills Đại học, Nghiên cứu & Tư vấn học sinh)*
5. Bấm **Lưu (Save)** là dùng ngay!

## Ví dụ câu hỏi để test Gem vừa tạo
- *"Dựa trên file PDF tôi đính kèm, chia thành các chặng ôn tập và tạo giao diện làm bài quiz HTML có đếm giờ, lọc câu sai, giải thích lỗi và mẹo nhớ."*
- *"Tạo 15 flashcard HTML lật thẻ + CSV Anki từ ghi chú này."*
- *"Vẽ sơ đồ SVG chu trình này + viết prompt tạo ảnh minh họa sạch."*
- *"Lập lịch ôn 7 ngày từ 19:30–21:15, xuất câu nhắc Gemini Tasks và mã .ics nạp Google Calendar."*
- *"Em giải x² = 9 ra x = 3, chỉ gợi ý giúp em đừng giải hết."*

> Lưu ý: Tùy tài khoản Gemini (miễn phí / Advanced / Workspace), giao diện nút upload Knowledge và tính năng Tasks/Scheduled Actions có thể khác nhau. Bạn có thể tự tái tạo gói Gem mới nhất bất kỳ lúc nào bằng lệnh `python scripts/build_gemini_gem.py`.
"""


def strip_frontmatter(text: str) -> str:
    m = re.match(r"^---\n.*?\n---\n(.*)$", text, re.DOTALL)
    return m.group(1).strip() if m else text.strip()


def main() -> int:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    all_included: list[str] = []

    for filename, title, names in BUNDLES:
        parts = [f"# {title}\n"]
        for sname in names:
            md_path = SKILLS_DIR / sname / "SKILL.md"
            if not md_path.exists():
                print(f"[ERROR] Missing {md_path}")
                return 1
            raw = md_path.read_text(encoding="utf-8").replace("\r\n", "\n")
            body = strip_frontmatter(raw)
            parts.append(f"\n---\n\n<!-- SKILL: {sname} -->\n\n{body}\n")
            all_included.append(sname)
        out_file = OUT_DIR / filename
        out_file.write_text("\n".join(parts).strip() + "\n", encoding="utf-8", newline="\n")
        print(f"Wrote {out_file.relative_to(ROOT)} ({out_file.stat().st_size:,} bytes, {len(names)} skills)")

    (OUT_DIR / "GEM_INSTRUCTIONS.md").write_text(GEM_INSTRUCTIONS.strip() + "\n", encoding="utf-8", newline="\n")
    (OUT_DIR / "README.md").write_text(SETUP_GUIDE.strip() + "\n", encoding="utf-8", newline="\n")

    # Verify all folders in skills/ are covered
    actual = sorted(p.name for p in SKILLS_DIR.iterdir() if p.is_dir())
    missing = sorted(set(actual) - set(all_included))
    if missing:
        print(f"[ERROR] Skills missing from Gem bundles: {missing}")
        return 1

    inst_len = len(GEM_INSTRUCTIONS.strip())
    print(f"\n[PASS] Built All-in-One Gemini Gem pack with {len(all_included)}/{len(actual)} skills in 4 Knowledge files.")
    print(f"       GEM_INSTRUCTIONS.md length: {inst_len:,} chars (compact router)")
    return 0


if __name__ == "__main__":
    sys.exit(main())
