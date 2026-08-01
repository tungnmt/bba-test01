1. git commit --amend -m "<message>"

Công dụng:
- Thay đổi message của commit gần nhất.
- Nếu có file đang ở Staging Area thì commit đó sẽ được cập nhật thêm file.

Ví dụ:

git commit -m "add login"

↓

git commit --amend -m "add login page"

Kết quả:
- Commit cũ được thay bằng commit mới với message mới.

==================================================

2. git restore --staged <file>

Công dụng:
- Đưa file ra khỏi Staging Area.
- Không làm mất nội dung file.

Ví dụ:

git add file1

↓

git restore --staged file1

Kết quả:

Working Directory
    file1

Staging Area
    (rỗng)

==================================================

3. git reset HEAD~1

Công dụng:
- Quay lại commit trước đó.
- Commit cuối cùng bị xóa khỏi Local Repository.
- Các thay đổi của file vẫn còn trong Working Directory (mặc định là --mixed).

Ví dụ:

Commit 1
↓

Commit 2

↓

git reset HEAD~1

Kết quả:

Commit 2 bị xóa.

Branch quay về Commit 1.

File của Commit 2 vẫn còn để chỉnh sửa hoặc commit lại.