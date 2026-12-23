import { LINKS } from '../config';
import { LogoMark } from './icons';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <a href="#top" className="brand" aria-label="XOYO Launcher, về đầu trang">
            <LogoMark size={28} />
            <span>XOYO Launcher</span>
          </a>
          <p className="muted">Phiên bản chỉnh sửa không chính thức của ZalithLauncher2.</p>
        </div>

        <nav className="footer-links" aria-label="Liên kết dự án">
          <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
            Mã nguồn
            <span className="visually-hidden"> (mở trong tab mới)</span>
          </a>
          <a href={LINKS.releases} target="_blank" rel="noopener noreferrer">
            Releases
            <span className="visually-hidden"> (mở trong tab mới)</span>
          </a>
          <a href={LINKS.issues} target="_blank" rel="noopener noreferrer">
            Issues
            <span className="visually-hidden"> (mở trong tab mới)</span>
          </a>
          <a href={LINKS.license} target="_blank" rel="noopener noreferrer">
            Giấy phép GPL-3.0
            <span className="visually-hidden"> (mở trong tab mới)</span>
          </a>
          <a href={LINKS.notice} target="_blank" rel="noopener noreferrer">
            NOTICE
            <span className="visually-hidden"> (mở trong tab mới)</span>
          </a>
        </nav>

        <div className="footer-disclaimer">
          <p>
            Website này chỉ liên kết tới nguồn phát hành chính thức của dự án. Website không lưu trữ hay phát lại file APK.
          </p>
          <p>
            Minecraft là thương hiệu của chủ sở hữu tương ứng. XOYO Launcher không phải sản phẩm chính thức và không được
            Mojang/Microsoft xác nhận hoặc tài trợ.
          </p>
          <p className="muted">© 2026 XOYO Launcher.</p>
        </div>
      </div>
    </footer>
  );
}
