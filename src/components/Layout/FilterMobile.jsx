import Image from "next/image";
import React, { useState } from "react";
import { PlusIcon } from "../svg/PlusIcon";
import { PaletteColourArrow } from "../svg/PaletteColourArrow";

// Tengo que manejar el control de la visibilidad desde el menu mobile, osea desde un solo lugar.
// estoy teniendo conflictos xq el menuMobile se muestra siempre
// mover el menuMobile a una nueva hoja y dejar una hoja solamente para el navbar de abajo, ahi dos componentes:
//FooterMobile - MenuMobile - FilterMobile

export const FilterMobile = () => {
  const [visible, setVisible] = useState(false);
  const toggleMenu = () => {
    setVisible((prev) => !prev);
  };
  return (
    <>
      {!visible ? (
        <button
          onClick={toggleMenu}
          className="cursor-pointer flex space-x-8 items-center"
        >
          <p className="uppercase">filtrar</p>
          <Image
            width={35}
            height={35}
            alt="Filtro"
            src={"/icons/Filter.svg"}
          />
        </button>
      ) : (
        <div className="z-50 fixed inset-0 bg-white w-full h-screen px-6">
          <div className="flex p-4">
            <button className="ml-auto cursor-pointer" onClick={toggleMenu}>
              X
            </button>
          </div>
          <h1 className="uppercase font-extrabold pb-6 ">Serie Name</h1>

          <div className="flex space-x-10">
            <p>Filtrar por</p>
            <Image
              width={35}
              height={35}
              alt="Filtro"
              src={"/icons/Filter.svg"}
            />
          </div>
          <div className="pt-6 space-y-5">
            <div className="">
              <p className="text-[#1e1e1e]">Año</p>
              <p className="text-[#a5a5a5]">2012</p>
            </div>
            <div className="">
              <p className="text-[#1e1e1e]">Tipo de bastidor:</p>
              <p className="text-[#a5a5a5]">Madera</p>
            </div>
            <div>
              <p className="text-[#1e1e1e]">Nombre de la serie</p>
              <p className="text-[#a5a5a5]">Bosque</p>
            </div>
            <div className="">
              <div className="flex items-center gap-2">
                <p className="text-[#1e1e1e] mb-2">Color</p>
                <PaletteColourArrow />
              </div>
              <div className="w-6 h-6 rounded-full bg-blue-500"></div>
            </div>

            <PlusIcon />
          </div>
        </div>
      )}
    </>
  );
};
