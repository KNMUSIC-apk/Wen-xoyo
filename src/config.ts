/**
 * Cấu hình tập trung cho website.
 * Đổi owner/repo tại đây nếu nguồn phát hành APK thay đổi.
 */
export const RELEASE_SOURCE = {
  owner: 'KNMUSIC-apk',
  repo: 'Xoyo-launcher-android',
} as const;

export const SITE = {
  /** Địa chỉ public khi deploy lên GitHub Pages. Đổi khi dùng domain riêng. */
  url: 'https://knmusic-apk.github.io/Wen-xoyo/',
  /** Phải khớp với `base` trong vite.config.ts. */
  basePath: '/Wen-xoyo/',
} as const;

const repoBase = `https://github.com/${RELEASE_SOURCE.owner}/${RELEASE_SOURCE.repo}`;

export const LINKS = {
  repo: repoBase,
  releases: `${repoBase}/releases`,
  issues: `${repoBase}/issues`,
  license: `${repoBase}/blob/HEAD/LICENSE`,
  notice: `${repoBase}/blob/HEAD/NOTICE.md`,
} as const;

/**
 * APK trực tiếp dùng khi không đọc được danh sách Releases từ GitHub API.
 * Đây là bản debug: liên kết tới file trên GitHub, website không lưu hay phát lại APK.
 */
export const DIRECT_APK = {
  url: 'https://github.com/KNMUSIC-apk/Xoyo-launcher-android/releases/download/debug-333-0a28e22/XoyoLauncher-Debug-0.1.0-arm64-v8a.apk',
  name: 'XoyoLauncher-Debug-0.1.0-arm64-v8a.apk',
  release: 'debug-333-0a28e22',
} as const;

export const RELEASES_API_URL = `https://api.github.com/repos/${RELEASE_SOURCE.owner}/${RELEASE_SOURCE.repo}/releases?per_page=30`;

/** Đường dẫn file trong thư mục public, đã cộng base path. */
export function publicPath(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
