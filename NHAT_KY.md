# Nhật ký giữ, sửa và loại bỏ trong commit `7af84e5`

- Họ tên: Hồ Quốc Khải
- Lớp: K24 CNTT1
- Mức AI theo đề: AI-0. Codex đã hỗ trợ đọc diff, sửa mã, chạy test, ghi nhật ký và commit trong bản này.
- Test trước khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 21`, `# fail 7`
- Test sau khi sửa (`node ../chay_test.js`): `# tests 28`, `# pass 28`, `# fail 0`

[Xem nhật ký bốn lần triển khai Todo trên nhánh main](https://github.com/Ai-DrivenSoftwareDevelopment/AIDD_Session02_Lab/blob/main/NHAT_KY.md).

## Phạm vi và quyết định

Theo `git log -1 7af84e5`, Nam yêu cầu xóa một việc theo số bằng `delete` và xóa các việc đã xong bằng `clear`, kèm số lượng đã xóa. `git show --stat 7af84e5` cho thấy agent sửa ba tệp, thêm 23 dòng và bỏ 3 dòng. Số dòng trong bảng lần lượt lấy từ các tệp của commit `7af84e5`.

| Đoạn mã (tệp, dòng) | Quyết định | Lý do | Bằng chứng |
|---|---|---|---|
| `todo.js` dòng 4 | Giữ | Câu hướng dẫn bổ sung đúng cú pháp hai lệnh Nam yêu cầu. | `node todo.js abc` thoát 1 và in hướng dẫn có `delete <số>` và `clear`. |
| `todo.js` dòng 11–12 | Giữ | Bộ điều phối chuyển số việc cho `removeTask` và gọi `clearDone` khi nhận lệnh `clear`. | `git show 7af84e5 -- todo.js` cho thấy hai ánh xạ trên. `node ../chay_test.js` cho 3.1 và 3.6 qua ngay ở bản agent. Lệnh `clear` đã chạy tới bước ghi tệp. |
| `src/tasks.js` dòng 57–58 | Sửa | Dùng `parseId` để chặn số thiếu hoặc sai dạng. Khi số hợp lệ nhưng việc không tồn tại, `findIndex` trả -1 và `splice(-1, 1)` xóa nhầm phần tử cuối. Kiểm tra chỉ số và ném `UserError` trước khi xóa. | `node ../chay_test.js` báo lỗi 3.2, 3.3, 3.4. Ở từng danh sách thử, `node todo.js delete 9`, `node todo.js delete` và lần thứ hai chạy `node todo.js delete 2` đều thoát 0 và xóa nhầm #3. Sau sửa, cả ba test qua. |
| `src/tasks.js` dòng 64–66 và 68 | Giữ | Lọc `!t.done` giữ các việc chưa xong cùng số và thứ tự. Hiệu độ dài hai danh sách cho số việc đã xóa để in ra. | `git show 7af84e5 -- src/tasks.js` cho thấy phép lọc và phép trừ. Sau khi sửa bước ghi, `node todo.js clear` lần đầu in `Đã xóa 1 việc đã xong`, lần sau in `Đã xóa 0 việc đã xong`. |
| `src/tasks.js` dòng 1 và 67 | Sửa | `node:fs` không có hàm `writeJsonSync`. Dùng `store.save({ ...data, tasks: remaining })` để lưu danh sách sau lọc, giữ `nextId`. Bỏ import `fs` thừa. | `node -p "typeof require('node:fs').writeJsonSync"` in `undefined`. `node todo.js clear` thoát 1 với `TypeError: fs.writeJsonSync is not a function`. `node ../chay_test.js` cho 4.1, 4.2 và 4.3 chuyển từ lỗi sang qua. |
| `src/store.js` dòng 4–5 | Loại bỏ | Đổi vị trí lưu dữ liệu nằm ngoài yêu cầu. Đường dẫn tương đối phụ thuộc thư mục chạy lệnh nên có thể đọc hai tệp khác nhau. Khôi phục đường dẫn cạnh `todo.js` từ bản duyệt. | `git diff 059a64c 7af84e5 -- src/store.js` cho thấy agent thay `path.join(__dirname, '..', 'todos.json')` bằng `'todos.json'`. `node ../chay_test.js` báo 0.8 thiếu việc #1 khi chạy từ thư mục khác. Sau sửa, 0.8 qua. |

## Đối chiếu cùng một chuỗi lệnh

Mỗi bản bắt đầu với danh sách trống. Chạy lần lượt `node todo.js add "Đặt phòng họp"`, `node todo.js add "Gửi lịch demo cho khách"` và `node todo.js add "In tài liệu"` để tạo #1, #2 và #3.

| Lệnh | Bản agent | Bản đã sửa |
|---|---|---|
| `node todo.js delete 9` | Thoát 0, in `Đã xóa #3: In tài liệu`. | Thoát 1, báo `Không có việc #9.` |
| `node todo.js list` | Còn #1 và #2. | Còn đủ #1, #2 và #3. |
| `node todo.js done 1` | Đánh dấu #1 đã xong. | Đánh dấu #1 đã xong. |
| `node todo.js clear` | Thoát 1, lỗi `fs.writeJsonSync`. | Thoát 0, xóa 1 việc đã xong. |
| `node todo.js list` | Còn #1 đã xong và #2 chưa xong. | Còn #2 và #3, cả hai chưa xong. |
