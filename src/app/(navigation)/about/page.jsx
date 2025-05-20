import Image from "next/image";
import React from "react";

export default function () {
  return (
    <div className="">
      <div className="relative">
        <Image
          width={380}
          height={280}
          alt="ana_vila"
          src={"/images/ana_vila.svg"}
        />
      </div>
      <section className="px-6 py-8">
        <h1 className="text-2xl">Ana Vila</h1>
        <p className="py-4 text-sm">
          Artista visual. Vive y trabaja en Ciudad Autonoma de Buenos Aires,
          Argentina. Vivió hasta su adolescencia en las sierras de Córdoba,
          Argentina. Es Profesora y Licenciada en Artes Visuales del CONSUDEC y
          la UMSA en Buenos Aires. En 2021 participa del programa internacional
          de maestría Open Design de FADU BA y HU Berlin. Desde 2016 trabaja con
          las galerías ODA Oficinas de Arte en Buenos Aires, Artífice en Ciudad
          de México, Alfa Gallery en Miami. Su obra hace parte de la colección
          pública de Fundación Tres Pinos y de colecciones privadas en distintos
          países. En 2017 participó de PAC de la Galería Gachi Prieto donde hizo
          clínicas de obra con Rafael Cipollini, Rodrigo Alonso, Veronica Gomez
          y Ana Gallardo además realizó talleres y clínica de obra con Silvia
          Gurfein, Jorge Sarsale, Elena Nieves, Javier Villa, Carla Barbero y
          Ernesto Ballesteros. Desde el 2014 imparte un taller experimental de
          artes visuales en Buenos Aires, Argentina. leer mas
        </p>
        <p className="text-blue-600 hover:underline cursor-pointer">Leer Más</p>
      </section>
    </div>
  );
}
