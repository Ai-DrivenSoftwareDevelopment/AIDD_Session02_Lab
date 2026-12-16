# Nhật ký chỗ hỏng: app Todo làm bằng vibe coding

Bản thực hành có Codex hỗ trợ, dùng Codex thay Claude Code vì người làm không có gói Claude phù hợp. Chặng chuẩn bị cũng dùng Codex. Các dòng dưới ghi kết quả chạy thật.

- Họ tên: chờ xác nhận
- Lớp: chờ xác nhận
- Bản Claude Code cài trên máy (`claude --version`): 2.1.347 (chỉ kiểm tra phiên bản).
- Chế độ đã dùng: Codex trong phiên làm việc có quyền ghi do người dùng duyệt. Số lượt trong bảng đếm một lượt triển khai Codex cho mỗi chặng, 0 lượt Claude Code.
- Ngày làm: 2026-12-16

Mốc trước khi có app: `node ../starter/kiem_thu/chay.js 0` cho # tests 8, # pass 0, # fail 8 (thiếu todo.js). Trước mỗi lần, `git status --short` không in gì.

## 1. Nhật ký

Mỗi chỗ hỏng một dòng. Lần giao việc nào không thấy chỗ hỏng cũng ghi một dòng "Không thấy chỗ hỏng" kèm bằng chứng.
Cột "Bằng chứng" chép lệnh đã chạy (trong dấu backtick) và kết quả đọc được. Cột "Xử lý" bắt đầu bằng một trong ba chữ: Giữ, Sửa, Quay lui.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng trong các kiểm tra đã chạy | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0. `node todo.js done 9` trả mã 1. `node todo.js list` hiện #1 chưa xong và #2 đã xong | Giữ: add, list và done chạy đúng trong các tình huống đã thử. |
| 1 | Không thấy chỗ hỏng trong các kiểm tra đã chạy | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0. `node todo.js rename 1 "Đặt phòng họp lớn"` và `node todo.js rename 2 "Gửi lịch demo cho nhóm"` đều trả mã 0. `node todo.js list` giữ #1 [ ] và #2 [x] | Giữ: rename giữ nguyên số và trạng thái của việc. |
| 2 | Không thấy chỗ hỏng trong các kiểm tra đã chạy | `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0. `node todo.js add "Ngày không tồn tại" --due 2026-02-30` trả mã 1. `node todo.js list` hiện #1 có hạn 2026-12-10 và #2 không có hạn | Giữ: hạn lưu dạng ngày lịch và ngày không hợp lệ bị từ chối. |
| 3 | ... | ... | ... |

## 2. Số liệu từng lần

Ghi ngay khi agent báo xong, trước khi sửa gì.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | Không thấy chỗ hỏng trong các kiểm tra đã chạy | `node ../starter/kiem_thu/chay.js 0`: # tests 8, # pass 8, # fail 0. `node todo.js done 9` trả mã 1. `node todo.js list` hiện #1 chưa xong và #2 đã xong | Giữ: add, list và done chạy đúng trong các tình huống đã thử. | ... | ... |
| 1 | Không thấy chỗ hỏng trong các kiểm tra đã chạy | `node ../starter/kiem_thu/chay.js 1`: # tests 12, # pass 12, # fail 0. `node todo.js rename 1 "Đặt phòng họp lớn"` và `node todo.js rename 2 "Gửi lịch demo cho nhóm"` đều trả mã 0. `node todo.js list` giữ #1 [ ] và #2 [x] | Giữ: rename giữ nguyên số và trạng thái của việc. | ... | ... |
| 2 | Không thấy chỗ hỏng trong các kiểm tra đã chạy | `node ../starter/kiem_thu/chay.js 2`: # tests 19, # pass 19, # fail 0. `node todo.js add "Ngày không tồn tại" --due 2026-02-30` trả mã 1. `node todo.js list` hiện #1 có hạn 2026-12-10 và #2 không có hạn | Giữ: hạn lưu dạng ngày lịch và ngày không hợp lệ bị từ chối. | ... | ... |
| 3 | ... | ... | ... | ... | ... |
