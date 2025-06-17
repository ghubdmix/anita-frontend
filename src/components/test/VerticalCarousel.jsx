"use client";
import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Button } from "../UI/Button";

export const VerticalCarousel = ({ images = [] }) => {
  const [current, setCurrent] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const containerRef = useRef(null);
  const isScrollingRef = useRef(false);

  const getIndex = (offset) =>
    (current + offset + images.length) % images.length;

  const animateTo = (newIndex) => {
    setIsFading(true);
    setTimeout(() => {
      setCurrent(newIndex);
      setIsFading(false);
    }, 400); // duración del fade
  };

  const prev = () => animateTo((current - 1 + images.length) % images.length);
  const next = () => animateTo((current + 1) % images.length);

  useEffect(() => {
    const handleWheel = (e) => {
      if (isScrollingRef.current) return;

      e.deltaY > 0 ? next() : prev();

      isScrollingRef.current = true;
      setTimeout(() => {
        isScrollingRef.current = false;
      }, 1000);
    };

    const container = containerRef.current;
    container?.addEventListener("wheel", handleWheel, { passive: false });
    return () => container?.removeEventListener("wheel", handleWheel);
  }, [current]);

  return (
    <div className="flex w-full max-w-screen-xl items-center px-4 mx-auto relative">
      {/* Carrusel centrado con scroll vertical */}
      <div ref={containerRef} className="mx-auto">
        <div className="relative h-[650px] max-w-[400px] flex flex-col items-center space-y-2 overflow-hidden">
          {/* Imagen anterior */}
          <div className="w-[85%] h-[200px] overflow-hidden opacity-60 scale-95 rounded-md">
            <div className="w-full h-full translate-y-[-20%] transition-transform duration-500 ease-in-out">
              <Image
                src={images[getIndex(-1)]}
                alt="Prev"
                width={600}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
          </div>

          {/* Imagen actual */}
          <div className="w-full h-[70%] z-10 rounded-md overflow-hidden">
            <Image
              src={images[current]}
              alt={`Current ${current}`}
              width={600}
              height={400}
              className={`object-cover w-full h-full transition-opacity duration-500 ${
                isFading ? "opacity-0" : "opacity-100"
              }`}
              priority
            />
          </div>

          {/* Imagen siguiente */}
          <div className="w-[85%] h-[200px] overflow-hidden opacity-60 scale-95 rounded-md">
            <div className="w-full h-full translate-y-[20%] transition-transform duration-500 ease-in-out">
              <Image
                src={images[getIndex(1)]}
                alt="Next"
                width={600}
                height={400}
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Título y botón a la derecha */}
      <div className="ml-10 w-[250px] text-center">
        <h2 className="text-xl font-semibold mb-4">Nombre del Cuadro</h2>
        <Button variant={"info"}>Preguntar por este Cuadro</Button>
      </div>
    </div>
  );
};
