# Toolshop · Nhật ký cá nhân

## Theo dõi tiến độ

Đánh dấu khi tự viết, chạy riêng và giải thích được. Ghi số liệu của chính mình.

| Mã | Hành vi | Kết quả cá nhân | Bằng chứng |
|---|---|---|---|
| TS01 | Một tên chính xác | PASS trên Edge | [TS01](tests/01.spec.ts) |
| TS02 | Không còn dữ liệu cũ sau tìm kiếm rỗng | Chưa chạy | |
| TS03 | Hai bộ từ khóa và tên kỳ vọng | Chưa chạy | |
| TS04 | Đúng tên và giá ở chi tiết | Chưa chạy | |
| TS05 | Hai đơn vị và thành tiền | Chưa chạy | |
| TS06 | API danh sách và chi tiết | Chưa chạy | |
| TS07 | Tên và thứ tự UI so với phản hồi | Chưa chạy | |
| TS-A | Tự chọn tên mới | Chưa chạy | |
| TS-B | Phục hồi sau tìm kiếm rỗng | Chưa chạy | |
| TS-C | Số lượng 3 | Chưa chạy | |

## Phiếu thực hành TS01

- Ngày, trình duyệt, phiên bản, ngôn ngữ
- Điều kiện ban đầu gồm trang chủ đã hiển thị sản phẩm và ngôn ngữ EN
- Rủi ro nếu chỉ kiểm tra chữ xuất hiện
- Tiêu chí và nguồn của kết quả mong đợi

| Bước | Hành động | Mong đợi | Thực tế | Đạt / Lỗi |
|---|---|---|---|---|
| 1 | Mở Toolshop | Có danh mục | Hiển thị danh sách sản phẩm  | Đạt |
| 2 | Nhập Combination Pliers và bấm Search | Đúng từ khóa trên trang | Hiển thị Searched for: Combination Pliers | Đạt |
| 3 | Đọc tên trong vùng kết quả | Một tên khớp theo dữ liệu bài tập | Hiển thị 1 sản phẩm Combination Pliers | Đạt |

### Bốn câu hỏi sau khi tìm Combination Pliers

Thay từng dấu `...` bằng điều bạn quan sát được rồi nhấn Ctrl+S.

1. Số sản phẩm tìm thấy — Mình đếm được 1 thẻ sản phẩm.
2. Tên sản phẩm — Trên thẻ kết quả ghi Combination Pliers
3. Giá sản phẩm — Giá hiển thị trên thẻ là $14.15 USD.
4. Vì sao mình kết luận như vậy? — Kết quả mong đợi là hệ thống hiển thị duy nhất một sản phẩm có tên Combination Pliers. Sau khi tìm kiếm, hệ thống hiển thị đúng từ khóa, đúng số lượng và đúng tên sản phẩm. Kết quả thực tế khớp với kết quả mong đợi nên test case TS01 được đánh giá PASS.

Gợi ý cho câu 4 — So sánh số thẻ và tên trên thẻ với kỳ vọng. Dòng “Searched for” chỉ cho biết từ khóa đã nhập. Giá là thông tin quan sát thêm trong bài này.

## Dùng lại mẫu này cho từng bài sau

- Mã, tên, dữ liệu, điều kiện trước
- Rủi ro cần kiểm tra
- Thao tác, kỳ vọng và kết quả từng bước
- File, lệnh chạy, môi trường và bằng chứng
- Thử thay đổi một kỳ vọng, dự đoán và ghi kết quả
- Bước sai đầu tiên, nguyên nhân, cách sửa và chạy lại
- Phần mình tự viết, phần có tham khảo
- Một điều test này chưa chứng minh
- Lời giải thích trong 60 giây

### Locator đã kiểm tra trong TS01

1. Ô nhập Search
- Tên thẻ HTML: input
- data-test: search-query

2. Nút Search
- Tên thẻ HTML: button
- data-test: search-submit

3. Nút X xóa từ khóa
- Tên thẻ HTML: button
- data-test: search-reset

4. Tên sản phẩm Combination Pliers
- Tên thẻ HTML: h5
- data-test: product-name

5. Giá sản phẩm
- Tên thẻ HTML: span
- data-test: product-price