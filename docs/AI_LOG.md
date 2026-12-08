# Nhật ký sử dụng AI (`AI_LOG`)

> **Mục đích:** Theo dõi những gì bạn nhờ AI hỗ trợ để chắc chắn bạn luôn là người nắm quyền kiểm soát kiến trúc, tự kiểm chứng lại kết quả và phát hiện kịp thời các điểm AI giải thích chưa đủ hoặc sai ngữ cảnh.

## Hướng dẫn ghi chép nhanh
- **Tầng năng lực:** Ghi `Tầng 1` (Nền tảng), `Tầng 2` (Thiết kế), hoặc `Tầng 3` (Cú pháp JS/TS & Cấu hình).
- **Mình đã kiểm tra gì:** Ghi cụ thể cách bạn tự kiểm chứng (tự đọc lại tài liệu, chạy thử 3 ca kiểm thử, kiểm tra query DB, sửa lại giả mã...).
- **AI sai hoặc thiếu ở đâu:** Ghi trung thực những chỗ AI giả định sai, giải thích khó hiểu, hoặc bỏ sót trường hợp biên/lỗi. Nếu AI làm tốt, ghi rõ bạn đã học được điểm gì.

---

## Bảng theo dõi

| Ngày | Việc nhờ AI | Tầng năng lực | Mình đã kiểm tra gì | AI sai hoặc thiếu ở đâu |
| :--- | :--- | :--- | :--- | :--- |
| *(Ví dụ) 2026-12-09* | *So sánh 2 cách lưu ngày tập (ISO string vs Timestamp)* | *Tầng 1 & Tầng 2* | *Tự kiểm tra cách sắp xếp và lọc theo khoảng ngày trên DB dự định dùng* | *AI chưa nhắc rõ múi giờ (UTC vs giờ Việt Nam +7), mình đã tự bổ sung quy ước UTC* |
| | | | | |
