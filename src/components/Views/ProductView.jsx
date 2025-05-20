import React from "react";
import querys from "../../utils/api";
import Image from "next/image";
import { PaletteColourArrow } from "../svg/PaletteColourArrow";
import { PiezaArrow } from "../svg/PiezaArrow";
import { Button } from "../UI/Button";
import { PlusIcon } from "../svg/PlusIcon";

export const ProductView = async ({ slug }) => {
  const pieza = await querys.getPieza(slug);

  if (pieza === undefined) return null;
  return (
    <div className="">
      <div className="relative h-52">
        <Image
          fill
          className="object-cover "
          alt={pieza.title}
          src={`http://127.0.0.1:1337${pieza.main_image.url}`}
        />
      </div>

      <PiezaArrow />

      <div className="p-4">
        <div className="flex items-center gap-4">
          <p>Paleta de color</p>
          <PaletteColourArrow />
        </div>
        <div className="flex space-x-2 py-4">
          <div className="w-6 h-6 rounded-full bg-blue-500"></div>
          <div className="w-6 h-6 rounded-full bg-red-500"></div>
          <div className="w-6 h-6 rounded-full bg-green-500"></div>
        </div>

        <Button variant={"info"}>Preguntar por este cuadro</Button>

        <div className="py-2">
          <h2 className="font-bold capitalize py-4">{pieza.title}</h2>
          <p className="">{pieza.description}</p>
          <p className="py-2">${pieza.price} USD</p>
          <div className="flex space-x-4 py-2">
            <div className="w-6 h-6 rounded-full bg-blue-500"></div>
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
        <PlusIcon />
      </div>
    </div>
  );
};
