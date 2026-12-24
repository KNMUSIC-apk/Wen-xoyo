import { publicPath } from '../config';
import { releaseKind, releaseStatusText, type ReleaseState } from '../lib/releases';

interface HeroProps {
  state: ReleaseState;
}

export function Hero({ state }: HeroProps) {
  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container">
        <div className="hero-copy">
          <h1 id="hero-title" className="hero-title">
            Minecraft: Java Edition trên Android
          </h1>
          <p className="hero-desc">
            XOYO Launcher là launcher không chính thức để chạy Minecraft: Java Edition trên điện thoại Android. Quản lý
            phiên bản, mod, skin và bố cục điều khiển trong một ứng dụng.
          </p>

          <div className="hero-actions">
            <a className="btn btn-primary btn-lg" href="#tai-xuong">
              Tải XOYO Launcher
            </a>
            <a className="btn btn-ghost btn-lg" href="#tinh-nang">
              Xem tính năng
            </a>
          </div>

          <p className={`status-line tone-${chipTone(state)}`} aria-live="polite">
            <span className="dot" aria-hidden="true" />
            {releaseStatusText(state)}
          </p>
        </div>

        <figure className="frame hero-shot">
          <img
            src={publicPath('screens/lobby.webp')}
            width={1404}
            height={648}
            alt="Màn hình chính của XOYO Launcher: cảnh hoàng hôn kiểu Minecraft, nhân vật Minecraft ở giữa, phiên bản 26.3 Fabric 0.20.1 và nút Launch."
            fetchPriority="high"
            decoding="async"
          />
          <figcaption>Màn hình chính của XOYO Launcher</figcaption>
        </figure>
      </div>
    </section>
  );
}

function chipTone(state: ReleaseState): 'stable' | 'pre' | 'debug' | 'muted' {
  if (state.status === 'ready') return releaseKind(state.release).tone;
  return 'muted';
}
