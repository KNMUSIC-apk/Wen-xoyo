import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { LINKS } from '../config';
import { GitHubMark, LogoMark } from './icons';

const NAV = [
  { href: '#tinh-nang', label: 'Tính năng' },
  { href: '#trai-nghiem', label: 'Trải nghiệm' },
  { href: '#tai-xuong', label: 'Tải xuống' },
  { href: '#huong-dan', label: 'Hướng dẫn' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY > 8);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="XOYO Launcher, về đầu trang" onClick={closeMenu}>
          <LogoMark size={32} />
          <span className="brand-text">XOYO Launcher</span>
        </a>

        <nav id="site-nav" className={`site-nav ${open ? 'is-open' : ''}`} aria-label="Điều hướng chính">
          <ul>
            {NAV.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={closeMenu}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <a
            className="btn btn-ghost btn-sm header-github"
            href={LINKS.repo}
            target="_blank"
            rel="noopener noreferrer"
          >
            <GitHubMark size={16} />
            <span>GitHub</span>
            <span className="visually-hidden"> (mở trong tab mới)</span>
          </a>
          <a className="btn btn-primary btn-sm" href="#tai-xuong" onClick={closeMenu}>
            Tải launcher
          </a>
          <button
            ref={toggleRef}
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
