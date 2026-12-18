#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="506"
SKILL_SLUG="vn-cong-van-giai-trinh-co-quan-nha-nuoc"
REPO_URL="https://github.com/vbc-official/vn-cong-van-giai-trinh-co-quan-nha-nuoc.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Văn bản yêu cầu gốc" "Số, ký hiệu, ngày ban hành và trích yếu công văn/thông báo của cơ quan nhà nước."
  printf '  - %s: %s\n' "Nội dung cần giải trình" "Từng điểm vướng mắc, số liệu đối chiếu và lý do thực tế."
  printf '  - %s: %s\n' "Tài liệu chứng minh" "Danh mục phụ lục, hóa đơn, hợp đồng, ảnh chụp đính kèm."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Công văn giải trình chuẩn thể thức NĐ 30/2020/NĐ-CP"
  printf '%s\n' "2. [ ] Bảng đối chiếu chi tiết từng điểm và danh mục phụ lục chứng minh"
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
