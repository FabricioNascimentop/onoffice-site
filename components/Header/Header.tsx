import { useState } from 'react';
import s from './Header.module.scss';

const NAV_LINKS = [
  { label: 'Espaços',  href: '#espacos'   },
  { label: 'Planos',   href: '#planos'     },
  { label: 'Quem Somos', href: '#quem-somos' },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className={s.header}>
      <div className={s.inner}>
        {/* Logo */}
        <a href="/" className={s.logo}>
          <svg className={s.logoIcon} viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="2.5" />
            <path
              d="M16 8 C16 8 10 11 10 16.5 C10 20.6 12.7 24 16 24 C19.3 24 22 20.6 22 16.5 C22 11 16 8 16 8Z"
              fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"
            />
            <line x1="16" y1="4" x2="16" y2="8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <span className={s.logoText}>on <span>office</span></span>
        </a>

        {/* Desktop nav */}
        <nav className={s.nav}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className={s.navBtn}>{label}</a>
          ))}
        </nav>

        {/* CTA + hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <a href="#reservar" className={s.ctaBtn}>Reservar agora</a>
          <button className={s.menuBtn} onClick={() => setOpen(v => !v)} aria-label="Menu">
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {open && (
        <div className={s.mobileNav}>
          {NAV_LINKS.map(({ label, href }) => (
            <a key={href} href={href} className={s.mobileNavBtn} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#reservar" className={s.mobileCta} onClick={() => setOpen(false)}>
            Reservar agora
          </a>
        </div>
      )}
    </header>
  );
}
