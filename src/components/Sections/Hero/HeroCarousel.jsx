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
    "/images/hero-image.png",
    "/images/Eferv-esencias-I.jpeg",
  ];

  return (
    <section className="relative h-96 md:bg-[#EEEDEE] md:h-[800px] md:flex">
      <div
        ref={refContainer}
        className="flex h-96 m-auto md:w-[434px] md:h-[688px] scrollbar-hidden overflow-auto"
      >
        {slides.map((src, index) => {
          return (
            <div key={index} className="relative w-full h-auto shrink-0 ">
              <Image className="z-0" fill alt={`image-${index}`} src={src} />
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
