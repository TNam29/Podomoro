#  Task Timer - Pomodoro App

Ứng dụng Pomodoro Timer hiện đại được xây dựng bằng React Native và Expo, giúp bạn quản lý thời gian làm việc hiệu quả với kỹ thuật Pomodoro.

##  Tính năng chính

###  Yêu cầu tối thiểu (Đã hoàn thành)

-  **Hai chế độ timer**: Work (25 phút) và Break (5 phút)
-  **Timer chạy nền**: Ứng dụng tiếp tục đếm ngược khi chuyển sang background
-  **Thông báo thông minh**: Nhận thông báo khi phiên làm việc kết thúc
-  **Lưu trữ lịch sử**: Tất cả phiên làm việc được lưu vào AsyncStorage
-  **Quản lý quyền**: Xử lý quyền thông báo một cách chuyên nghiệp

###  Tính năng mở rộng

-  **Tùy chỉnh thời gian**: Điều chỉnh độ dài phiên Work và Break theo ý muốn
-  **Biểu đồ thống kê**: Xem số phiên hoàn thành theo ngày/tuần với biểu đồ trực quan
-  **Lịch sử chi tiết**: Xem lại tất cả các phiên đã hoàn thành
-  **Thống kê hàng ngày**: Theo dõi năng suất với số liệu cụ thể
-  **Insights thông minh**: Nhận gợi ý dựa trên hiệu suất của bạn
-  **Cài đặt thông báo**: Bật/tắt thông báo, âm thanh, rung
-  **Keep Awake**: Màn hình không tắt khi timer đang chạy
-  **Haptic Feedback**: Phản hồi chạm cho trải nghiệm tốt hơn
-  **Giao diện hiện đại**: UI đẹp mắt, dễ sử dụng với màu sắc phân biệt rõ ràng


##  Hướng dẫn sử dụng

### 1. Màn hình Timer

![](screenshots/timer.png)

- **START**: Bắt đầu phiên làm việc
- **PAUSE**: Tạm dừng timer
- **RESUME**: Tiếp tục timer
- **RESET**: Đặt lại timer về ban đầu
- **SKIP**: Bỏ qua phiên hiện tại
- **Chuyển đổi mode**: Chọn giữa Work và Break (chỉ khi idle)

  ![](screenshots/timer2.png)

### 2. Màn hình Statistics

![](screenshots/thongke.png)

- Xem tổng quan ngày hôm nay
- Biểu đồ hoạt động trong tuần
- Insights và gợi ý cải thiện

### 3. Màn hình History

![](screenshots/lichsu.png)

- Xem lịch sử 50 phiên gần nhất
- Thống kê tổng hợp theo ngày
- Pull-to-refresh để cập nhật

### 4. Màn hình Settings

![](screenshots/caidat.png)

- Điều chỉnh thời gian Work (1-60 phút)
- Điều chỉnh thời gian Break (1-30 phút)
- Bật/tắt thông báo
- Bật/tắt âm thanh
- Bật/tắt rung (haptic feedback)
- Xóa toàn bộ lịch sử

##  Công nghệ sử dụng

### Core Technologies
- **React Native**: Framework phát triển mobile
- **Expo**: Nền tảng và công cụ cho React Native
- **TypeScript**: Ngôn ngữ lập trình type-safe


##  Tính năng nổi bật

### 1. Timer chạy nền
Timer tiếp tục hoạt động khi app ở background và tự động đồng bộ khi quay lại.

### 2. Thông báo thông minh
- Thông báo khi phiên kết thúc
- Tự động chuyển sang mode tiếp theo
- Hỗ trợ cả iOS và Android

### 3. Haptic Feedback
- Rung nhẹ khi bắt đầu/dừng
- Rung mạnh khi hoàn thành phiên
- Có thể tắt trong Settings

### 4. Keep Awake
Màn hình không tự động tắt khi timer đang chạy.

### 5. Thống kê chi tiết
- Số phiên hoàn thành
- Tổng thời gian làm việc
- Tỷ lệ năng suất
- Biểu đồ theo tuần

