import { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { LINKS, publicPath } from '../config';
import { releaseKind, releaseStatusText, type ReleaseState } from '../lib/releases';
import { GitHubMark } from './icons';

interface HeroProps {
  state: ReleaseState;
}

export function Hero({ state }: HeroProps) {
  const visualRef = useRef<HTMLDivElement>(null);

  // Parallax nhẹ cho ảnh sản phẩm: tối đa 12px, chỉ trên màn hình rộng và khi không bật giảm chuyển động.
  useEffect(() => {
    const el = visualRef.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const wide = window.matchMedia('(min-width: 900px)');
    let frame = 0;

    const update = () => {
      frame = 0;
      if (reduce.matches || !wide.matches) {
        el.style.setProperty('--py', '0px');
        return;
      }
      const offset = Math.min(12, Math.max(0, window.scrollY * 0.03));
      el.style.setProperty('--py', `${offset.toFixed(1)}px`);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    reduce.addEventListener('change', update);
    wide.addEventListener('change', update);
    return () => {
      window.removeEventListener('scroll', onScroll);
      reduce.removeEventListener('change', update);
      wide.removeEventListener('change', update);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="top" className="hero" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-in" style={{ '--d': '0ms' } as React.CSSProperties}>
            XOYO LAUNCHER • DÀNH CHO ANDROID
          </p>
          <h1 id="hero-title" className="hero-title hero-in" style={{ '--d': '80ms' } as React.CSSProperties}>
            Thế giới Minecraft của bạn. <span>Ngay trên Android.</span>
          </h1>
          <p className="hero-desc hero-in" style={{ '--d': '160ms' } as React.CSSProperties}>
            Khám phá XOYO Launcher — không gian để quản lý, tùy chỉnh và bắt đầu hành trình Minecraft: Java
            Edition theo cách của bạn.
          </p>

          <div className="hero-actions hero-in" style={{ '--d': '240ms' } as React.CSSProperties}>
            <a className="btn btn-primary btn-lg" href="#tai-xuong">
              Tải XOYO Launcher
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost btn-lg" href="#tinh-nang">
              Khám phá tính năng
            </a>
          </div>

          <p className="hero-source hero-in" style={{ '--d': '300ms' } as React.CSSProperties}>
            <a href={LINKS.repo} target="_blank" rel="noopener noreferrer">
              <GitHubMark size={16} />
              Xem mã nguồn trên GitHub
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="visually-hidden">(mở trong tab mới)</span>
            </a>
          </p>

          <p className={`release-chip tone-${chipTone(state)}`} aria-live="polite">
            <span className="dot" aria-hidden="true" />
            {releaseStatusText(state)}
          </p>
        </div>

        <div className="hero-visual hero-in" style={{ '--d': '320ms' } as React.CSSProperties}>
          <div className="device-wrap" ref={visualRef}>
            <figure className="device">
              <img
                src={publicPath('screens/versions.webp')}
                width={1404}
                height={648}
                alt="Trang Trò chơi của XOYO Launcher với các phiên bản Minecraft được gom theo dòng 26.4, 26.3, 1.21 và 1.20."
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          </div>
          <p className="visual-caption">Ảnh chụp giao diện thật, trên thiết bị Android</p>
        </div>
      </div>
    </section>
  );
}

function chipTone(state: ReleaseState): 'stable' | 'pre' | 'debug' | 'muted' {
  if (state.status === 'ready') return releaseKind(state.release).tone;
  return 'muted';
}
