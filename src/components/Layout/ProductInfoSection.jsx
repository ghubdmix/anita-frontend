"use client";
import React from "react";
import { PlusIcon } from "../svg/PlusIcon";
import { useProductViewMode } from "@/hooks/useProductViewMode";

export const ProductInfoSection = () => {
  return (
    <div className="flex flex-col h-full px-10 py-12">
      <h2 className="uppercase font-bold mt-24">Especificaciones:</h2>

      {/* Contenido principal que crece y empuja el botón hacia abajo */}
      <div className="flex flex-col justify-between flex-grow mt-10">
        {/* Datos del producto */}
        <section className="flex flex-col space-y-4">
          <div>
            <p>Año</p>
            <p className="text-secondary">2012</p>
          </div>
          <div>
            <p>Tipo de bastidor</p>
            <p className="text-secondary">Madera</p>
          </div>
          <div>
            <p>Nombre de la serie</p>
            <p className="text-secondary">Bosque</p>
          </div>
          <div>
            <p>Paleta de color</p>
            <p>color 1 - color 2 - color 3</p>
          </div>
          <PlusIcon />
        </section>

        <p className="text-sm text-gray-500">Cambiar a vista simple</p>
      </div>
    </div>
  );
};
