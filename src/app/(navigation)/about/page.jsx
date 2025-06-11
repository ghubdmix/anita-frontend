"use client";
import { AboutIcon } from "@/components/svg/AboutIcon";
import Image from "next/image";
import React, { useState } from "react";

export default function () {
  const [isExpanded, setIsExpanded] = useState(false);
  const longText = `Vivió hasta su adolescencia en las sierras de Córdoba, Argentina. Es
            Profesora y Licenciada en Artes Visuales del CONSUDEC y la UMSA en
            Buenos Aires. En 2021 participa del programa internacional de
            maestría Open Design de FADU BA y HU Berlin. Desde 2016 trabaja con
            las galerías ODA Oficinas de Arte en Buenos Aires, Artífice en
            Ciudad de México, Alfa Gallery en Miami. Su obra hace parte de la
            colección pública de Fundación Tres Pinos y de colecciones privadas
            en distintos países. En 2017 participó de PAC de la Galería Gachi
            Prieto donde hizo clínicas de obra con Rafael Cipollini, Rodrigo
            Alonso, Veronica Gomez y Ana Gallardo además realizó talleres y
            clínica de obra con Silvia Gurfein, Jorge Sarsale, Elena Nieves,
            Javier Villa, Carla Barbero y Ernesto Ballesteros. Desde el 2014
            imparte un taller experimental de artes visuales en Buenos Aires,
            Argentina.`;
  const shortText = `Vivió hasta su adolescencia en las sierras de Córdoba, Argentina. Es Profesora y Licenciada en Artes Visuales del CONSUDEC y la UMSA en Buenos Aires. En 2021 participa del programa internacional de maestría Open Design de FADU BA y HU Berlin...`;
  return (
    <div className="relative">
      <div className="flex flex-col items-center lg:flex-row lg:justify-center lg:items-start lg:pt-32 xl:pt-40 2xl:pt-48">
        <span className="hidden lg:flex lg:absolute lg:left-0 lg:top-0">
          <AboutIcon className={"w-full max-w-[60vw] min-w-[650px] h-auto"} />
        </span>
        <div className="lg:w-1/2 flex justify-center z-10 ">
          <Image
            width={495}
            height={280}
            alt="ana_vila"
            src={"/images/ana_vila.svg"}
            className="w-full max-w-[500px]"
          />
        </div>
        <div className="px-4 lg:px-0 lg:max-w-[300px] lg:pl-12 xl:max-w-[400px] 2xl:pl-0 2xl:max-w-[500px]">
          <h1 className="text-2xl lg:py-0 py-4">Ana Vila</h1>
          <p className="text-sm lg:pt-6 lg:pb-0 pb-4 ">
            Artista visual. Vive y trabaja en Ciudad Autonoma de Buenos Aires,
            Argentina.
          </p>
          <p className="text-sm lg:pt-6">{isExpanded ? longText : shortText}</p>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="text-blue-600 hover:underline focus:outline-none text-sm mt-2 lg:pt-6"
          >
            {isExpanded ? "Ocultar" : "Leer más"}
          </button>
        </div>
      </div>
    </div>
  );
}
