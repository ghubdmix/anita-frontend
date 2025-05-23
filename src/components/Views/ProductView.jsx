"use client";
import Image from "next/image";
import { PaletteColourArrow } from "../svg/PaletteColourArrow";
import { Button } from "../UI/Button";
import { PlusIcon } from "../svg/PlusIcon";
import { useState } from "react";
import clsx from "clsx";
import { PiezaImages } from "../Sections/Pieza/PiezaImages";

export const ProductView = ({ pieza }) => {
  if (pieza === undefined) return null;
  console.log("Pieza Images: ", pieza.media);

  const [toggleButtons, setToggleButtons] = useState({
    button1: false,
    button2: false,
  });
  const handleButton = (btn) => {
    setToggleButtons((prev) => ({
      ...prev,
      [btn]: !prev[btn],
    }));
  };

  return (
    <div className="p-4">
      <div className="relative">
        <PiezaImages ImageArray={pieza.media} />
      </div>

      <div className="py-4">
        <div className="flex items-center gap-4">
          <p>Paleta de color</p>
          <button
            onClick={() => handleButton("button1")}
            className="transition-transform duration-300 ease-in-out"
          >
            <div
              className={`transition-transform duration-300 ease-in-out ${
                toggleButtons.button1 ? "rotate-180" : "rotate-0"
              }`}
            >
              <PaletteColourArrow />
            </div>
          </button>
        </div>
        <div
          className={clsx(
            "flex space-x-2 py-4 transition-all duration-300 ease-in-out origin-top",
            toggleButtons.button1
              ? "scale-y-100 opacity-100"
              : "scale-y-0 opacity-0"
          )}
        >
          <Image
            alt="imagen que representa un color"
            width={36}
            height={36}
            src={"/images/color.png"}
            className="object-cover"
          />
        </div>

        <Button variant={"info"}>Preguntar por este cuadro</Button>

        <div className="py-2">
          <h2 className="font-bold capitalize py-4">{pieza.title}</h2>
          <p className="">{pieza.description}</p>
          <p className="py-2">${pieza.price} USD</p>
          <div className="flex space-x-4 py-2">
            <div
              className={`w-6 h-6 rounded-full ${
                pieza.state === "Disponible" ? "bg-blue-500" : "bg-green-500"
              }`}
            ></div>
            <p>{pieza.state}</p>
          </div>
        </div>
        <p className="font-bold"> Especificaciones </p>
        <div className="pt-6 space-y-5">
          <div className="">
            <p className="text-[#1e1e1e]">Año</p>
            <p className="text-[#a5a5a5]">2012</p>
          </div>
          <div className="">
            <p className="text-[#1e1e1e]">Tipo de bastidor:</p>
            <p className="text-[#a5a5a5]">
              {pieza.contenido_dinamico[0].bastidor_type}
            </p>
          </div>
          <div>
            <p className="text-[#1e1e1e]">Nombre de la serie</p>
            <p className="text-[#a5a5a5] mb-4">{pieza.serie.name}</p>
          </div>
        </div>
        <button onClick={() => handleButton("button2")}>
          <PlusIcon />
        </button>
      </div>
    </div>
  );
};
