"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";

export const HomeListView = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(2); // Índice activo central
  const scrollAreaRef = useRef(null);
  const [isScrolling, setIsScrolling] = useState(false);

  const handleWheel = (e) => {
    if (!scrollAreaRef.current) return;

    // Detectar si el mouse está dentro del área de la imagen
    const bounds = scrollAreaRef.current.getBoundingClientRect();
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    const isInside =
      mouseX >= bounds.left &&
      mouseX <= bounds.right &&
      mouseY >= bounds.top &&
      mouseY <= bounds.bottom;

    if (!isInside) return;

    e.preventDefault();
    if (isScrolling) return;

    setIsScrolling(true);
    if (e.deltaY > 0) {
      setActiveIndex((prev) => (prev + 1) % data.length);
    } else {
      setActiveIndex((prev) => (prev - 1 + data.length) % data.length);
    }

    setTimeout(() => setIsScrolling(false), 300); // delay scroll
  };

  useEffect(() => {
    const container = scrollAreaRef.current;
    if (!container) return;

    container.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      container.removeEventListener("wheel", handleWheel);
    };
  }, [isScrolling, data]);

  return (
    <div className="relative w-full flex">
      {/* Panel izquierdo fijo con textos */}
      <section
        className="hover:underline grid xl:grid-cols-[1fr_3fr] gap-10 absolute left-0 top-0 pt-10"
        key={data[activeIndex].id}
      >
        <h2>Concepto</h2>
        <p className="max-w-[200px]">{data[activeIndex].concepto}</p>
        <h4>Texto breve</h4>
        <p className="max-w-[200px]">{data[activeIndex].textoBreve}</p>
      </section>

      {/* Área de scroll vertical limitada a la imagen */}
      <div
        ref={scrollAreaRef}
        className="mx-auto relative p-10 overflow-hidden w-[600px] flex justify-center items-center"
      >
        {/* Imagen fija como pediste */}
        <Image
          src={data[1].image}
          alt="Imagen central"
          width={550}
          height={250}
          className="object-cover rounded-lg z-0"
        />

        {/* Títulos animados al centro */}
        <div className="absolute inset-0 flex flex-col justify-center items-center pointer-events-none">
          {data.map((item, i) => {
            const offset = i - activeIndex;
            const visibleOffset =
              offset > data.length / 2
                ? offset - data.length
                : offset < -data.length / 2
                ? offset + data.length
                : offset;

            const opacity = Math.max(0, 1 - Math.abs(visibleOffset) * 0.4);
            const isActive = visibleOffset === 0;

            return (
              <div
                key={item.id}
                className="absolute transition-all duration-500 ease-in-out pointer-events-none"
                style={{
                  transform: `translateY(${visibleOffset * 70}px)`,
                  opacity,
                  fontSize: isActive ? "2.5rem" : "2rem",
                  zIndex: isActive ? 10 : 1,
                }}
              >
                {isActive ? (
                  <Link
                    href="#"
                    className="font-bold px-6 py-2 rounded pointer-events-auto"
                  >
                    {item.title}
                  </Link>
                ) : (
                  <p className=" px-6 py-2 text-[#D2D2D269] rounded">
                    {item.title}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
