import s from './RoomCard.module.scss';
import React, { ReactEventHandler, useState } from 'react';

export interface PriceOption {
  label: string;
  value: string;
  sub?: string;
  featured?: boolean;
}

export interface Benefit {
  icon: string | React.ReactNode;
  label: string;
}

export interface RoomCardProps {
  title: string;
  capacity: number;
  imageSrc?: string; // Usado como imagem principal se as extras não existirem
  images?: string[]; // Array de imagens (recomendado min 4)
  badge?: string;
  features: string[];
  prices: PriceOption[];
  benefits: Benefit[];
  icon?: React.ReactNode;
  href?: string;
}

export default function RoomCard({
  title,
  capacity,
  imageSrc,
  images,
  badge,
  features,
  prices,
  benefits,
  icon,
  href
}: RoomCardProps) {
  const gallery = images && images.length >= 4 
  ? images 
  : [
    imageSrc ||  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=800&h=600&q=80",
    "https://images.unsplash.com/photo-1497366412874-3415097a27e7?auto=format&fit=crop&w=800&h=600&q=80",
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&h=600&q=80",
    "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=800&h=600&q=80",
    "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=800&h=600&q=80",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&h=600&q=80",
    "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=800&h=600&q=80"
  ];
  
  
  const thumbnails = gallery.slice(1, 7);
  const [image, setImage] = useState<string>(thumbnails[0]);
  return (
    <article className={s.card}>
      {/* Área da Imagem (Fundo) */}
      <div className={s.galleryArea}>
        <img src={image} alt={title} className={s.mainImage} />
        
        {/* Gradiente escuro para dar contraste aos elementos sobre a imagem */}
        <div className={s.imageOverlay} />

        {badge && <span className={s.badge}>⭐ {badge}</span>}

        {/* Lista de miniaturas */}
        <div className={s.thumbnailContainer}>
          {thumbnails.map((thumb, idx) => (
            <div key={idx} className={s.thumbnail} onClick={() => {setImage(thumb)}}>
              <img src={thumb} alt={`Preview ${idx + 1}`} />
            </div>
          ))}
          <div className={s.capacityPill}>
            Até <span>{capacity}</span> pessoas
          </div>
        </div>
      </div>

      {/* Quadro Lateral de Informações (1/3 da largura) */}
      <div className={s.infoPanel}>
        <div className={s.titleRow}>
          {icon && <div className={s.typeIcon}>{icon}</div>}
          <h3 className={s.title}>{title}</h3>
        </div>

        <ul className={s.features}>
          {features.map((f, i) => (
            <li key={i} className={s.featureItem} dangerouslySetInnerHTML={{ __html: f }} />
          ))}
        </ul>

        <div className={s.prices}>
          {prices.map((p, i) => (
            <div key={i} className={`${s.priceCard} ${p.featured ? s.featured : ''}`}>
              <span className={s.priceLabel}>{p.label}</span>
              <span className={s.priceValue}>{p.value}</span>
              {p.sub && <span className={s.priceSub}>{p.sub}</span>}
            </div>
          ))}
        </div>

        <div className={s.benefits}>
          {benefits.map((b, i) => (
            <div key={i} className={s.benefitItem}>
              <div className={s.benefitIcon}>{b.icon}</div>
              <span className={s.benefitLabel}>{b.label}</span>
            </div>
          ))}
        </div>

        <a href={`rooms/${href || '#'}`} className={s.cta}>
          Reservar Espaço
        </a>
      </div>
    </article>
  );
}