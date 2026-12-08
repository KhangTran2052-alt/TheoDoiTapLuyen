# Lộ trình 6 tuần – Ứng dụng Theo dõi tập luyện (`TheoDoiTapLuyen`)

Mục tiêu của lộ trình là vừa xây dựng hoàn chỉnh **3 chức năng lõi** của ứng dụng Theo dõi tập luyện, vừa giúp bạn nắm chắc nền tảng tư duy hệ thống và chuyển tiếp êm ái từ **JavaScript yếu** sang **TypeScript**.

---

## Quy tắc chung cho mọi tuần

Mỗi chức năng/nhiệm vụ đều phải đi qua **Quy trình 4 chặng**:
1. **Phác thảo:** Tự viết giả mã / luồng chạy (5–7 câu) trước khi code.
2. **Thực hành chu kỳ 20 phút:** Chia nhỏ, làm từng bước, hiểu tới đâu chắc tới đó.
3. **Kiểm thử:** Tự viết và kiểm chứng đủ **3 ca kiểm thử** (*Thường – Biên – Lỗi*).
4. **Tổng kết:** Viết ghi chú Feynman vào `docs/feynman-notes/` và cập nhật `docs/AI_LOG.md`.

---

## Giai đoạn 1: JavaScript nền tảng (`// @ts-check` + JSDoc) & 3 Chức năng lõi (Tuần 1–3)

> **Mục tiêu công nghệ:** Thành thạo cú pháp ES6+ cốt lõi, hiểu luồng HTTP và DB cơ bản, làm quen tư duy kiểu dữ liệu qua `// @ts-check` và JSDoc.

### Tuần 1: Nền tảng HTTP, Thiết kế dữ liệu & Chức năng 1 – Thêm buổi tập
* **Mục tiêu đầu ra:** Khởi chạy được server cơ bản, nhận request tạo mới một buổi tập và kiểm chứng dữ liệu hợp lệ.
* **Kiến thức trọng tâm:**
  * *Tầng 1:* Vòng đời HTTP Request/Response, HTTP Method (`POST`), Status Code (`201`, `400`), cấu trúc JSON.
  * *Tầng 2:* Phân tích bài toán "Buổi tập gồm những thông tin gì?", tự thiết kế schema buổi tập & API contract cho chức năng **Thêm buổi tập**.
  * *Tầng 3 (JS):* Bật `// @ts-check`, khai báo `/** @typedef */` bằng JSDoc, `const`/`let`, hàm bất đồng bộ `async`/`await`, destructuring.
* **Cổng chất lượng:** Kiểm tra `.gitignore` & `.env.example` (không lộ bí mật); validate đầu vào không để `catch` rỗng.

### Tuần 2: Lưu trữ DB, Truy vấn/Chỉ mục & Chức năng 2 – Tìm lịch sử tập
* **Mục tiêu đầu ra:** Lưu buổi tập bền vững vào cơ sở dữ liệu và xây dựng chức năng **Tìm kiếm / Lọc lịch sử tập** (theo ngày, loại bài tập, phân trang/sắp xếp cơ bản).
* **Kiến thức trọng tâm:**
  * *Tầng 1:* Cách DB lưu trữ bản ghi, truy vấn lọc & sắp xếp, khái niệm **chỉ mục (Index)** và khi nào cần đánh index cho cột ngày tập / loại bài tập.
  * *Tầng 2:* Thiết kế bảng/collection, thiết kế query parameters (`GET`) và cấu trúc dữ liệu trả về.
  * *Tầng 3 (JS):* `Array.prototype.map/filter` (nếu xử lý trong bộ nhớ), tách module kết nối DB và module xử lý nghiệp vụ với JSDoc.
* **Cổng chất lượng:** Tối ưu câu truy vấn DB (chỉ lấy dữ liệu cần thiết, tránh quét toàn bảng không cần thiết khi đã có index).

### Tuần 3: Chức năng 3 – Sửa / Xóa buổi tập & Xử lý lỗi có cấu trúc
* **Mục tiêu đầu ra:** Hoàn thiện chức năng **Sửa (`PUT`/`PATCH`)** và **Xóa (`DELETE`)** buổi tập; xử lý lỗi tập trung cho toàn bộ 3 chức năng lõi.
* **Kiến thức trọng tâm:**
  * *Tầng 1:* HTTP Idempotency (`PUT` vs `PATCH` vs `DELETE`), xử lý trạng thái không tìm thấy (`404`) và xung đột dữ liệu.
  * *Tầng 2:* Thiết kế cơ chế **bắt lỗi có cấu trúc** (Error class / Error middleware thống nhất, không `catch` rỗng) và phân tích tình huống **xử lý đồng thời** (ví dụ: 2 request cùng sửa hoặc một request sửa khi bản ghi vừa bị xóa).
  * *Tầng 3 (JS):* Kế thừa `Error` cơ bản trong JS, `try`/`catch`/`finally` đúng cách.
* **Cổng chất lượng:** Hoàn tất kiểm thử 3 ca (Thường – Biên – Lỗi) cho cả 3 chức năng lõi trước khi chuyển sang TypeScript.

---

## Giai đoạn 2: Chuyển đổi dần sang TypeScript & Đóng gói (Tuần 4–6)

> **Mục tiêu công nghệ:** Chuyển đổi từng phần từ `.js` sang `.ts`, hiểu lợi ích của kiểm tra kiểu tĩnh ở thời điểm biên dịch và hoàn thiện 5 cổng chất lượng.

### Tuần 4: Bước đệm TypeScript & Định nghĩa kiểu cho Buổi tập
* **Mục tiêu đầu ra:** Thiết lập `tsconfig.json` và chuyển đổi file định nghĩa dữ liệu / model buổi tập từ `.js` (JSDoc) sang `.ts`.
* **Kiến thức trọng tâm:**
  * *Tầng 2:* Tái cấu trúc hợp đồng dữ liệu: phân biệt dữ liệu đầu vào khi tạo (`CreateWorkoutInput`), khi sửa (`UpdateWorkoutInput`) và dữ liệu lưu trữ (`Workout`).
  * *Tầng 3 (TS):* Cài đặt TypeScript, hiểu `tsconfig.json` (`strict`, `outDir`, `rootDir`), chuyển `JSDoc @typedef` thành `interface` và `type`, hiểu `Partial<T>` / `Pick<T>` ở mức cơ bản.
* **Cổng chất lượng:** Đảm bảo dự án vẫn chạy được sau khi chuyển đổi phần đầu tiên (không chuyển ồ ạt gây vỡ hệ thống).

### Tuần 5: Hoàn tất chuyển đổi TypeScript cho 3 chức năng lõi
* **Mục tiêu đầu ra:** Toàn bộ mã nguồn xử lý Thêm / Tìm lịch sử / Sửa / Xóa buổi tập chạy hoàn toàn bằng `.ts`, biên dịch sạch không lỗi kiểu.
* **Kiến thức trọng tâm:**
  * *Tầng 2:* Kiểu hóa (typing) cho lớp xử lý lỗi có cấu trúc và các hàm truy vấn DB.
  * *Tầng 3 (TS):* Kiểu dữ liệu cho hàm (`Promise<T>`), `unknown` thay cho `any` khi bắt lỗi trong `catch`, type narrowing cơ bản (`error instanceof Error`).
* **Cổng chất lượng:** Chạy lại đầy đủ 3 ca kiểm thử (Thường – Biên – Lỗi) cho cả 3 chức năng trên phiên bản TypeScript.

### Tuần 6: Tổng kiểm tra 5 cổng chất lượng & Đóng gói Docker
* **Mục tiêu đầu ra:** Ứng dụng chạy ổn định trong container Docker, sạch sẽ về bảo mật, DB, xử lý đồng thời và lỗi.
* **Kiến thức trọng tâm:**
  * *Tầng 1 & 2:* Hiểu sự khác biệt giữa môi trường máy cá nhân và container; vòng đời build TypeScript -> chạy JavaScript thành phẩm (`dist/`).
  * *Tầng 3 (Cấu hình):* Viết `Dockerfile` (ưu tiên multi-stage build nhẹ gọn), `.dockerignore`, truyền biến môi trường từ `.env` khi chạy container (tuyệt đối không nhúng `.env` vào image).
* **Cổng chất lượng tổng kết (5/5):**
  1. [ ] Không lộ bí mật trong Git và trong Docker image.
  2. [ ] Truy vấn DB tối ưu và có chỉ mục hợp lý.
  3. [ ] Đã kiểm tra kịch bản xử lý đồng thời cho Sửa/Xóa.
  4. [ ] Toàn bộ luồng bắt lỗi có cấu trúc, không còn `catch` rỗng.
  5. [ ] Đóng gói và chạy thử thành công bằng Docker.
