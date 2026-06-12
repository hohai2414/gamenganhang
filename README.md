# Banking Leadership Academy (Blue Premium Edition)

Hệ thống giả lập và đào tạo năng lực lãnh đạo ngân hàng gamified (game hóa) được thiết kế chuyên biệt cho ngành ngân hàng thương mại Việt Nam. Giao diện được thiết kế lại hoàn toàn theo phong cách Blue Premium sang trọng, tích hợp nhiều cơ chế tương tác thông minh như trợ giúp 50:50, nhân đôi điểm số, biểu đồ mạng nhện SVG động và âm thanh phản hồi trực quan.

## Tính Năng Nổi Bật

1. **Thiết Kế Blue Premium Hiện Đại:**
   - Bảng màu xanh dương chuyên nghiệp phong cách ngân hàng kết hợp hiệu ứng kính (glassmorphic), các viền sáng mượt mà và chuyển động thẻ tinh tế.
   - Thích ứng hoàn toàn trên các thiết bị di động và máy tính bảng.

2. **Quy Mô 70 Tình Huống Thực Tế:**
   - 10 tình huống cho mỗi chủ đề trong số 7 nhóm năng lực cốt lõi:
     - Tư duy chiến lược (Strategy)
     - Quản trị đội ngũ (Team)
     - Coaching & Phát triển nhân sự (Coaching)
     - Quản trị rủi ro (Risk)
     - Quản lý thay đổi (Change)
     - Dịch vụ khách hàng (Service)
     - Đạo đức & Tuân thủ (Ethics)
   - Tất cả các tình huống đều tập trung vào các bài toán thực tiễn của ngân hàng như: AML, xử lý nợ quá hạn, bán chéo Bancassurance, chuyển đổi số quầy, bảo mật sinh trắc học, quản trị xung đột KPIs và khủng hoảng truyền thông.

3. **Hệ Thống Trợ Giúp & Quyền Năng:**
   - **Quyền trợ giúp 50:50:** Ẩn đi 2 phương án trả lời không tối ưu nhất, chỉ giữ lại đáp án xuất sắc (100 điểm) và một đáp án phụ ngẫu nhiên.
   - **Nhân đôi số điểm (Double Points):** Cơ chế mạo hiểm "được ăn cả ngã về không". Nếu chọn trúng đáp án xuất sắc nhất (100 điểm) sẽ nhận được **200 XP**, nếu chọn bất kỳ đáp án nào khác sẽ nhận **0 XP**.

4. **Biểu Đồ Radar SVG Động (Mạng Nhện):**
   - Vẽ trực tiếp biểu đồ năng lực đa chiều bằng mã nguồn SVG thuần túy. Điểm số của từng trục năng lực sẽ cập nhật tự động bằng điểm trung bình thực tế các câu hỏi bạn đã giải trong chuyên đề đó.

5. **Lưu Trữ Tiến Trình Tự Động (Local Storage):**
   - Lưu lại điểm XP, cấp độ, chuỗi ngày học liên tục (streak), vị trí xếp hạng, các tình huống đã giải, số lượt trợ giúp còn lại và trạng thái mở khóa của 15 huy hiệu thành tích danh giá.

6. **Hiệu Ứng Pháo Hoa & Âm Thanh Sinh Học:**
   - Sử dụng Web Audio API để tạo các hợp âm phản hồi đúng/sai, âm thanh kích hoạt trợ giúp và khúc nhạc mừng thăng cấp.
   - Hiệu ứng pháo hoa Confetti khi thăng cấp hoặc mở khóa huy hiệu.

7. **Tương Thích Element SDK:**
   - Hỗ trợ thay đổi trực tiếp cấu hình giao diện (tiêu đề, màu nền, màu chữ, nút nhấn, cỡ chữ) từ bảng điều khiển Element SDK của hệ thống.

## Hướng Dẫn Sử Dụng & Chạy Dự Án

### Chạy Cục Bộ
Dự án được xây dựng dưới dạng module ES6 thuần túy, do đó cần được chạy qua một Live Server hoặc HTTP Server cục bộ để tránh lỗi CORS đối với các file JS.
Bạn có thể chạy dự án thông qua bất kỳ công cụ nào sau đây:

**Cách 1: Sử dụng VS Code Live Server extension**
- Nhấp chuột phải vào file [index.html](file:///C:/Users/Dell/.gemini/antigravity/scratch/banking-leadership-academy/index.html) và chọn **Open with Live Server**.

**Cách 2: Sử dụng Python (từ dòng lệnh)**
```bash
cd C:\Users\Dell\.gemini\antigravity\scratch\banking-leadership-academy
python -m http.server 8000
```
Sau đó truy cập địa chỉ `http://localhost:8000` trên trình duyệt.

**Cách 3: Sử dụng Node.js (npx)**
```bash
cd C:\Users\Dell\.gemini\antigravity\scratch\banking-leadership-academy
npx http-server -p 8000
```

## Các Tệp Tin Trong Dự Án

- [index.html](file:///C:/Users/Dell/.gemini/antigravity/scratch/banking-leadership-academy/index.html) - Cấu trúc giao diện và layout chính.
- [style.css](file:///C:/Users/Dell/.gemini/antigravity/scratch/banking-leadership-academy/style.css) - Hệ thống CSS, màu sắc, hiệu ứng bóng mờ và biểu đồ radar.
- [data.js](file:///C:/Users/Dell/.gemini/antigravity/scratch/banking-leadership-academy/data.js) - Kho dữ liệu tĩnh gồm 70 tình huống chi tiết và 15 huy hiệu.
- [app.js](file:///C:/Users/Dell/.gemini/antigravity/scratch/banking-leadership-academy/app.js) - Trình quản lý logic game, xử lý trợ giúp, âm thanh, biểu đồ và đồng bộ dữ liệu.
