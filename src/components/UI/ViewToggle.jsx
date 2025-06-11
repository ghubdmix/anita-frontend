import React from "react";
import { MenuIcon } from "../svg/MenuIcon";
import { GridViewIcon } from "../svg/GridViewIcon";
import { ListViewIcon } from "../svg/ListViewIcon";
import Image from "next/image";
import { SoundIcon } from "../svg/SoundIcon";

export const ViewToggle = ({ toggleView, viewMode }) => {
  return (
    <div className="">
      {/* Botón de toggle rápido */}
      <div className="flex justify-between items-center">
        <button
          onClick={toggleView}
          className="flex text-black hover:underline items-center"
        >
          {/* si es grilla mostrar un icono, si es lista otro icono */}
          {viewMode === "grid" ? <GridViewIcon /> : <ListViewIcon />}
          <p className="ml-10">
            Cambiar a vista de {viewMode === "grid" ? "grilla" : "lista"}
          </p>
        </button>
        <p>Scroll or drag</p>
        <span className="flex space-x-5 items-center">
          <p>Activar Sonido</p>
          <span
            className="hover:scale-110 transition-transform duration-300
"
          >
            <SoundIcon />
          </span>
          <p>{"<"}-</p>
          <p>-{">"}</p>
        </span>
      </div>
    </div>
  );
};
