/**
 * Nội dung trang. Mọi tính năng ở đây đã đối chiếu với README và mã nguồn của
 * KNMUSIC-apk/Xoyo-launcher-android (xem README của repo này, mục "Nguồn xác minh").
 * Thêm hoặc bớt tính năng chỉ khi đã kiểm chứng lại trong mã nguồn hoặc bản phát hành.
 */

export type FeatureId = 'java' | 'versions' | 'renderer' | 'controls' | 'mods' | 'skin' | 'tools';

export interface Feature {
  id: FeatureId;
  title: string;
  body: string;
  /** lg: ô lớn 2×2, wide: rộng 2 cột, sm: 1 cột */
  size: 'lg' | 'wide' | 'sm';
}

export const FEATURES: Feature[] = [
  {
    id: 'java',
    title: 'Chạy Minecraft: Java Edition trên Android',
    body: 'Launcher dành riêng cho Minecraft: Java Edition, chạy trên điện thoại Android 8.0 trở lên. Phiên bản, tài khoản và cài đặt nằm trong cùng một ứng dụng.',
    size: 'lg',
  },
  {
    id: 'versions',
    title: 'Quản lý phiên bản và thư viện',
    body: 'Phiên bản game được gom theo dòng như 1.21 hoặc 1.20. Lọc theo loại, bấm vào thẻ để xem các bản bên trong.',
    size: 'sm',
  },
  {
    id: 'renderer',
    title: 'Chọn renderer',
    body: 'Renderer chung mặc định là MobileGlues cho bản game từ 1.17. Cài đặt còn có lớp tương thích SFPEW và driver Vulkan.',
    size: 'sm',
  },
  {
    id: 'controls',
    title: 'Bố cục điều khiển cảm ứng',
    body: 'Tạo bố cục nút ảo mới, có thể bắt đầu từ một mẫu cảm ứng. Có thể nhập bố cục có sẵn và chia sẻ bố cục của bạn.',
    size: 'wide',
  },
  {
    id: 'mods',
    title: 'Mod, modpack và shader từ Modrinth',
    body: 'Tìm mod, modpack, gói tài nguyên, shader hoặc thế giới ngay trong launcher. Lọc theo phiên bản game và trình khởi chạy mod.',
    size: 'wide',
  },
  {
    id: 'skin',
    title: 'Skin và cape',
    body: 'Tìm skin theo tên người chơi hoặc dán link ảnh PNG. Cape từ file chỉ áp dụng cho tài khoản offline.',
    size: 'sm',
  },
  {
    id: 'tools',
    title: 'Ghi hình, sao lưu và theo dõi giật hình',
    body: 'Ghi hình màn hình trong game (chỉ có hình), nén thế giới thành file zip, và đếm các đợt giật hình khi bật hiển thị FPS.',
    size: 'sm',
  },
];

export interface ShowcaseItem {
  id: string;
  label: string;
  src: string;
  alt: string;
  caption: string;
}

export const SHOWCASE: ShowcaseItem[] = [
  {
    id: 'versions',
    label: 'Phiên bản',
    src: 'screens/versions.webp',
    alt: 'Trang Trò chơi của XOYO Launcher, các phiên bản Minecraft được gom theo dòng 26.4, 26.3, 26.2, 1.21, 1.20 và các dòng khác.',
    caption: 'Trang Trò chơi: phiên bản được gom theo dòng, bấm vào thẻ để xem chi tiết.',
  },
  {
    id: 'mods',
    label: 'Mod',
    src: 'screens/mods.webp',
    alt: 'Trang Tải xuống Mod của XOYO Launcher, nguồn Modrinth, lọc theo phiên bản 26.3 Fabric, hiển thị Fabric API, Sodium và Iris Shaders.',
    caption: 'Trang Mod: tìm từ Modrinth, lọc theo phiên bản game và trình khởi chạy.',
  },
  {
    id: 'renderer',
    label: 'Renderer',
    src: 'screens/renderer.webp',
    alt: 'Trang Cài đặt Renderer của XOYO Launcher, renderer chung là MobileGlues (OpenGL 4.0, 1.17 trở lên).',
    caption: 'Trang Renderer: chọn renderer chung và các lớp tương thích.',
  },
  {
    id: 'controls',
    label: 'Điều khiển',
    src: 'screens/controls.webp',
    alt: 'Trang Quản lý điều khiển của XOYO Launcher, xem trước một bố cục nút ảo trên màn hình ngang.',
    caption: 'Trang Quản lý điều khiển: xem trước bố cục nút ảo, sửa hoặc chia sẻ.',
  },
];

export const QUICK_FACTS = [
  { label: 'Nền tảng', value: 'Android', detail: 'Launcher cho Minecraft: Java Edition' },
  { label: 'Android tối thiểu', value: '8.0 trở lên', detail: 'minSdk 26 trong mã nguồn' },
  {
    label: 'Kiến trúc APK',
    value: 'arm64-v8a',
    detail: 'Theo bản build CI hiện tại; từng bản phát hành có thể khác',
  },
  { label: 'Nguồn phát hành', value: 'GitHub Releases', detail: 'Trang chính thức của dự án' },
] as const;

export const INSTALL_STEPS = [
  {
    title: 'Tải APK từ GitHub Releases chính thức',
    body: 'Dùng nút tải ở khu vực Tải xuống trên trang này, hoặc mở trang Releases của dự án.',
  },
  {
    title: 'Cho phép cài ứng dụng không rõ nguồn gốc nếu Android hỏi',
    body: 'Chỉ bật cho trình duyệt hoặc ứng dụng quản lý file bạn đang dùng. Bạn có thể tắt lại sau khi cài xong.',
  },
  {
    title: 'Mở APK, cài đặt và khởi chạy XOYO Launcher',
    body: 'Nếu bạn tải về file .zip, hãy giải nén trước. Đừng mở APK ngay trong trình xem file zip, vì Android sẽ báo “phân tích cú pháp gói”.',
  },
] as const;

export const FAQ_ITEMS = [
  {
    q: 'XOYO Launcher dùng để làm gì?',
    a: 'XOYO Launcher giúp bạn chạy Minecraft: Java Edition trên Android. Trong launcher có quản lý phiên bản game, tài khoản, mod, shader, bố cục điều khiển cảm ứng, cùng một số công cụ như ghi hình và sao lưu thế giới.',
  },
  {
    q: 'Tôi nên tải ứng dụng ở đâu?',
    a: 'Tải từ trang GitHub Releases của dự án. Website này chỉ liên kết tới nguồn đó; website không lưu hay phát lại file APK.',
  },
  {
    q: 'Bản thử nghiệm hoặc bản debug khác gì bản ổn định?',
    a: 'Bản thử nghiệm và bản debug có thể còn lỗi và chưa được kiểm thử rộng, nên chỉ nên dùng để thử. Bản debug có ID ứng dụng riêng (thêm .debug), nên có thể cài cạnh bản khác.',
  },
  {
    q: 'Thiết bị của tôi có được hỗ trợ không?',
    a: 'Cần Android 8.0 trở lên. Bản build hiện tại đóng gói cho arm64-v8a, tức điện thoại ARM 64-bit, là loại phổ biến hiện nay. Dự án chưa công bố kết quả kiểm thử trên nhiều thiết bị thật, nên hiệu năng còn tùy máy.',
  },
  {
    q: 'Vì sao Android cảnh báo khi cài APK?',
    a: 'Android cảnh báo với mọi ứng dụng không được cài từ cửa hàng ứng dụng. Cảnh báo này không có nghĩa file chắc chắn nguy hiểm, và cũng không có nghĩa file an toàn tuyệt đối. Hãy chỉ tải từ trang Releases chính thức.',
  },
  {
    q: 'XOYO Launcher có phải sản phẩm chính thức của Mojang/Microsoft không?',
    a: 'Không. XOYO Launcher là bản chỉnh sửa không chính thức của ZalithLauncher2 và không được Mojang hay Microsoft xác nhận hoặc tài trợ. Minecraft là thương hiệu của chủ sở hữu tương ứng.',
  },
  {
    q: 'Tôi có thể báo lỗi hoặc đóng góp ở đâu?',
    a: 'Mở mục Issues trên GitHub để báo lỗi. Mã nguồn dùng giấy phép GPL-3.0; xem LICENSE và NOTICE trong repo.',
  },
] as const;
