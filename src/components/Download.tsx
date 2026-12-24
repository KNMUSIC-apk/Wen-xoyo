import { useEffect, useState } from 'react';
import { AlertTriangle, Check, Copy, Download as DownloadIcon, RotateCw } from 'lucide-react';
import { DIRECT_APK, LINKS } from '../config';
import {
  ARCH_LABEL,
  formatDate,
  formatSize,
  releaseKind,
  type ApkAsset,
  type ReleaseInfo,
  type ReleaseState,
} from '../lib/releases';
import { SectionHead } from './SectionHead';

interface DownloadProps {
  state: ReleaseState;
  retry: () => void;
}

export function Download({ state, retry }: DownloadProps) {
  return (
    <section id="tai-xuong" className="section" aria-labelledby="tai-xuong-title">
      <div className="container">
        <SectionHead
          id="tai-xuong-title"
          title="Tải APK từ GitHub Releases"
          lead="Thông tin phiên bản được lấy trực tiếp từ GitHub khi trang mở. Nút tải mở file trên GitHub; website không lưu hay phát lại APK."
        />

        <div className="download-card card">
          {state.status === 'loading' && <Skeleton />}
          {state.status === 'error' && <ErrorBlock message={state.message} onRetry={retry} />}
          {state.status === 'empty' && (
            <p className="download-empty">Chưa có file APK nào trong Releases. Bạn có thể kiểm tra trang Releases để xem lại sau.</p>
          )}
          {state.status === 'ready' && <ReleaseBody release={state.release} />}

          <DirectApk />

          <div className="download-footer">
            <a className="btn btn-ghost btn-sm" href={LINKS.releases} target="_blank" rel="noopener noreferrer">
              Xem tất cả phiên bản
              <span className="visually-hidden"> (mở trong tab mới)</span>
            </a>
            <a className="btn btn-ghost btn-sm" href={LINKS.repo} target="_blank" rel="noopener noreferrer">
              Mã nguồn trên GitHub
              <span className="visually-hidden"> (mở trong tab mới)</span>
            </a>
            <a className="btn btn-ghost btn-sm" href={LINKS.issues} target="_blank" rel="noopener noreferrer">
              Báo lỗi (Issues)
              <span className="visually-hidden"> (mở trong tab mới)</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function DirectApk() {
  return (
    <div className="direct-apk">
      <p className="release-label">Liên kết trực tiếp</p>
      <p className="apk-name">{DIRECT_APK.name}</p>
      <p className="apk-meta">Bản debug {DIRECT_APK.release} · arm64-v8a. Có thể chứa lỗi, chỉ nên dùng để thử nghiệm.</p>
      <a className="btn btn-primary btn-sm" href={DIRECT_APK.url} rel="noopener noreferrer">
        <DownloadIcon size={18} aria-hidden="true" />
        Tải APK
      </a>
    </div>
  );
}

function ReleaseBody({ release }: { release: ReleaseInfo }) {
  const kind = releaseKind(release);
  const single = release.apks.length === 1;

  return (
    <>
      <div className="release-head">
        <div>
          <p className="release-label">Phiên bản</p>
          <h3 className="release-tag">{release.tag}</h3>
          {release.title !== release.tag && <p className="release-title">{release.title}</p>}
        </div>
        <span className={`badge badge-${kind.tone}`}>{kind.label}</span>
      </div>

      {kind.tone !== 'stable' && (
        <div className="notice" role="note">
          <AlertTriangle size={18} aria-hidden="true" />
          <p>
            {kind.tone === 'debug'
              ? 'Bản debug: có thể chứa lỗi, chỉ nên dùng để thử nghiệm.'
              : 'Bản thử nghiệm: có thể chứa lỗi, chỉ nên dùng để thử nghiệm.'}
          </p>
        </div>
      )}

      <dl className="facts">
        <div>
          <dt>Ngày phát hành</dt>
          <dd>{formatDate(release.publishedAt)}</dd>
        </div>
        <div>
          <dt>Yêu cầu Android</dt>
          <dd>8.0 trở lên (API 26)</dd>
        </div>
        <div>
          <dt>Số file APK</dt>
          <dd>{release.apks.length}</dd>
        </div>
        {single && (
          <>
            <div>
              <dt>Kiến trúc</dt>
              <dd>{ARCH_LABEL[release.apks[0].arch]}</dd>
            </div>
            <div>
              <dt>Dung lượng</dt>
              <dd>{formatSize(release.apks[0].size)}</dd>
            </div>
          </>
        )}
      </dl>

      {!single && (
        <p className="arch-hint">
          Có nhiều file APK theo kiến trúc. Hãy chọn file đúng với điện thoại của bạn; website không tự đoán thiết bị.
        </p>
      )}

      <ul className="apk-list">
        {release.apks.map((apk) => (
          <li key={apk.name}>
            <ApkRow apk={apk} prominent={single} />
          </li>
        ))}
      </ul>
    </>
  );
}

function ApkRow({ apk, prominent }: { apk: ApkAsset; prominent: boolean }) {
  return (
    <div className="apk-row">
      <div className="apk-info">
        <p className="apk-name">{apk.name}</p>
        {!prominent && (
          <p className="apk-meta">
            {ARCH_LABEL[apk.arch]} · {formatSize(apk.size)}
          </p>
        )}
        {apk.sha256 && <ShaCopy value={apk.sha256} />}
      </div>
      <a
        className={`btn btn-primary ${prominent ? 'btn-lg' : 'btn-sm'}`}
        href={apk.url}
        rel="noopener noreferrer"
      >
        <DownloadIcon size={18} aria-hidden="true" />
        Tải APK
      </a>
    </div>
  );
}

function ShaCopy({ value }: { value: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  useEffect(() => {
    if (status === 'idle') return;
    const timer = window.setTimeout(() => setStatus('idle'), 2000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  };

  return (
    <div className="sha">
      <p>
        <span className="sha-label">SHA-256</span>
        <code>{value}</code>
      </p>
      <button type="button" className="btn btn-ghost btn-xs" onClick={copy}>
        {status === 'copied' ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
        {status === 'copied' ? 'Đã sao chép' : status === 'failed' ? 'Không sao chép được' : 'Sao chép'}
      </button>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="skeleton" role="status" aria-live="polite">
      <span className="visually-hidden">Đang tải thông tin phiên bản</span>
      <div className="skeleton-bar w-40" />
      <div className="skeleton-bar w-70 tall" />
      <div className="skeleton-grid">
        <div className="skeleton-bar" />
        <div className="skeleton-bar" />
        <div className="skeleton-bar" />
      </div>
      <div className="skeleton-bar w-50 tall" />
    </div>
  );
}

function ErrorBlock({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <div className="error-block" role="alert">
      <p>{message}</p>
      <p className="muted">Bạn vẫn có thể mở trang Releases bên dưới để tải thủ công.</p>
      <button type="button" className="btn btn-ghost btn-sm" onClick={onRetry}>
        <RotateCw size={16} aria-hidden="true" />
        Thử lại
      </button>
    </div>
  );
}
