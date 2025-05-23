import { PiezaArrow } from "@/components/svg/PiezaArrow";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

export const PiezaImages = ({ ImageArray }) => {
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

  const totalItems = ImageArray.length;

  const handleIndex = (direction) => {
    if (direction === "left" && activeIndex > 0) {
      setActiveIndex((prev) => prev - 1);
      console.log(activeIndex);
    }
    if (direction === "right" && activeIndex < totalItems - 1) {
      setActiveIndex((prev) => prev + 1);
      console.log(activeIndex);
    }
  };

  return (
    <section>
      <div className="h-52 ">
        <div
          className="flex relative scrollbar-hidden overflow-auto"
          ref={refContainer}
        >
          {ImageArray.map((image, index) => (
            <div key={index} className="relative w-full h-52 shrink-0">
              <Image
                fill
                className="object-cover"
                alt={image.name}
                priority={true}
                src={`http://127.0.0.1:1337${image.url}`}
              />
            </div>
          ))}
        </div>
        <button
          onClick={() => handleIndex("left")}
          className="absolute z-10 top-1/2 px-2"
        >
          <PiezaArrow />
        </button>
        <button
          onClick={() => handleIndex("right")}
          className="absolute z-10 top-1/2 rotate-180 right-0 px-2"
        >
          <PiezaArrow />
        </button>
      </div>
    </section>
  );
};
