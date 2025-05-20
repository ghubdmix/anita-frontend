"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { CardCarouselController } from "./CardCarouselController";
import Link from "next/link";

export const CardCarousel = () => {
  // Listado de series
  const slides = [
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/Eferv-esencias-I.jpeg",
      slug: "/serie/eferv-esencias",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/bosque-I.jpg",
      slug: "/serie/bosque",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/bosque-II.jpeg",
      slug: "/serie/bosque",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/bosque-III.jpg",
      slug: "/serie/bosque",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/hero-image.png",
      slug: "/serie/bosque",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/Eferv-esencias-I.jpeg",
      slug: "/serie/eferv-esencias",
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const refContainer = useRef(null);
  useEffect(() => {
    const container = refContainer.current;
    if (container) {
      // const containerWidth = container.getBoundingClientRect().width;
      const containerWidth = container.getBoundingClientRect().width;
      const cardWidth = 199; // el mismo valor que usás en tailwind w-[199px]
      const gap = 24; // equivalente a gap-6 (6 * 4px = 24px)

      const scrollLeft =
        (cardWidth + gap) * activeIndex - (containerWidth - cardWidth) / 2;

      container.scrollTo({
        // left: containerWidth * activeIndex,
        left: scrollLeft,
        behavior: "smooth",
      });
    }
  }, [activeIndex]);
  return (
    <section className="relative py-8 px-4 h-[500px]">
      <div
        ref={refContainer}
        className="flex gap-6 overflow-auto scrollbar-hidden h-[270px] snap-x snap-mandatory scroll-smooth"
      >
        {slides.map(({ title, description, url, slug }, index) => {
          return (
            <div
              key={index}
              className="shadow-[0px_4px_20px_0px_rgba(0,0,0,0.07)] snap-center"
            >
              <Link href={`${slug}`}>
                <div className="relative w-[199px] h-[96px]">
                  <Image
                    fill
                    src={url}
                    className="object-cover "
                    alt={title || `slide-${index}`}
                  />
                </div>
                <div className="p-2">
                  <h2 className="text-lg ">{title}</h2>
                  <p className="text-sm "> {description}</p>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
      <div className="z-10 flex justify-center mt-10">
        <CardCarouselController
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          totalItems={slides.length}
        />
      </div>
    </section>
  );
};
