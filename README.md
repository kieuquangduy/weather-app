# Weather App

Ứng dụng tra cứu thời tiết xây dựng bằng **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS** và **Visual Crossing Weather API**.

## Sơ đồ cây Component & Vị trí State

Toàn bộ state của ứng dụng được quản lý tập trung tại **`WeatherDashboard`** (Client Component) theo mô hình *lifting state up*; các component con đều không giữ state (stateless) và chỉ nhận dữ liệu/callback qua `props`:

```text
RootLayout (src/app/layout.tsx)
└── HomePage (src/app/page.tsx)
    └── WeatherDashboard ("use client")   ◄── State: location, weather, status, error
        ├── WeatherSearch                 ◄── props: location, onLocationChange, onSearch, loading
        ├── CurrentWeather                ◄── props: current, timezone
        ├── WeatherDetails                ◄── props: current
        └── HourlyForecast                ◄── props: days, timezone
```

**Chi tiết state tại `WeatherDashboard`:**
- `location` (`string`): Tên thành phố người dùng đang nhập / tìm kiếm.
- `weather` (`VisualCrossingResponse | null`): Dữ liệu thời tiết trả về từ `/api/weather`.
- `status` (`"idle" | "loading" | "success" | "error"`): Trạng thái luồng gọi API để điều khiển UI.
- `error` (`string`): Thông báo lỗi khi tìm kiếm thất bại.

*(Các component `CurrentWeather`, `WeatherDetails`, `HourlyForecast` chỉ được render khi `status === "success"` và `weather !== null`.)*

## Cài đặt & Chạy dự án

1. Cài đặt dependencies:
   ```bash
   npm install
   ```

2. Tạo file `.env.local` ở thư mục gốc và thêm API key của Visual Crossing:
   ```env
   VISUAL_CROSSING_API_KEY=your_api_key_here
   ```

3. Chạy môi trường phát triển:
   ```bash
   npm run dev
   ```

4. Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.
