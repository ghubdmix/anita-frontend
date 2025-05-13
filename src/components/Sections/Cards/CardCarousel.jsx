"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { CardCarouselController } from "./CardCarouselController";

export const CardCarousel = () => {
  const slides = [
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/Eferv-esencias-I.jpeg",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/bosque-I.jpg",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/bosque-II.jpeg",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/bosque-III.jpg",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/hero-image.png",
    },
    {
      title: "texto de prueba",
      description: "Descripcion de prueba",
      url: "/images/Eferv-esencias-I.jpeg",
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  const refContainer = useRef(null);
  useEffect(() => {
    const container = refContainer.current;
    if (container) {
      const containerWidth = container.getBoundingClientRect().width;
      container.scrollTo({
        left: containerWidth * activeIndex,
        behavior: "smooth",
      });
    }
  }, [activeIndex]);
  return (
    <section className="relative py-8 px-4">
      <div className="flex gap-6 overflow-auto ">
        {slides.map(({ title, description, url }, index) => {
          return (
            <div
              key={index}
              className="relative shadow-[0px_4px_20px_0px_rgba(0,0,0,0.07)]"
            >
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
            </div>
          );
        })}
      </div>
      <CardCarouselController />
    </section>
  );
};
