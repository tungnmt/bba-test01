## Buổi 3: Các câu lệnh git
1. Khởi tạo dự án playwright: npm init playwright@latest

2.  
- git init: Tạo ra một kho lưu trữ Git trống. Lệnh này sẽ tạo ra một thư mục ẩn tên là .git ngay tại thư mục hiện hành của bạn để bắt đầu theo dõi các thay đổi.
- git add .: Thêm toàn bộ các file và thư mục mới tạo (bao gồm cả cấu hình Playwright) vào khu vực chuẩn bị (Staging Area) để sẵn sàng ghi nhận.
- git commit -m"init project": Ghi lại (chụp ảnh) trạng thái hiện tại của các file đã add vào lịch sử của Git với tin nhắn đính kèm là "init project"
- commit gồm: feat, fix, chore

# làm việc trên nhiều máy khác nhau: pull. push. remote
Câu lệnh reset commit. git reset HEAD~1
Câu lệnh set nhánh chính: git config --global init.defaultBranch main

Câu lệnh tạo nhánh. git branch <ten_nhanh>  (Note: tạo nhánh luôn đứng ở nhánh chính)
Câu lệnh chuyển nhánh: git checkout <ten_nhanh>
Câu lệnh gộp vừa tạo vừa chuyển sang nhánh vừa tạo. git checkout -b <ten_nhanh>
Câu lệnh kéo repo về máy. git clone <url>