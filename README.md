# Wen-xoyo

Trang giới thiệu và tải **XOYO Launcher** — launcher Android cho Minecraft: Java Edition.

Website là một trang tĩnh (React + TypeScript + Vite). Thông tin phiên bản và file APK được lấy trực tiếp từ GitHub Releases của dự án ở phía trình duyệt; website không lưu hay phát lại APK.

> XOYO Launcher là bản chỉnh sửa không chính thức của ZalithLauncher2. Minecraft là thương hiệu của chủ sở hữu tương ứng.

## Chạy local

Yêu cầu: Node.js 22 trở lên.

```bash
npm ci
npm run dev       # http://localhost:5173/Wen-xoyo/
```

Các lệnh khác:

| Lệnh | Tác dụng |
|---|---|
| `npm run build` | Kiểm tra kiểu TypeScript rồi build ra `dist/` |
| `npm run preview` | Xem thử bản build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Chỉ kiểm tra kiểu |

## Cấu trúc

```
src/
  config.ts              Owner/repo nguồn APK, link GitHub, base path
  data/content.ts        Nội dung: tính năng, ảnh chụp, thông tin nhanh, các bước cài, FAQ
  lib/releases.ts        Lấy và chọn bản phát hành từ GitHub API (bỏ draft, ưu tiên ổn định)
  lib/useLatestRelease.ts  Hook gọi API khi trang mở, có nút thử lại
  components/            Từng section của trang
  styles.css             Design tokens (CSS variables) và toàn bộ style
public/
  screens/               Ảnh chụp giao diện thật (WebP)
  og-image.png           Ảnh Open Graph 1200×630
  favicon.svg, robots.txt, sitemap.xml
.github/workflows/deploy.yml   Build và deploy GitHub Pages
```

## Cập nhật nội dung

- **Tính năng, FAQ, các bước cài:** sửa `src/data/content.ts`. Chỉ thêm tính năng đã kiểm chứng trong mã nguồn hoặc bản phát hành (xem bảng bên dưới).
- **Ảnh chụp:** thay file trong `public/screens/` (giữ tỉ lệ khoảng 2.17:1, định dạng WebP), rồi cập nhật `alt` và `caption` trong `content.ts`.
- **Đổi nguồn APK:** sửa `RELEASE_SOURCE` trong `src/config.ts`. Mọi link và API đều lấy từ đây.
- **Ảnh OG:** thay `public/og-image.png` (1200×630).

Dữ liệu phiên bản không được ghi cứng: website luôn gọi API công khai của GitHub khi mở trang. Nếu API lỗi hoặc bị giới hạn tốc độ, website hiện thông báo, nút thử lại và link mở GitHub Releases; không hiển thị dữ liệu giả.

## Quy tắc chọn bản phát hành

1. Bỏ qua draft.
2. Chỉ xét release có ít nhất một file `.apk` tải từ `github.com/<owner>/<repo>/releases/download/`.
3. Ưu tiên bản ổn định mới nhất; nếu không có, lấy pre-release mới nhất và gắn nhãn "Bản thử nghiệm".
4. Tên tag hoặc file có chữ `debug` được gắn nhãn "Debug" và hiện cảnh báo.
5. Nhiều APK: hiện danh sách theo kiến trúc, người dùng tự chọn. Website không đoán thiết bị.
6. SHA-256 chỉ hiện khi GitHub trả về `digest` thật cho file.

## Triển khai lên GitHub Pages

1. Đẩy code lên nhánh `main` (workflow chạy trên `main`; nếu nhánh mặc định khác, sửa `on.push.branches` trong `.github/workflows/deploy.yml`).
2. Vào **Settings → Pages**, chọn **Source: GitHub Actions**.
3. Mỗi lần push lên `main`, workflow chạy lint, build rồi deploy. Trang sẽ ở `https://knmusic-apk.github.io/Wen-xoyo/`.

### Dùng domain riêng

1. Trong `vite.config.ts`, đổi `base` thành `'/'`.
2. Thêm file `public/CNAME` chứa tên domain.
3. Cập nhật các URL tuyệt đối trong `index.html` (canonical, og:url, og:image, twitter:image), `public/sitemap.xml`, `public/robots.txt` và `SITE` trong `src/config.ts`.

## Nguồn xác minh tính năng

Mọi tính năng trên trang được đối chiếu với repo `KNMUSIC-apk/Xoyo-launcher-android` (nhánh `zalith-base`):

| Nội dung trên trang | Nguồn |
|---|---|
| Launcher cho Minecraft: Java Edition, bản chỉnh sửa không chính thức | `README.md`, `NOTICE.md` |
| Android 8.0 trở lên (API 26) | `ZalithLauncher/build.gradle.kts` (`minSdk = 26`) |
| APK arm64-v8a trong bản build CI | `README.md` (mục Cài đặt từ GitHub Actions), `.github/workflows/xoyo-ci.yml` |
| Phiên bản game gom theo dòng, lọc theo loại | Ảnh chụp `screens/versions.webp`, README |
| Renderer chung MobileGlues (1.17+), lớp SFPEW, driver Vulkan | Ảnh chụp `screens/renderer.webp` |
| Bố cục điều khiển, chọn mẫu khi tạo, nhập, chia sẻ | `ControlManageScreen.kt`, ảnh chụp `screens/controls.webp` |
| Mod từ Modrinth, lọc theo phiên bản và trình khởi chạy | Ảnh chụp `screens/mods.webp`, `ModProjectInfo.java` |
| Skin theo tên người chơi, dán link PNG | `WebSkinDialog.kt`, README |
| Cape từ file chỉ cho tài khoản offline | README |
| Ghi hình trong game (chỉ hình), `Movies/XOYO` trên Android 10+ | `GameMenuSubscreen.kt`, README |
| Sao lưu thế giới thành zip trong `world_backups` | `WorldBackup.kt`, README |
| Theo dõi giật hình khi bật hiển thị FPS | README |
| Giao diện XOYO và Monochrome | `XoyoPalettes.kt`, README |

Không đưa lên trang vì chưa đủ căn cứ: tính năng chỉ có trong pull request (ví dụ cánh 3D cho nhân vật ở PR #7), thư mục `ai/` không được README nhắc tới, và mọi con số hiệu năng.

## Chưa xác minh

- Chưa kiểm thử trên thiết bị Android thật. README của dự án cũng ghi như vậy.
- CurseForge chỉ hoạt động khi bản build có khóa API; trang chỉ nhắc Modrinth.
- Nguồn phát hành của dự án có thể thay đổi; website luôn hiển thị dữ liệu API tại thời điểm mở trang.

## Giấy phép

Mã của website: chưa chọn giấy phép. Mã của XOYO Launcher dùng GPL-3.0 kèm điều khoản bổ sung của ZalithLauncher2 (xem `LICENSE` và `NOTICE.md` của repo ứng dụng).
