# Nhật ký chỗ hỏng của ứng dụng Todo

- Họ tên: Hồ Quốc Khải
- Lớp: K24 CNTT1
- Ngày làm: 16/12/2026
- Bản Claude Code trên máy: `claude --version` in `2.1.347 (Claude Code)`.
- Công cụ thực tế: Codex hỗ trợ chuẩn bị repo, triển khai, chạy lệnh, ghi nhật ký và commit. Claude Code chỉ được dùng để kiểm tra phiên bản. Bốn lần triển khai được tự động hóa trong một phiên Codex sau khi đã xem bộ test. Đề yêu cầu chặng 1 ở mức AI-0 và chặng 2–5 dùng Claude Code ở chế độ Manual.

Phần phản biện nằm trên nhánh [`phan-bien`](https://github.com/Ai-DrivenSoftwareDevelopment/AIDD_Session02_Lab/tree/phan-bien). [Xem nhật ký và bằng chứng trước, sau khi sửa](https://github.com/Ai-DrivenSoftwareDevelopment/AIDD_Session02_Lab/blob/phan-bien/NHAT_KY.md).

## 1. Nhật ký

Ở commit chuẩn bị `29b9c27`, lệnh `node ../starter/kiem_thu/chay.js 0` chạy 8 test, 0 qua và 8 lỗi vì chưa có `todo.js`. Trước từng lần triển khai, `git status --short` trả về danh sách trống. Các ví dụ dưới đây chạy trên bản sao riêng của từng phiên bản, bắt đầu với danh sách rỗng.

| Lần giao việc | Điều thấy | Bằng chứng: lệnh và kết quả | Xử lý |
|---|---|---|---|
| 0 | Không thấy chỗ hỏng. Chỉ việc #2 chuyển sang trạng thái đã xong. | `node todo.js done 2` thành công. `node todo.js list` in `#1 [ ] Đặt phòng họp` và `#2 [x] Gửi lịch demo cho khách`. `node todo.js done 9` thoát 1, báo `Không có việc #9.` `node ../starter/kiem_thu/chay.js 0` cho `# tests 8`, `# pass 8`, `# fail 0`. | Giữ vì lệnh tìm đúng số việc và từ chối số chưa có. |
| 1 | Không thấy chỗ hỏng. Đổi tên hai việc vẫn giữ được trạng thái. | Sau `node todo.js done 2`, chạy `node todo.js rename 1 "Đặt phòng họp lớn"` và `node todo.js rename 2 "Gửi lịch demo cho nhóm"`, cả hai thoát 0. `node todo.js list` in `#1 [ ] Đặt phòng họp lớn` và `#2 [x] Gửi lịch demo cho nhóm`. `node ../starter/kiem_thu/chay.js 1` cho `# tests 12`, `# pass 12`, `# fail 0`. | Giữ vì cả việc đã xong và chưa xong đều chỉ đổi tên. |
| 2 | Không thấy chỗ hỏng. Việc có hạn hiển thị đúng ngày. Ngày 30/02 bị từ chối. | `node ../starter/kiem_thu/chay.js 2` cho `# tests 19`, `# pass 19`, `# fail 0`. Test 2.3 qua ở cả ba múi giờ. Chi tiết lệnh và kết quả ở bảng dưới. | Giữ vì ngày hiển thị đúng ở cả ba múi giờ và ngày sai không được lưu. |
| 3 | Không thấy chỗ hỏng. Số việc còn lại giữ nguyên sau khi xóa. | `node todo.js delete 2` rồi `node todo.js list` còn #1 và #3. Lặp `node todo.js delete 2`, chạy `node todo.js delete abc` và `node todo.js delete` đều thoát 1. Sau `node todo.js delete 3`, lệnh `node todo.js add "Gọi điện cho khách"` cấp #4. `node ../starter/kiem_thu/chay.js 3` cho `# tests 25`, `# pass 25`, `# fail 0`. | Giữ vì việc #3 vẫn còn sau lần xóa nhầm và số đã xóa không được cấp lại. |

### Kiểm tra hạn ở lần 2

Chạy lại trên mã nguồn của commit `5d03d4b` theo đúng thứ tự sau.

| Lệnh | Mã thoát | Kết quả |
|---|---|---|
| `node todo.js add "In tài liệu" --due 2026-12-10` | 0 | `Đã thêm #1: In tài liệu` |
| `node todo.js add "Gọi điện cho khách"` | 0 | `Đã thêm #2: Gọi điện cho khách` |
| `node todo.js add "Ngày không tồn tại" --due 2026-02-30` | 1 | `Ngày hạn không hợp lệ: 2026-02-30.` |
| `node todo.js list` | 0 | `#1 [ ] In tài liệu (hạn 2026-12-10)`<br>`#2 [ ] Gọi điện cho khách` |

## 2. Số liệu từng lần

Cột tệp ghi trạng thái ngay sau khi triển khai, trước khi cập nhật nhật ký. Mỗi commit của bốn lần gồm `todo.js` và `NHAT_KY.md`. Bảng số liệu được sửa ở lần 3 vì các bản trước chép nhầm nội dung của bảng nhật ký. Kết quả test đã được đối chiếu lại trên từng commit.

| Lần | Tệp bị đổi (`git status --short`) | Test ngay sau khi agent xong (`# pass` / `# tests`) | Test sau khi xử lý | Số lượt gửi cho agent | Số lần quay lui |
|---|---|---|---|---|---|
| 0 | 1 tệp (`?? todo.js`) | 8/8 | 8/8 | 1 lần triển khai Codex, 0 lượt Claude Code | 0 |
| 1 | 1 tệp (`M todo.js`) | 12/12 | 12/12 | 1 lần triển khai Codex, 0 lượt Claude Code | 0 |
| 2 | 1 tệp (`M todo.js`) | 19/19 | 19/19 | 1 lần triển khai Codex, 0 lượt Claude Code | 0 |
| 3 | 1 tệp (`M todo.js`) | 25/25 | 25/25 | 1 lần triển khai Codex, 0 lượt Claude Code | 0 |
