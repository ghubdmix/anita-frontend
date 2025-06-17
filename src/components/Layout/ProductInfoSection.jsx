import React from "react";
import { PlusIcon } from "../svg/PlusIcon";

export const ProductInfoSection = () => {
  return (
    <div className="w-full m-w-[385px]">
      <h2>Especificaciones: </h2>
      <section>
        <div>
          <p>Año</p>
          <p>2012</p>
        </div>
        <div>
          <p>Tipo de bastidor</p>
          <p>Madera</p>
        </div>
        <div>
          <p>Nombre de la serie</p>
          <p>Bosque</p>
        </div>
        <div>
          <p>Paleta de color</p>
          <p> color 1 - color 2 - color 3</p>
        </div>
        <PlusIcon />
      </section>
    </div>
  );
};
