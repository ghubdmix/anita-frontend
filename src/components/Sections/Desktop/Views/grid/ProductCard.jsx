import Image from "next/image";
import React from "react";

export const ProductCard = ({
  item,
  position = "start",
  variant = "small",
}) => {
  const isEnd = position === "end";
  const translateYClass = isEnd ? "-translate-y-2" : "translate-y-2";
  const verticalPositionClass = isEnd ? "bottom-full" : "top-full";

  const imageHeightClasses = {
    small: "h-[220px]  xl:h-[285px]",
    wide: "h-[240px] xl:h-[320px]",
    square: "h-[280px] xl:h-[450px]",
  };
  return (
    <div className="flex flex-col items-center group relative overflow-visible w-full">
      {/* Imagen */}
      <div className="overflow-hidden w-full">
        <Image
          src={`http://127.0.0.1:1337${item.hero_image.url}`}
          alt={item.hero_image.alternativeText || item.name}
          width={item.hero_image.width}
          height={item.hero_image.size}
          className={`w-full object-cover ${imageHeightClasses[variant]}`}
        />
      </div>

      {/* Texto flotante con hover */}
      <div
        className={`absolute w-full px-4 py-3 opacity-0 group-hover:opacity-100 transition-all duration-500 ${translateYClass} ${verticalPositionClass} z-10`}
      >
        <h3 className="text-lg lg:text-xl font-semibold text-gray-800">
          {item.name}
        </h3>
        <p className="text-sm text-gray-600 mt-2">{item.description}</p>
      </div>
    </div>
  );
};
