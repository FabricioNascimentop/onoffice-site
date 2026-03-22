import s from './Footer.module.scss';

export default function Footer() {
  return (
    <footer className={s.footer}>
      <div className="container">
        <div className={s.inner}>
          <div className={s.logo}>
            <svg width="24" height="24" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="14" stroke="#6dff1a" strokeWidth="2.5"/>
              <path d="M16 8C16 8 10 11 10 16.5C10 20.6 12.7 24 16 24C19.3 24 22 20.6 22 16.5C22 11 16 8 16 8Z" fill="none" stroke="#6dff1a" strokeWidth="2" strokeLinejoin="round"/>
              <line x1="16" y1="4" x2="16" y2="8" stroke="#6dff1a" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            on <span>office</span>
          </div>
          <p className={s.address}>
            Av. Generalíssimo Deodoro, 1893 · Nazaré · Belém–PA<br />
            Seg.–Sex. 8h–22h · Sáb., Dom. e feriados também
          </p>
          <p className={s.copy}>© {new Date().getFullYear()} ON Office. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
