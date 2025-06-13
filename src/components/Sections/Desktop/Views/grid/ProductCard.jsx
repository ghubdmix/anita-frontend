import Image from "next/image";
import React from "react";

export const ProductCard = ({
  item,
  position = "start",
  variant = "small",
}) => {
  const isEnd = position === "end";
  const translateYClass = isEnd ? "-translate-y-2" : "translate-y-2";
  const verticalPositionClass = isEnd ? "bottom-full mb-4" : "top-full mt-4";

  // Tamaños según diseño
  const sizeClasses = {
    small:
      "w-[200px] lg:w-[280px] 2xl:w-[340px] xl:w-[300px] h-[360px] xl:h-[400px]",
    wide: "w-[300px] xl:w-[400px] 2xl:w-[580px] h-[360px] xl:h-[400px]", // 3/4 más ancha
    square: "w-[300px] xl:w-[340px] 2xl:w-[420px] h-[420px] xl:h-[460px]", // cuadrada y 50% más grande
  };

  const imageHeightClasses = {
    small: "h-[220px] lg:h-[260px] xl:h-[300px]",
    wide: "h-[220px] lg:h-[260px] xl:h-[300px]",
    square: "h-[260px] lg:h-[300px] xl:h-[320px]",
  };

  const containerSize = sizeClasses[variant] || sizeClasses.small;
  const imageSize = imageHeightClasses[variant] || imageHeightClasses.small;

  return (
    <div
      className={`flex flex-col items-center group relative overflow-visible ${containerSize}`}
    >
      {/* Imagen */}
      <div className="rounded-lg overflow-hidden w-full">
        <Image
          src={item.image}
          alt={item.title}
          width={600}
          height={400}
          className={`w-full object-cover ${imageSize}`}
        />
      </div>

      {/* Texto flotante con hover */}
      <div
        className={`absolute w-full px-4 py-3 opacity-0 group-hover:opacity-100 transition-all duration-500 ${translateYClass} ${verticalPositionClass} z-10`}
      >
        <h3 className="text-lg lg:text-xl font-semibold text-gray-800">
          {item.title}
        </h3>
        <p className="text-sm text-gray-600 mt-2">{item.textoBreve}</p>
      </div>
    </div>
  );
};
