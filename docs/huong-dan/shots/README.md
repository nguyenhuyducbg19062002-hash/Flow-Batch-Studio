# Script chụp ảnh cho hướng dẫn

Chạy một bản app riêng, không đụng dữ liệu thật:

```bash
AVS_FLOW_WS_PORT=28321 AVS_FLOW_HTTP_PORT=28322 AVS_FLOW_CDP_PORT=28323 AFM_FAKE_SECONDS=2,4 \
  java -Dafm.data.dir=<thư mục tạm>/data -Dafm.noBrowser=true -Dafm.port=8092 -jar backend/target/app.jar
```

- Đổi cổng extension để extension Chrome thật trên máy không nối vào bản thử.
- Phim mẫu: bản rút gọn của `KB Hà. Tập 6` (40 ảnh, 16 panel, 16 video) đặt ở `D:\Phim\KB Hà. Tập 6`, nền tảng "Chạy thử" (FAKE).
- Thứ tự: `stageA.js` (tài khoản, tạo phim) → `stageB.js` → chạy ảnh qua API `/batch/image/start` → `swap.py IMAGE`
  (thay ảnh đơn sắc của FAKE bằng ảnh mẫu thật) → `stageC.js`, `stageC2.js` → finalize, `imp.py` (thêm PROP-4 có sẵn),
  chạy video → `swap.py VIDEO` → `stageD.js 1` → finalize video → `stageD.js 2`; `panel.js` vẽ bảng extension với dữ liệu mẫu.
- `common.js` che đường dẫn tạm (hiện `C:\Users\ten-may\...`), thêm một tài khoản Flow (Extension) mẫu và hiện nền tảng là
  "Flow (Extension)" thay cho FAKE.
- Đường dẫn `playwright-core` và thư mục ảnh mẫu đang trỏ tới máy build hiện tại: sửa trước khi chạy ở máy khác.
