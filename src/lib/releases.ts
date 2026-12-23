import { RELEASE_SOURCE, RELEASES_API_URL } from '../config';

export type ApkArch = 'arm64-v8a' | 'armeabi-v7a' | 'x86_64' | 'x86' | 'universal' | 'khác';

export interface ApkAsset {
  name: string;
  size: number;
  /** browser_download_url thật của asset trên GitHub. */
  url: string;
  arch: ApkArch;
  /** Chỉ có khi GitHub API trả về digest thật. Không tự tính, không bịa. */
  sha256: string | null;
}

export interface ReleaseInfo {
  tag: string;
  title: string;
  prerelease: boolean;
  isDebug: boolean;
  publishedAt: string | null;
  htmlUrl: string;
  apks: ApkAsset[];
}

export type ReleaseState =
  | { status: 'loading' }
  | { status: 'ready'; release: ReleaseInfo }
  | { status: 'empty' }
  | { status: 'error'; message: string };

interface RawAsset {
  name: string;
  size: number;
  browser_download_url: string;
  digest?: string | null;
}

interface RawRelease {
  tag_name: string;
  name: string | null;
  draft: boolean;
  prerelease: boolean;
  published_at: string | null;
  html_url: string;
  assets: RawAsset[] | null;
}

const DOWNLOAD_PREFIX = `https://github.com/${RELEASE_SOURCE.owner}/${RELEASE_SOURCE.repo}/releases/download/`;

/** Nhận diện kiến trúc từ tên file. Không đoán thiết bị của người dùng. */
export function detectArch(fileName: string): ApkArch {
  const n = fileName.toLowerCase();
  if (/arm64|aarch64|v8a/.test(n)) return 'arm64-v8a';
  if (/armeabi|armv7|v7a/.test(n)) return 'armeabi-v7a';
  if (/x86[_-]?64|x64/.test(n)) return 'x86_64';
  if (/x86|i686/.test(n)) return 'x86';
  if (/universal/.test(n)) return 'universal';
  return 'khác';
}

export const ARCH_LABEL: Record<ApkArch, string> = {
  'arm64-v8a': 'arm64-v8a (ARM 64-bit)',
  'armeabi-v7a': 'armeabi-v7a (ARM 32-bit)',
  x86_64: 'x86_64',
  x86: 'x86',
  universal: 'Đa kiến trúc',
  khác: 'Không rõ kiến trúc',
};

function timeOf(iso: string | null): number {
  const t = iso ? Date.parse(iso) : 0;
  return Number.isNaN(t) ? 0 : t;
}

function toApk(asset: RawAsset): ApkAsset {
  const digest = asset.digest ?? '';
  return {
    name: asset.name,
    size: asset.size,
    url: asset.browser_download_url,
    arch: detectArch(asset.name),
    sha256: digest.startsWith('sha256:') ? digest.slice('sha256:'.length) : null,
  };
}

/**
 * Chọn bản để hiển thị: ưu tiên bản ổn định mới nhất có ít nhất một APK,
 * nếu chưa có thì lấy pre-release mới nhất có APK. Bỏ qua draft.
 */
export function pickRelease(raw: RawRelease[]): ReleaseInfo | null {
  const candidates = raw
    .filter((r) => !r.draft)
    .map((r) => ({
      r,
      apks: (r.assets ?? []).filter(
        (a) => a.name.toLowerCase().endsWith('.apk') && a.browser_download_url.startsWith(DOWNLOAD_PREFIX),
      ),
    }))
    .filter((c) => c.apks.length > 0)
    .sort((a, b) => timeOf(b.r.published_at) - timeOf(a.r.published_at));

  const chosen = candidates.find((c) => !c.r.prerelease) ?? candidates[0];
  if (!chosen) return null;

  const { r, apks } = chosen;
  return {
    tag: r.tag_name,
    title: r.name?.trim() || r.tag_name,
    prerelease: r.prerelease,
    isDebug: /debug/i.test(r.tag_name) || apks.some((a) => /debug/i.test(a.name)),
    publishedAt: r.published_at,
    htmlUrl: r.html_url,
    apks: apks.map(toApk),
  };
}

export async function fetchLatestRelease(signal?: AbortSignal): Promise<ReleaseState> {
  let res: Response;
  try {
    res = await fetch(RELEASES_API_URL, {
      headers: { Accept: 'application/vnd.github+json' },
      signal,
    });
  } catch (err) {
    if (signal?.aborted) throw err;
    return { status: 'error', message: 'Không kết nối được GitHub. Kiểm tra mạng rồi thử lại.' };
  }

  if (!res.ok) {
    const limited =
      res.status === 429 || (res.status === 403 && res.headers.get('x-ratelimit-remaining') === '0');
    return {
      status: 'error',
      message: limited
        ? 'GitHub đang giới hạn số lần truy vấn. Thử lại sau ít phút.'
        : `GitHub trả về lỗi ${res.status}. Thử lại sau.`,
    };
  }

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    return { status: 'error', message: 'Dữ liệu phiên bản không đọc được. Thử lại sau.' };
  }

  if (!Array.isArray(data)) {
    return { status: 'error', message: 'Dữ liệu phiên bản không đúng định dạng.' };
  }

  const release = pickRelease(data as RawRelease[]);
  return release ? { status: 'ready', release } : { status: 'empty' };
}

export function releaseKind(r: ReleaseInfo): { label: string; tone: 'stable' | 'pre' | 'debug' } {
  if (r.isDebug) return { label: 'Debug', tone: 'debug' };
  if (r.prerelease) return { label: 'Bản thử nghiệm', tone: 'pre' };
  return { label: 'Ổn định', tone: 'stable' };
}

export function formatDate(iso: string | null): string {
  if (!iso) return 'Chưa rõ ngày';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'Chưa rõ ngày';
  return d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

export function formatSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return 'Chưa rõ dung lượng';
  return `${(bytes / 1024 / 1024).toLocaleString('vi-VN', { maximumFractionDigits: 1 })} MB`;
}

/** Nút chính: tải thẳng nếu chỉ có một APK; nhiều APK thì tới khu vực tải để người dùng chọn. */
export function primaryDownloadHref(state: ReleaseState): string {
  if (state.status === 'ready' && state.release.apks.length === 1) {
    return state.release.apks[0].url;
  }
  return '#tai-xuong';
}

export function releaseStatusText(state: ReleaseState): string {
  switch (state.status) {
    case 'loading':
      return 'Đang lấy phiên bản mới nhất từ GitHub…';
    case 'ready':
      return `Phiên bản mới nhất: ${state.release.tag} · ${releaseKind(state.release).label}`;
    case 'empty':
      return 'Chưa có file APK trong Releases.';
    case 'error':
      return 'Chưa lấy được phiên bản mới nhất. Bạn vẫn có thể mở trang Releases.';
  }
}
