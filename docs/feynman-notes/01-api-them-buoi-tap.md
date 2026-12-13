- **Ngày hoàn thành:** 2026-12-13
- **Tuần lộ trình:** Tuần 1
- **File code liên quan:** `index,db, validateWorkout, WorkourRepository `

---

## 1. Bài toán & Luồng chạy bằng lời bình dân
*(Giải thích tính năng này giải quyết việc gì và dữ liệu đi từ lúc người dùng bấm gửi đến lúc nhận kết quả như thế nào trong 5–7 câu bình dân.)*

- Giải quyết thêm Buoi tap và thêm danh sach bai tap, đủ các dữ liệu khi nhập đủ thông tin và bấm gửi nếu dữ liệu đúng qua hàm kiểm tra thì sẽ được thêm vào db, sau đó UI sẽ có thể lấy ra từ db thông qua mã

---

## 2. Quyết định thiết kế tôi đã tự chọn (Tầng 1 & Tầng 2)
*(Nêu phương án bạn chọn cho cấu trúc dữ liệu, truy vấn/chỉ mục DB, API contract hoặc xử lý lỗi và lý do vì sao chọn phương án đó thay vì phương án còn lại.)*

- **Phương án đã chọn:** Chọn Kiểu TênBuoi  NULL, Thiết kê qua SQL sever
- **Lý do:** Cấu trúc đang giảng cho người mới

---

## 3. Kiến thức JS / TS mới hiểu rõ (Tầng 3)
*(Ghi lại 1–3 khái niệm JS/TS hoặc JSDoc bạn vừa dùng và giải thích ý nghĩa bằng lời của bạn.)*

1. async và await: đợi hàm thực thi xong mới chạy bước tiếp theo
2. typeof data.thoiLuongPhut !== "number" : typeof dành cho so sánh các kiểu dữ liệu ví dụ: string
3.  

---

## 4. Kết quả tự kiểm thử (3 ca bắt buộc)
| Loại ca | Kịch bản kiểm thử | Kết quả mong đợi | Kết quả thực tế (Đạt / Chưa đạt) |
| :--- | :--- | :--- | :--- |
| **Ca thường** | Nhập đủ dữ liệu | Đúng và hoàn toàn hiện đủ dữ liệu | Đạt |
| **Ca biên** | Nhập không tập và cho baiTap rỗng, không cần nhập tenBuoi | Đúng và hoàn toàn hiện đủ dữ liệu| Đạt|
| **Ca lỗi** | Nhập thiếu sai tên Baitap| Lỗi 400|Đạt |

---

## 5. Điểm còn mơ hồ / Câu hỏi cho buổi sau
*(Ghi lại bất kỳ đoạn nào bạn vẫn thấy gợn hoặc chưa chắc chắn để hỏi lại giảng viên ở buổi kế tiếp.)*

- error instanceof SyntaxError 
- 