'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, A11y } from 'swiper/modules';
import RoomCard, { RoomCardProps } from '../RoomCard/RoomCard';

// Importações obrigatórias de CSS do Swiper
import 'swiper/css';
import 'swiper/css/navigation';

import s from './RoomSlider.module.scss';

interface RoomSliderProps {
  rooms: RoomCardProps[];
}

export default function RoomSlider({ rooms }: RoomSliderProps) {
  return (
    <div className={s.sliderWrapper}>
      <Swiper
        modules={[Navigation, A11y]}
        loop={true}
        navigation={true}
        slidesPerView="auto"
        spaceBetween={32}
        centeredSlides={true}
        className={s.swiperContainer}
      >
        {rooms.map((room, idx) => (
          <SwiperSlide key={idx} className={s.swiperSlide}>
            <RoomCard {...room} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}