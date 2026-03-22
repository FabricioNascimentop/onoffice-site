import { useState } from 'react';
import Link from 'next/link';
import s from './RoomPage.module.scss';
import { RoomPageData } from '../../data/rooms';
import Header from '../Header/Header';

// ---- Ícones inline pequenos ----
const IconCheck = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);
const IconClock = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
  </svg>
);
const IconShield = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);
const IconMapPin = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5"/>
  </svg>
);
const IconPhone = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.88 12 19.79 19.79 0 0 1 1.87 3.31 2 2 0 0 1 3.88 1.13h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
  </svg>
);
const IconArrow = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);
const IconPlus = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
  </svg>
);
const IconUsers = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/>
    <path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
  </svg>
);

// ---- Helpers ----
function StarRating({ rating }: { rating: number }) {
  return (
    <div className={s.stars}>
      {[1, 2, 3, 4, 5].map(n => (
        <span key={n} className={n <= Math.round(rating) ? s.starFilled : s.starEmpty}>★</span>
      ))}
    </div>
  );
}

interface RatingBarsProps { rating: number }
function RatingBars({ rating }: RatingBarsProps) {
  // Distribui reviews de forma verossímil em torno do score
  const bars = [
    { stars: 5, pct: Math.round(rating >= 4.8 ? 88 : rating >= 4.5 ? 70 : 50) },
    { stars: 4, pct: Math.round(rating >= 4.8 ? 9  : rating >= 4.5 ? 22 : 30) },
    { stars: 3, pct: Math.round(rating >= 4.8 ? 2  : rating >= 4.5 ? 5  : 12) },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ];
  return (
    <div className={s.ratingBreakdown}>
      {bars.map(({ stars, pct }) => (
        <div key={stars} className={s.ratingBar}>
          <span className={s.ratingBarLabel}>{stars}</span>
          <div className={s.ratingBarTrack}>
            <div className={s.ratingBarFill} style={{ width: `${pct}%` }} />
          </div>
        </div>
      ))}
    </div>
  );
}

// ---- Componente principal ----
interface Props {
  room: RoomPageData;
}

export default function RoomPage({ room }: Props) {
  const [slideIndex, setSlideIndex]     = useState(0);
  const [selectedPrice, setSelectedPrice] = useState(
    room.prices.findIndex(p => p.featured) ?? 0
  );
  const [openFaq, setOpenFaq]           = useState<number | null>(null);

  function prevSlide() {
    setSlideIndex(i => (i === 0 ? room.images.length - 1 : i - 1));
  }
  function nextSlide() {
    setSlideIndex(i => (i === room.images.length - 1 ? 0 : i + 1));
  }

  const currentPrice = room.prices[selectedPrice];

  return (
    <>
      <Header />

      <div className={s.page}>
        {/* ---- BREADCRUMB ---- */}
        <nav className={s.breadcrumb}>
          <Link href="/">Início</Link>
          <span className={s.breadSep}>›</span>
          <Link href="/#espacos">Espaços</Link>
          <span className={s.breadSep}>›</span>
          <span>{room.title}</span>
        </nav>

        {/* ---- MAIN: SLIDER + INFO ---- */}
        <div className={s.main}>

          {/* SLIDER */}
          <div className={s.sliderCol}>
            <div className={s.sliderTrack}>
              {room.images.map((img, i) => (
                <div
                  key={i}
                  className={`${s.slide} ${i === slideIndex ? s.active : ''}`}
                >
                  {/* Gradiente como placeholder de imagem */}
                  <div className={s.slideBg} style={{ background: img.gradient }} />
                  <div className={s.slideOverlay} />
                </div>
              ))}

              {/* Badges sobre o slider */}
              {room.badge && (
                <div className={s.slideBadge}>⭐ {room.badge}</div>
              )}
              <div className={s.capacityBadge}>
                <IconUsers />
                Até <em>{room.capacity}</em>&nbsp;pessoas
              </div>

              {/* Setas */}
              {room.images.length > 1 && (
                <>
                  <button className={`${s.sliderArrow} ${s.prev}`} onClick={prevSlide} aria-label="Anterior">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="15 18 9 12 15 6"/></svg>
                  </button>
                  <button className={`${s.sliderArrow} ${s.next}`} onClick={nextSlide} aria-label="Próxima">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="9 18 15 12 9 6"/></svg>
                  </button>
                </>
              )}

              {/* Dots */}
              <div className={s.sliderDots}>
                {room.images.map((_, i) => (
                  <button
                    key={i}
                    className={`${s.dot} ${i === slideIndex ? s.activeDot : ''}`}
                    onClick={() => setSlideIndex(i)}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* Thumbnails */}
            <div className={s.thumbnails}>
              {room.images.map((img, i) => (
                <button
                  key={i}
                  className={`${s.thumb} ${i === slideIndex ? s.activeThumb : ''}`}
                  style={{ background: img.gradient }}
                  onClick={() => setSlideIndex(i)}
                >
                  {img.label}
                </button>
              ))}
            </div>
          </div>

          {/* INFO PANEL */}
          <div className={s.infoCol}>

            {/* Cabeçalho */}
            <div className={s.infoHeader}>
              <span className={s.roomType}>
                <span className={s.roomTypeLine} />
                Espaço para locação
              </span>
              <h1 className={s.roomTitle}>{room.title}</h1>
              <p className={s.headline}>{room.headline}</p>

              <div className={s.ratingRow}>
                <StarRating rating={room.rating} />
                <span className={s.ratingVal}>{room.rating.toFixed(1)}</span>
                <span className={s.ratingCount}>({room.reviewCount} avaliações)</span>
                <span className={s.ratingDivider} />
                <div className={s.urgency}>
                  <span className={s.urgencyDot} />
                  {room.weeklyBookings} reservas esta semana
                </div>
              </div>
            </div>

            {/* Descrição */}
            <p className={s.description}>{room.description}</p>

            {/* Seletor de preço */}
            <div className={s.pricingBlock}>
              <span className={s.pricingTitle}>Escolha seu pacote</span>
              <div className={s.priceOptions}>
                {room.prices.map((p, i) => (
                  <button
                    key={i}
                    className={`${s.priceOption} ${i === selectedPrice ? s.selectedPrice : ''}`}
                    onClick={() => setSelectedPrice(i)}
                  >
                    {p.featured && <span className={s.featuredPill}>★ Popular</span>}
                    <span className={s.priceOptionLabel}>{p.label}</span>
                    <span className={s.priceOptionValue}>{p.value}</span>
                    {p.sub && <span className={s.priceOptionSub}>{p.sub}</span>}
                  </button>
                ))}
              </div>
            </div>

            {/* CTAs */}
            <div className={s.ctaBlock}>
              <a href="https://wa.me/559199999999" className={s.ctaPrimary} target="_blank" rel="noopener noreferrer">
                Reservar agora — {currentPrice.value}
                <IconArrow />
              </a>
              <a href="https://wa.me/559199999999" className={s.ctaSecondary} target="_blank" rel="noopener noreferrer">
                <IconPhone />
                Falar com a equipe antes
              </a>
            </div>

            {/* Trust badges */}
            <div className={s.trustRow}>
              <span className={s.trustBadge}>
                <IconShield />
                Reserva segura
              </span>
              <span className={s.trustBadge}>
                <IconClock />
                Resposta em &lt;1h
              </span>
              <span className={s.trustBadge}>
                <IconCheck />
                Cancelamento flexível
              </span>
            </div>

            {/* Horários */}
            <div className={s.scheduleBlock}>
              <span className={s.scheduleTitle}>Horários de funcionamento</span>
              <div className={s.schedulePills}>
                <span className={`${s.schedulePill} ${s.morning}`}>☀ Manhã 8h–13h</span>
                <span className={`${s.schedulePill} ${s.afternoon}`}>🌤 Tarde 13h–18h</span>
                <span className={`${s.schedulePill} ${s.night}`}>🌙 Noite 18h–22h</span>
              </div>
            </div>

            {/* Comodidades */}
            <div className={s.amenitiesBlock}>
              <span className={s.amenitiesTitle}>O que está incluso</span>
              <div className={s.amenitiesGrid}>
                {room.amenities.map((a, i) => (
                  <span key={i} className={s.amenityItem}>{a}</span>
                ))}
              </div>
            </div>

            {/* Endereço */}
            <div className={s.addressBlock}>
              <span className={s.addressIcon}><IconMapPin /></span>
              <div className={s.addressText}>
                <span className={s.addressMain}>{room.address}</span>
                <span className={s.addressSub}>Fácil acesso por transporte público · Estacionamento próximo</span>
              </div>
            </div>

          </div>
        </div>

        {/* ---- AVALIAÇÕES ---- */}
        <section className={s.reviewsSection}>
          <div className={s.reviewsInner}>
            <div className={s.sectionHeader}>
              <span className={s.sectionEyebrow}>Avaliações</span>
              <h2 className={s.sectionTitle}>
                O que dizem nossos <em>clientes</em>
              </h2>
            </div>

            <div className={s.ratingAggregate}>
              <div className={s.ratingBig}>
                <span className={s.ratingBigNum}>{room.rating.toFixed(1)}</span>
                <StarRating rating={room.rating} />
                <span className={s.ratingBigLabel}>{room.reviewCount} avaliações</span>
              </div>
              <RatingBars rating={room.rating} />
            </div>

            <div className={s.reviewsGrid}>
              {room.testimonials.map((t, i) => (
                <div key={i} className={s.reviewCard}>
                  <div className={s.reviewHeader}>
                    <div className={s.reviewAvatar}>{t.initials}</div>
                    <div className={s.reviewMeta}>
                      <span className={s.reviewName}>{t.name}</span>
                      <span className={s.reviewRole}>{t.role}</span>
                    </div>
                    <span className={s.reviewStars}>{'★'.repeat(t.rating)}</span>
                  </div>
                  <p className={s.reviewText}>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---- FAQ ---- */}
        <section className={s.faqSection}>
          <div className={s.faqInner}>
            <div className={s.sectionHeader}>
              <span className={s.sectionEyebrow}>Dúvidas frequentes</span>
              <h2 className={s.sectionTitle}>
                Perguntas sobre a <em>{room.title}</em>
              </h2>
            </div>

            <div className={s.faqList}>
              {room.faqs.map((faq, i) => (
                <div key={i} className={`${s.faqItem} ${openFaq === i ? s.open : ''}`}>
                  <button
                    className={s.faqQuestion}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    {faq.question}
                    <span className={s.faqIcon}><IconPlus /></span>
                  </button>
                  {openFaq === i && (
                    <p className={s.faqAnswer}>{faq.answer}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* ---- STICKY CTA BAR (mobile only) ---- */}
      <div className={s.stickyCtaBar}>
        <div className={s.stickyCtaPrice}>
          <span className={s.stickyCtaPriceLabel}>{currentPrice.label}</span>
          <span className={s.stickyCtaPriceValue}>{currentPrice.value}</span>
        </div>
        <button className={s.stickyCtaBtn}>Reservar agora</button>
      </div>
    </>
  );
}
