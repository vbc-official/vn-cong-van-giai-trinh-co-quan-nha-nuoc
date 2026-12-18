import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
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

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
