# 🎯 Task Timer - Pomodoro App

Ứng dụng Pomodoro Timer hiện đại được xây dựng bằng React Native và Expo, giúp bạn quản lý thời gian làm việc hiệu quả với kỹ thuật Pomodoro.

## ✨ Tính năng chính

### 📱 Yêu cầu tối thiểu (Đã hoàn thành)

- ✅ **Hai chế độ timer**: Work (25 phút) và Break (5 phút)
- ✅ **Timer chạy nền**: Ứng dụng tiếp tục đếm ngược khi chuyển sang background
- ✅ **Thông báo thông minh**: Nhận thông báo khi phiên làm việc kết thúc
- ✅ **Lưu trữ lịch sử**: Tất cả phiên làm việc được lưu vào AsyncStorage
- ✅ **Quản lý quyền**: Xử lý quyền thông báo một cách chuyên nghiệp

### 🚀 Tính năng mở rộng

- ⚙️ **Tùy chỉnh thời gian**: Điều chỉnh độ dài phiên Work và Break theo ý muốn
- 📊 **Biểu đồ thống kê**: Xem số phiên hoàn thành theo ngày/tuần với biểu đồ trực quan
- 📝 **Lịch sử chi tiết**: Xem lại tất cả các phiên đã hoàn thành
- 📈 **Thống kê hàng ngày**: Theo dõi năng suất với số liệu cụ thể
- 💪 **Insights thông minh**: Nhận gợi ý dựa trên hiệu suất của bạn
- 🔔 **Cài đặt thông báo**: Bật/tắt thông báo, âm thanh, rung
- 📱 **Keep Awake**: Màn hình không tắt khi timer đang chạy
- 🎯 **Haptic Feedback**: Phản hồi chạm cho trải nghiệm tốt hơn
- 🌓 **Giao diện hiện đại**: UI đẹp mắt, dễ sử dụng với màu sắc phân biệt rõ ràng

## 🏗️ Cấu trúc dự án

```
Bt_Expo/
├── App.tsx                      # Component chính với Navigation
├── app.json                     # Cấu hình Expo
├── package.json                 # Dependencies
├── tsconfig.json                # TypeScript configuration
├── babel.config.js              # Babel configuration
│
├── screens/                     # Màn hình chính
│   ├── TimerScreen.tsx         # Màn hình timer
│   ├── StatisticsScreen.tsx    # Màn hình thống kê
│   ├── HistoryScreen.tsx       # Màn hình lịch sử
│   └── SettingsScreen.tsx      # Màn hình cài đặt
│
├── components/                  # Components tái sử dụng
│   ├── TimerDisplay.tsx        # Hiển thị timer
│   └── TimerControls.tsx       # Các nút điều khiển
│
├── hooks/                       # Custom hooks
│   └── usePomodoro.ts          # Hook quản lý logic timer
│
├── services/                    # Services
│   ├── storage.ts              # AsyncStorage operations
│   └── notifications.ts        # Notification handling
│
└── assets/                      # Hình ảnh, icons
```

## 📦 Cài đặt

### Yêu cầu hệ thống

- Node.js (v14 trở lên)
- npm hoặc yarn
- Expo CLI
- iOS Simulator / Android Emulator hoặc thiết bị thật

### Bước 1: Clone hoặc tải project

```bash
cd Bt_Expo
```

### Bước 2: Cài đặt dependencies

```bash
npm install
```

hoặc

```bash
yarn install
```

### Bước 3: Khởi động ứng dụng

```bash
npm start
# hoặc
npx expo start
```

### Bước 4: Chạy trên thiết bị

- **iOS**: Nhấn `i` trong terminal hoặc scan QR code bằng Expo Go app
- **Android**: Nhấn `a` trong terminal hoặc scan QR code bằng Expo Go app
- **Web**: Nhấn `w` trong terminal

## 🎮 Hướng dẫn sử dụng

### 1. Màn hình Timer

- **START**: Bắt đầu phiên làm việc
- **PAUSE**: Tạm dừng timer
- **RESUME**: Tiếp tục timer
- **RESET**: Đặt lại timer về ban đầu
- **SKIP**: Bỏ qua phiên hiện tại
- **Chuyển đổi mode**: Chọn giữa Work và Break (chỉ khi idle)

### 2. Màn hình Statistics

- Xem tổng quan ngày hôm nay
- Biểu đồ hoạt động trong tuần
- Insights và gợi ý cải thiện

### 3. Màn hình History

- Xem lịch sử 50 phiên gần nhất
- Thống kê tổng hợp theo ngày
- Pull-to-refresh để cập nhật

### 4. Màn hình Settings

- Điều chỉnh thời gian Work (1-60 phút)
- Điều chỉnh thời gian Break (1-30 phút)
- Bật/tắt thông báo
- Bật/tắt âm thanh
- Bật/tắt rung (haptic feedback)
- Xóa toàn bộ lịch sử

## 🔧 Công nghệ sử dụng

### Core Technologies
- **React Native**: Framework phát triển mobile
- **Expo**: Nền tảng và công cụ cho React Native
- **TypeScript**: Ngôn ngữ lập trình type-safe

### Expo Packages
- `expo-notifications`: Quản lý thông báo
- `expo-keep-awake`: Giữ màn hình sáng
- `expo-haptics`: Phản hồi chạm
- `expo-device`: Thông tin thiết bị

### Navigation & UI
- `@react-navigation/native`: Navigation
- `@react-navigation/bottom-tabs`: Bottom tab navigation
- `react-native-chart-kit`: Biểu đồ
- `react-native-svg`: Hỗ trợ SVG cho charts

### Storage
- `@react-native-async-storage/async-storage`: Lưu trữ local

## 📱 Tính năng nổi bật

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

## 🐛 Xử lý lỗi thường gặp

### Thông báo không hoạt động
1. Kiểm tra quyền thông báo trong Settings của điện thoại
2. Đảm bảo đã bật "Enable Notifications" trong app
3. Test trên thiết bị thật (simulator/emulator có thể hạn chế)

### Timer không chạy chính xác ở background
- Đây là hành vi bình thường của iOS/Android
- Timer sẽ đồng bộ khi quay lại app
- Thông báo vẫn hoạt động đúng giờ

### Chart không hiển thị
- Chạy `npm install` lại
- Đảm bảo `react-native-svg` được cài đúng
- Clear cache: `npx expo start -c`

## 📝 Ghi chú về Performance

- AsyncStorage được tối ưu cho dữ liệu nhỏ-trung bình
- Lưu tối đa 50 session gần nhất để hiển thị
- Chart chỉ hiển thị 7 ngày gần nhất
- Auto-cleanup data cũ (có thể implement thêm)

## 🎨 Tùy chỉnh

### Thay đổi màu chủ đạo

Tìm và thay thế màu trong các file components:
- Work mode: `#FF6B6B` (đỏ cam)
- Break mode: `#4ECDC4` (xanh ngọc)

### Thay đổi thời gian mặc định

Sửa file `services/storage.ts`:
```typescript
const DEFAULT_SETTINGS: PomodoroSettings = {
  workDuration: 25,    // Thay đổi ở đây
  breakDuration: 5,    // Thay đổi ở đây
  ...
};
```

## 🚀 Build cho Production

### Android

```bash
expo build:android
# hoặc
eas build --platform android
```

### iOS

```bash
expo build:ios
# hoặc
eas build --platform ios
```

## 📄 License

MIT License - Tự do sử dụng cho mục đích học tập và thương mại.

## 👨‍💻 Tác giả

Bài tập React Native cơ bản với Expo - Task Timer (Pomodoro)

## 🙏 Credits

- Kỹ thuật Pomodoro bởi Francesco Cirillo
- Icons: Emoji Unicode
- Charts: react-native-chart-kit

## 📞 Liên hệ & Support

Nếu gặp vấn đề hoặc có câu hỏi, vui lòng tạo issue trong repository.

---

**Chúc bạn làm việc hiệu quả với Task Timer! 🎯✨**
