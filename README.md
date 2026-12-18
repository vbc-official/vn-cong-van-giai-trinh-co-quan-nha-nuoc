# Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước

> **Nhóm chuyên môn:** Văn bản Hành chính NĐ 30/2020, Hợp đồng & Thủ tục Hành chính | **Kho độc lập:** `vbc-official/vn-cong-van-giai-trinh-co-quan-nha-nuoc` | **Giấy phép:** MIT

Soạn thảo công văn giải trình số liệu, giải trình hồ sơ bổ sung, phúc đáp thông báo từ chối hoặc yêu cầu cung cấp tài liệu của Thuế, Sở Công Thương, Sở KH&ĐT, Thanh tra lao động chuẩn Nghị định 30/2020/NĐ-CP.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 3 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 3 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 2 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Nhận được Công văn yêu cầu giải trình, Thông báo từ chối hồ sơ hoặc Quyết định kiểm tra của cơ quan nhà nước.
- Cần phản hồi chính thức bằng văn bản có căn cứ pháp lý, số liệu đối chiếu và tài liệu đính kèm rõ ràng.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `vn-cong-van-giai-trinh-co-quan-nha-nuoc` để thực hiện: Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Soạn thảo Công văn Giải trình, Phúc đáp Thanh tra, Thuế và Cơ quan Quản lý Nhà nước."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Nghị định 30/2020/NĐ-CP về thể thức Công văn hành chính.
- Luật Quản lý thuế, Luật Doanh nghiệp và pháp luật chuyên ngành liên quan nội dung giải trình.

## Quy chuẩn Kỹ thuật Trình bày Văn bản & Hợp đồng Chuẩn Nhà nước (Nghị định 30/2020/NĐ-CP)

Khi soạn thảo hoặc xuất bản in văn bản hành chính, hợp đồng, hồ sơ thủ tục hành chính, bắt buộc tuân thủ **Phụ lục I Nghị định 30/2020/NĐ-CP**:

| Thành phần kỹ thuật | Quy chuẩn bắt buộc |
| :--- | :--- |
| **Khổ giấy** | Khổ **A4 (210 mm x 297 mm)**, mặc định trình bày theo chiều dài (portrait); chỉ xoay ngang (landscape) khi có bảng, biểu rộng không làm phụ lục riêng. |
| **Định lề trang** | Lề trên: **20-25 mm** - Lề dưới: **20-25 mm** - Lề trái: **30-35 mm** - Lề phải: **15-20 mm**. |
| **Phông chữ & Bảng mã** | Phông **Times New Roman**, bảng mã **Unicode (TCVN 6909:2001)**, chữ **màu đen**. |
| **Cỡ chữ nội dung chính** | Cỡ **13 hoặc 14** (kiểu chữ đứng); lùi đầu dòng đoạn 1 cm hoặc 1,27 cm; khoảng cách đoạn tối thiểu 6 pt; giãn dòng đơn đến 1,5 lines. |
| **Đánh số trang** | Đánh bằng **chữ số Ả Rập** (cỡ 13-14, kiểu chữ đứng), **canh giữa lề trên** và **ẩn số trang 1**. |
| **Thể thức đầu trang** | Quốc hiệu (12-13 pt in hoa đậm) & Tiêu ngữ (13-14 pt đậm, gạch chân liền); Tên cơ quan (12-13 pt in hoa đậm, gạch dưới dài 1/3-1/2); Số/ký hiệu (13 pt đứng); Địa danh, ngày tháng năm (13-14 pt nghiêng, ngày < 10 và tháng 1, 2 thêm số 0). |

Mẫu HTML/CSS in A4 chuẩn đã được đính kèm sẵn tại `templates/mau-van-ban-a4-nd30.html`.


## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Văn bản yêu cầu gốc** | Số, ký hiệu, ngày ban hành và trích yếu công văn/thông báo của cơ quan nhà nước. |
| **Nội dung cần giải trình** | Từng điểm vướng mắc, số liệu đối chiếu và lý do thực tế. |
| **Tài liệu chứng minh** | Danh mục phụ lục, hóa đơn, hợp đồng, ảnh chụp đính kèm. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Văn bản yêu cầu gốc": "<Số, ký hiệu, ngày ban hành và trích yếu công văn>",
  "Nội dung cần giải trình": "<Từng điểm vướng mắc, số liệu đối chiếu và lý do >",
  "Tài liệu chứng minh": "<Danh mục phụ lục, hóa đơn, hợp đồng, ảnh chụp đí>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Bóc tách từng yêu cầu của cơ quan quản lý
  - Liệt kê đầy đủ 100% các đầu mục yêu cầu từ thông báo gốc để không bỏ sót ý nào.
  - Đối chiếu từng ý với quy định pháp luật hiện hành và chứng từ thực tế của doanh nghiệp.

### Bước 2: Soạn thảo Công văn theo chuẩn A4 Nghị định 30/2020/NĐ-CP
  - Trình bày đúng khổ A4, lề 20-25/30-35/15-20 mm, Times New Roman 13-14 chữ đen, số trang canh giữa lề trên ẩn trang 1.
  - Dùng văn phong hành chính chuẩn mực, khách quan, trích dẫn chính xác số công văn phúc đáp.
  - Lập bảng đối chiếu 'Yêu cầu của cơ quan - Thực tế khắc phục/Giải trình - Tài liệu kèm theo'.

### Bước 3: Kiểm tra chéo phụ lục và nộp đúng thời hạn
  - Đóng dấu, ký số và đính kèm đủ phụ lục theo đúng thứ tự đánh số trong công văn.
  - Nộp qua hệ thống điện tử hoặc bưu chính có xác nhận trước hạn chót.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- Trích yếu Công văn đặt ngay dưới Số và ký hiệu, bắt đầu bằng chữ 'V/v ...', cỡ chữ 12-13 pt đứng.
- Mục Nơi nhận luôn kết thúc bằng ký hiệu ./.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Trả lời cảm tính, thiếu chứng cứ đối chiếu hoặc thiếu trích dẫn số văn bản đang phúc đáp.
- [!] Nộp quá thời hạn ghi trong thông báo của cơ quan nhà nước.

### Checklist đầu ra bắt buộc
- [ ] Công văn giải trình chuẩn thể thức NĐ 30/2020/NĐ-CP
- [ ] Bảng đối chiếu chi tiết từng điểm và danh mục phụ lục chứng minh

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/vn-cong-van-giai-trinh-co-quan-nha-nuoc.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\vn-cong-van-giai-trinh-co-quan-nha-nuoc` (Windows) hoặc `~/.gemini/config/plugins/vn-cong-van-giai-trinh-co-quan-nha-nuoc` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/vn-cong-van-giai-trinh-co-quan-nha-nuoc/` vào `.agents/skills/vn-cong-van-giai-trinh-co-quan-nha-nuoc` hoặc `.claude/skills/vn-cong-van-giai-trinh-co-quan-nha-nuoc`.

### Cấu trúc tệp trong Repository
```text
vn-cong-van-giai-trinh-co-quan-nha-nuoc/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/vn-cong-van-giai-trinh-co-quan-nha-nuoc/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
├── templates/mau-van-ban-a4-nd30.html  # Mẫu in A4 chuẩn NĐ 30/2020/NĐ-CP
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
