import { useState, useRef, useEffect } from 'react';
import s from './SearchBar.module.scss';

const LOCATIONS = [
  'Sala de Atendimento',
  'Sala de Reunião',
  'Sala de Aula',
  'Segundo Andar',
  'Estação de Trabalho',
];

export default function SearchBar() {
  const [location, setLocation]   = useState('');
  const [date, setDate]           = useState('');
  const [minPrice, setMinPrice]   = useState(40);
  const [maxPrice, setMaxPrice]   = useState(130);
  const [priceOpen, setPriceOpen] = useState(false);
  const priceRef = useRef<HTMLDivElement>(null);

  // Fecha dropdown ao clicar fora
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (priceRef.current && !priceRef.current.contains(e.target as Node)) {
        setPriceOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  function handleSearch() {
    alert(
      `Buscando:\nLocal: ${location || 'todos'}\nData: ${date || 'qualquer'}\nFaixa: R$${minPrice}–R$${maxPrice}/h`
    );
  }

  const fillPct = ((maxPrice - 40) / (130 - 40)) * 100;

  return (
    <div className={s.wrapper}>
      <div className={s.fields}>

        {/* Campo: local */}
        <div className={s.field}>
          <span className={s.fieldIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
              <circle cx="12" cy="9" r="2.5"/>
            </svg>
          </span>
          <div className={s.fieldBody}>
            <label className={s.fieldLabel} htmlFor="search-location">Local</label>
            <input
              id="search-location"
              className={s.fieldInput}
              placeholder="Qual espaço você precisa?"
              list="location-list"
              value={location}
              onChange={e => setLocation(e.target.value)}
            />
            <datalist id="location-list">
              {LOCATIONS.map(loc => <option key={loc} value={loc} />)}
            </datalist>
          </div>
        </div>

        {/* Campo: data */}
        <div className={s.field}>
          <span className={s.fieldIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8"  y1="2" x2="8"  y2="6"/>
              <line x1="3"  y1="10" x2="21" y2="10"/>
            </svg>
          </span>
          <div className={s.fieldBody}>
            <label className={s.fieldLabel} htmlFor="search-date">Data</label>
            <input
              id="search-date"
              type="date"
              className={s.fieldInput}
              value={date}
              onChange={e => setDate(e.target.value)}
            />
          </div>
        </div>

        {/* Campo: faixa de preço */}
        <div className={s.field} ref={priceRef} onClick={() => setPriceOpen(v => !v)}>
          <span className={s.fieldIcon}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23"/>
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
            </svg>
          </span>
          <div className={s.fieldBody}>
            <span className={s.fieldLabel}>Faixa de preço</span>
            <span className={s.fieldInput} style={{ cursor: 'pointer', display: 'block' }}>
              R${minPrice} – R${maxPrice}/h
            </span>
          </div>

          {/* Dropdown de preço */}
          {priceOpen && (
            <div className={s.priceDropdown} onClick={e => e.stopPropagation()}>
              <div className={s.priceRow}>
                <input
                  type="number"
                  className={s.priceInput}
                  value={minPrice}
                  min={40} max={maxPrice - 5}
                  onChange={e => setMinPrice(Number(e.target.value))}
                  onClick={e => e.stopPropagation()}
                />
                <span className={s.priceSep}>até</span>
                <input
                  type="number"
                  className={s.priceInput}
                  value={maxPrice}
                  min={minPrice + 5} max={130}
                  onChange={e => setMaxPrice(Number(e.target.value))}
                  onClick={e => e.stopPropagation()}
                />
              </div>
              <div className={s.rangeTrack}>
                <div className={s.rangeFill} style={{ width: `${fillPct}%` }} />
              </div>
              <input
                type="range"
                className={s.rangeInput}
                min={40} max={130} step={5}
                value={maxPrice}
                onChange={e => setMaxPrice(Number(e.target.value))}
                onClick={e => e.stopPropagation()}
              />
              <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'center' }}>
                Valores por hora · em R$
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Botão buscar */}
      <div className={s.searchRow}>
        <button className={s.searchBtn} onClick={handleSearch}>
          <svg className={s.searchBtnIcon} width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"/>
            <line x1="21" y1="21" x2="16.65" y2="16.65"/>
          </svg>
          Buscar espaço
        </button>
      </div>
    </div>
  );
}
