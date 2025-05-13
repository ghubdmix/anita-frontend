"use client";
import React from "react";
import clsx from "clsx";
import { ArrowCarousel } from "../../svg/ArrowCarousel";

export const HeroCarouselController = ({
  totalItems,
  activeIndex,
  setActiveIndex,
}) => {
  const handleIndex = (direction) => {
    if (direction === "left" && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
    }
    if (direction === "right" && activeIndex < totalItems - 1) {
      setActiveIndex((prev) => prev + 1);
    }
  };

  return (
    <div className="flex gap-3.5">
      <button
        className="flex items-center justify-center hover:scale-150 transition-transform duration-200 cursor-pointer"
        onClick={() => handleIndex("left")}
      >
        <ArrowCarousel />
      </button>
      {Array.from({ length: totalItems }).map((_, i) => (
        <div
          className={clsx(
            "h-6 w-6 text-xs rounded-2xl bg-white flex items-center justify-center transition-transform duration-500 select-none ",
            {
              "text-black text-xs scale-140": i === activeIndex,
              "text-transparent": i !== activeIndex,
            }
          )}
          key={i}
        >
          {i + 1}
        </div>
      ))}
      <button
        className="rotate-180 flex items-center justify-center hover:scale-150 transition-transform duration-200 cursor-pointer"
        onClick={() => handleIndex("right")}
      >
        <ArrowCarousel />
      </button>
    </div>
  );
};
