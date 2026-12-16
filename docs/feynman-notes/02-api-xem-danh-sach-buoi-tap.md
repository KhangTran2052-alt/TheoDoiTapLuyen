- **Ngày hoàn thành:** 2026-12-16
- **Tuần lộ trình:** Tuần 2
- **File code liên quan:** `index,db, WorkourRepository `

---

## 1. Bài toán & Luồng chạy bằng lời bình dân
-   Đầu tiên ghi nhận dữ liệu GET/workout vào index gọi hàm layDanhSaxh trong workoutRepository.js để lấy dữ liệu từ db có Show đúng mã mà người dùng muốn lấy so sánh trong tủ map xem là mã nào lấy ra và sau đó trả về index 

---

## 2. Quyết định thiết kế tôi đã tự chọn (Tầng 1 & Tầng 2)
*(Nêu phương án bạn chọn cho cấu trúc dữ liệu, truy vấn/chỉ mục DB, API contract hoặc xử lý lỗi và lý do vì sao chọn phương án đó thay vì phương án còn lại.)*

- **Phương án đã chọn:** Phương án A (trả về danh sách buổi tập kèm sẵn mảng baiTap lồng bên trong thay vì tách rời)
- **Lý do:** đúng thực tế tránh mất đi dữ liệu của buổi tập, không truy vấn và không xem được danh sách bài tập nếu k làm như vậy

- **2 câu SELECT:** đầu tiên lấy ra các tủ là Các buổi tập, sau đó lấy ra 1 rỗ bài tập rồi dùng map để sắp xếp đúng theo mã buổi không phải select nhiều dòng né được lỗi N+1

---

## 3. Kiến thức JS / TS mới hiểu rõ (Tầng 3)
*(Ghi lại 1–3 khái niệm JS/TS hoặc JSDoc bạn vừa dùng và giải thích ý nghĩa bằng lời của bạn.)*

1. Cấu trúc Map (.set(), .get()) và Array.from(banDoBuoiTap.values()) map nghĩa là sắp xếp key,values hay tủ đồ và đồ bên trong theo đúng nơi nó thuộc về, .set lấy ra cái tủ trống ở đây là BuoiTap có baitap[] trống để dùng .get() để các bài tập vào tủ theo đúng mã, Array.from(banDoBuoiTap.values()) lấy mãn ra theo giá trị của baDoBuoiTap
2. 
3.  

---

## 4. Kết quả tự kiểm thử (3 ca bắt buộc)
| Loại ca | Kịch bản kiểm thử | Kết quả mong đợi | Kết quả thực tế (Đạt / Chưa đạt) |
| :--- | :--- | :--- | :--- |
| **Ca thường** | Truyền Get | Đúng và hoàn toàn hiện đủ dữ liệu | Đạt |
| **Ca biên** | Buoi tap có trạng thái "khong_tap" | Đúng và hoàn toàn hiện đủ dữ liệu| Đạt|
| **Ca lỗi** | sai đường dẫn| Lỗi|Đạt |

---

## 5. Điểm còn mơ hồ / Câu hỏi cho buổi sau
*(Ghi lại bất kỳ đoạn nào bạn vẫn thấy gợn hoặc chưa chắc chắn để hỏi lại giảng viên ở buổi kế tiếp.)*

- 
- 