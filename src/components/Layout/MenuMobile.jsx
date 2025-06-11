"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { SocialMediaIcon } from "../svg/SocialMediaIcon";
import { FilterMobile } from "./FilterMobile";

export const MenuMobile = () => {
  const [visible, setVisible] = useState(false);
  const [filterVisible, setFilterVisible] = useState(false);
  const toggleMenu = () => {
    setVisible((prev) => !prev);
  };
  const toggleFilterMenu = () => {
    setFilterVisible((prev) => !prev);
  };

  const categories = [
    { title: "Bosque", url: "#" },
    { title: "Eferv-esencias", url: "#" },
    { title: "Nervadura Global", url: "#" },
    { title: "Investiagaciones en Azul", url: "#" },
    { title: "Ylem", url: "#" },
    { title: "Geometría y Amor", url: "#" },
    { title: "Baile Cromático", url: "#" },
    { title: "Arquelogía de los corazones", url: "#" },
    { title: "Instalaciones", url: "#" },
    { title: "Árido", url: "#" },
    { title: "Tostadas", url: "#" },
    { title: "Arqueología de los corazones", url: "#" },
  ];

  return (
    <>
      {/** ─── Contenedor footer ─── */}
      <div
        className={clsx(
          "lg:hidden fixed bottom-0 left-0 w-full bg-gray-100 text-black flex justify-between items-center p-4 z-40 shadow-[0_-2px_10px_2px_rgba(0,0,0,0.1)]",
          "transition-opacity duration-400 ",
          visible
            ? "opacity-0 pointer-events-none ease-out"
            : "opacity-100 ease-in"
        )}
      >
        <button
          onClick={toggleMenu}
          aria-label="Abrir menú"
          aria-expanded={visible}
          aria-controls="mobile-menu"
        >
          <Image
            width={30}
            height={30}
            src="/icons/MenuBurger.svg"
            alt="Menu"
          />
        </button>
        <FilterMobile />
      </div>

      {/** ─── OVERLAY ─── */}
      <div
        onClick={toggleMenu}
        className={clsx(
          "fixed inset-0 bg-white/10 backdrop-blur-md z-40",
          "transition-opacity duration-400",
          visible
            ? "opacity-100 pointer-events-auto ease-in"
            : "opacity-0 pointer-events-none ease-out"
        )}
      >
        {/** ─── PANEL LATERAL ─── */}
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          onClick={(e) => e.stopPropagation()}
          className={clsx(
            "fixed top-0 left-0 h-full w-3/4 lg:w-full bg-white text-black p-4 shadow-lg flex flex-col",
            "transition-transform duration-400 lg:duration-600 ",
            visible ? "translate-x-0 ease-in " : "-translate-x-full ease-out"
          )}
        >
          {/** Botón cerrar **/}
          <button onClick={toggleMenu} className="self-end mb-5">
            <Image
              width={15}
              height={15}
              src="/icons/CloseIcon.svg"
              alt="Cerrar"
            />
          </button>

          {/** Lista de categorías **/}
          <ul className="space-y-4 mt-auto">
            {categories.map(({ title, url }, i) => (
              <li key={i}>
                <Link href={url} className="text-black uppercase">
                  {title}
                </Link>
              </li>
            ))}
          </ul>

          {/** Redes sociales **/}
          <div className="flex items-center space-x-8 mt-auto mb-6">
            <span>Social</span>
            <a href="#" target="_blank" rel="noreferrer">
              <SocialMediaIcon />
            </a>
          </div>
        </div>
      </div>
    </>
  );
};
