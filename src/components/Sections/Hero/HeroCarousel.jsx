"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { HeroCarouselController } from "./HeroCarouselController";

export const HeroCarousel = () => {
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

  const slides = [
    "/images/Eferv-esencias-I.jpeg",
    "/images/bosque-I.jpg",
    "/images/bosque-II.jpeg",
    "/images/bosque-III.jpg",
    "/images/Eferv-esencias-I.jpeg",
  ];

  return (
    <section className="relative h-96 md:bg-[#EEEDEE] md:h-[800px] md:flex">
      <div
        ref={refContainer}
        className="flex h-full m-auto w-full scrollbar-hidden overflow-auto"
      >
        {slides.map((src, index) => {
          return (
            <div key={index} className="relative w-full h-auto shrink-0 ">
              <Image
                className="z-0"
                objectFit="cover"
                fill
                alt={`image-${index}`}
                src={src}
              />
              <div className="z-0 lg:absolute lg:bottom-20 lg:left-10">
                <p>Bienvenidos</p>
                <p className="max-w-lg">
                  Obras que nacen del encuentro entre lo duro y lo sentimental,
                  lo físico y lo etéreo. Cada serie es una exploración de
                  texturas, formas y emociones, construyendo un puente entre lo
                  real y lo imaginario.
                </p>
              </div>
            </div>
          );
        })}
      </div>
      {/* <div className="absolute z-40 flex justify-center bottom-20 left-0 right-0">
        <ButtonComponent variant={"explorar"}>Explorar</ButtonComponent>
      </div> */}
      <div className="absolute z-10 flex justify-center bottom-5 left-0 right-0">
        <HeroCarouselController
          activeIndex={activeIndex}
          setActiveIndex={setActiveIndex}
          totalItems={slides.length}
        />
      </div>
    </section>
  );
};
