"use client";
import React from "react";
import { VerticalCarousel } from "@/components/test/VerticalCarousel";
import { useProductViewMode } from "@/hooks/useProductViewMode";
import { VistaSimple } from "@/components/test/VistaSimple";

const images = [
  "/images/imagen-1.png",
  "/images/imagen-2.png",
  "/images/imagen-3.png",
];

export default function Page() {
  const { viewMode, isSimpleView, isMinimalView, toggleView } =
    useProductViewMode();
  return (
    <div>
      {/* Botón para cambiar vista */}

      {/* Renderizado condicional */}
      {isSimpleView && <VistaSimple />}
      {isMinimalView && <VerticalCarousel images={images} />}
      <div className="flex justify-end px-6 pt-4">
        <button
          onClick={toggleView}
          className="text-sm text-blue-600 underline"
        >
          Cambiar a vista {isSimpleView ? "minimalista" : "simple"}
        </button>
      </div>
    </div>
  );
}
