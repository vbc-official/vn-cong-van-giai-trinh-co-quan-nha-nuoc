#!/usr/bin/env python3
"""Python runner and input validator for vn-cong-van-giai-trinh-co-quan-nha-nuoc."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "506",
  "slug": "vn-cong-van-giai-trinh-co-quan-nha-nuoc",
  "title": "Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước",
  "description": "Soạn thảo công văn giải trình số liệu, giải trình hồ sơ bổ sung, phúc đáp thông báo từ chối hoặc yêu cầu cung cấp tài liệu của Thuế, Sở Công Thương, Sở KH&ĐT, Thanh tra lao động chuẩn Nghị định 30/2020/NĐ-CP.",
  "category": "Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính",
  "language": "vi",
  "nd30Compliant": true,
  "inputsRequired": [
    {
      "field": "Văn bản yêu cầu gốc",
      "detail": "Số, ký hiệu, ngày ban hành và trích yếu công văn/thông báo của cơ quan nhà nước."
    },
    {
      "field": "Nội dung cần giải trình",
      "detail": "Từng điểm vướng mắc, số liệu đối chiếu và lý do thực tế."
    },
    {
      "field": "Tài liệu chứng minh",
      "detail": "Danh mục phụ lục, hóa đơn, hợp đồng, ảnh chụp đính kèm."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Bóc tách từng yêu cầu của cơ quan quản lý",
      "actions": [
        "Liệt kê đầy đủ 100% các đầu mục yêu cầu từ thông báo gốc để không bỏ sót ý nào.",
        "Đối chiếu từng ý với quy định pháp luật hiện hành và chứng từ thực tế của doanh nghiệp."
      ]
    },
    {
      "stepTitle": "Soạn thảo Công văn theo chuẩn A4 Nghị định 30/2020/NĐ-CP",
      "actions": [
        "Trình bày đúng khổ A4, lề 20-25/30-35/15-20 mm, Times New Roman 13-14 chữ đen, số trang canh giữa lề trên ẩn trang 1.",
        "Dùng văn phong hành chính chuẩn mực, khách quan, trích dẫn chính xác số công văn phúc đáp.",
        "Lập bảng đối chiếu 'Yêu cầu của cơ quan - Thực tế khắc phục/Giải trình - Tài liệu kèm theo'."
      ]
    },
    {
      "stepTitle": "Kiểm tra chéo phụ lục và nộp đúng thời hạn",
      "actions": [
        "Đóng dấu, ký số và đính kèm đủ phụ lục theo đúng thứ tự đánh số trong công văn.",
        "Nộp qua hệ thống điện tử hoặc bưu chính có xác nhận trước hạn chót."
      ]
    }
  ],
  "rules": [
    "Trích yếu Công văn đặt ngay dưới Số và ký hiệu, bắt đầu bằng chữ 'V/v ...', cỡ chữ 12-13 pt đứng.",
    "Mục Nơi nhận luôn kết thúc bằng ký hiệu ./."
  ],
  "pitfalls": [
    "Trả lời cảm tính, thiếu chứng cứ đối chiếu hoặc thiếu trích dẫn số văn bản đang phúc đáp.",
    "Nộp quá thời hạn ghi trong thông báo của cơ quan nhà nước."
  ],
  "checklist": [
    "Công văn giải trình chuẩn thể thức NĐ 30/2020/NĐ-CP",
    "Bảng đối chiếu chi tiết từng điểm và danh mục phụ lục chứng minh"
  ]
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def export_markdown_report(payload: Dict[str, Any], out_path: Path) -> None:
    """Write a complete Markdown audit and checklist report to disk."""
    validation = validate_payload(payload)
    sections = [
        render_runbook(payload),
        "",
        "## Readiness Assessment",
        f"- Ready: {validation['ready']}",
        f"- Readiness Score: {validation['readinessPercent']}%",
        f"- Missing Fields: {', '.join(validation['missingFields']) or 'None'}",
        "",
        "## Key Rules & Guardrails",
    ]
    for rule in SKILL_SPEC["rules"]:
        sections.append(f"- {rule}")
    sections.append("")
    sections.append("## Common Pitfalls")
    for pitfall in SKILL_SPEC["pitfalls"]:
        sections.append(f"- {pitfall}")
    out_path.write_text("\n".join(sections) + "\n", encoding="utf-8")


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
