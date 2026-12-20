# Playwright Learning · Toolshop

Nhật ký học kiểm thử tự động bằng Playwright và TypeScript trên [Practice Software Testing](https://practicesoftwaretesting.com/). Mỗi bài bắt đầu bằng việc thử tay, xác định kết quả mong đợi rồi viết test để kiểm tra lại.

## Tiến độ

| Bài | Mục tiêu | Trạng thái |
| --- | --- | --- |
| [TS00](https://github.com/congtoan27/playwright-learning/blob/main/tests/00.spec.ts) | Kiểm tra môi trường và danh mục | Bài khởi động có sẵn |
| [TS01](https://github.com/congtoan27/playwright-learning/blob/main/tests/01.spec.ts) | Tìm đúng một sản phẩm theo tên | Đã chạy đạt trên Edge |
| TS02 | Kiểm tra tìm kiếm không có kết quả | Bài tiếp theo |

## TS01 · Tìm kiếm theo tên

Khi tìm `Combination Pliers`, chữ này xuất hiện cả ở dòng từ khóa và trên thẻ sản phẩm. Chỉ kiểm tra từ khóa có thể bỏ sót trường hợp trang vẫn hiển thị các sản phẩm cũ.

- Kiểm tra thẻ đầu tiên xuất hiện trước khi tìm để biết trang đã tải danh mục.
- Kiểm tra từ khóa sau khi bấm Search, rồi lấy tất cả tên trong vùng kết quả.
- So sánh danh sách với mảng chứa một tên. Nếu có thêm Hammer, test cũng phải thất bại.

Lỗi đã gặp là nhầm `search-completed` với `search_completed`. Cả hai đều là chuỗi hợp lệ với TypeScript. Khi chạy trên trang thật, chỉ giá trị thứ hai khớp thuộc tính `data-test`.

Xem [nhật ký thực hành](https://github.com/congtoan27/playwright-learning/blob/main/nhat-ky.md) để đọc tiêu chí, kết quả thủ công và ghi chú về locator.

## Chạy trên máy

Cần Node.js từ 22 và kết nối Internet. Chạy các lệnh từ thư mục chứa `package.json`.

```sh
npm ci
npx playwright install chromium
npm run typecheck
npm test -- -g TS01 --headed
npm run report
```

Cấu hình ưu tiên Microsoft Edge khi có sẵn ở vị trí mặc định trên Windows. Dữ liệu trên website demo có thể thay đổi. Khi test lỗi, đối chiếu kết quả tìm kiếm thủ công trước khi sửa kỳ vọng.

## Ghi lại bài học tiếp theo

Mỗi bài nên có một file test và ghi chú về rủi ro, kết quả, lỗi gặp phải và cách xác minh. Chạy riêng bài mới rồi chạy cả bộ trước khi commit. Các bài mẫu và báo cáo sinh tự động được giữ ngoài lịch sử học cá nhân.
