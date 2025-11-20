'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

interface CarouselProps {
  items: any[];
  type: 'movie' | 'series';
  variant?: 'default' | 'banner';
}

export default function Carousel({ items, type, variant = 'default' }: CarouselProps) {
  const imageUrl = `${process.env.NEXT_PUBLIC_TMDB_IMAGE_URL}/w1280`;
  const detailsLink = (id: number) => (type === 'movie' ? `/movie/${id}` : `/series/${id}`);

  // Banner variant - compact hero
  if (variant === 'banner') {
    return (
      <Swiper
        modules={[Autoplay, Navigation, Pagination]}
        autoplay={{ delay: 6000, disableOnInteraction: false }}
        navigation
        pagination={{ clickable: true }}
        loop
        className="w-full rounded-xl overflow-hidden group"
      >
        {items.slice(0, 5).map((item) => (
          <SwiperSlide key={item.id} className="relative h-48 md:h-64 lg:h-80">
            <Link href={detailsLink(item.id)}>
              <div className="relative w-full h-full cursor-pointer">
                <img
                  src={`${imageUrl}${item.backdrop_path || item.poster_path}`}
                  alt={item.title || item.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/50 to-transparent"></div>

                {/* Content Overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-6 text-white bg-linear-to-t from-black via-black/60 to-transparent">
                  <h2 className="text-xl md:text-2xl font-bold mb-1 line-clamp-1">
                    {item.title || item.name}
                  </h2>
                  <div className="flex gap-3 items-center">
                    <div className="flex items-center gap-1 bg-yellow-500 text-black px-2 py-1 rounded-full font-bold text-xs">
                      <span>★</span>
                      <span>{item.vote_average.toFixed(1)}</span>
                    </div>
                    <button className="bg-red-600 hover:bg-red-700 px-3 py-1 rounded-lg font-semibold text-xs transition transform hover:scale-105">
                      Watch
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    );
  }

  // Default variant - featured carousel
  return (
    <Swiper
      modules={[Autoplay, Navigation, Pagination]}
      autoplay={{ delay: 5000, disableOnInteraction: false }}
      navigation
      pagination={{ clickable: true }}
      loop
      className="w-full h-96 md:h-full rounded-lg overflow-hidden group"
    >
      {items.slice(0, 5).map((item) => (
        <SwiperSlide key={item.id} className="relative h-96 md:h-screen">
          <Link href={detailsLink(item.id)}>
            <div className="relative w-full h-full cursor-pointer">
              <Image
                src={`${imageUrl}${item.backdrop_path || item.poster_path}`}
                alt={item.title || item.name}
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-transparent"></div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-2 line-clamp-2">
                  {item.title || item.name}
                </h2>
                <p className="text-gray-300 text-sm md:text-lg mb-4 line-clamp-3">
                  {item.overview}
                </p>
                <div className="flex gap-4 items-center">
                  <div className="flex items-center gap-2">
                    <span className="text-yellow-400">★</span>
                    <span className="font-semibold">{item.vote_average.toFixed(1)}</span>
                  </div>
                  <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-semibold transition">
                    Watch Now
                  </button>
                </div>
              </div>
            </div>
          </Link>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}
