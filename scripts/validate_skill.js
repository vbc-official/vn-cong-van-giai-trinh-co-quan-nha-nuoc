#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
