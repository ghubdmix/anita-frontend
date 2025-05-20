"use client";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import clsx from "clsx";
import { SocialMediaIcon } from "../svg/SocialMediaIcon";
import { FilterMobile } from "./FilterMobile";

export const MenuMobile = () => {
  const [visible, setVisible] = useState(false);

  const toggleMenu = () => {
    setVisible((prev) => !prev);
  };

  const categories = [
    { title: "But also the leap", url: "#" },
    { title: "Into electronic", url: "#" },
    { title: "With desktop", url: "#" },
    { title: "Publishing", url: "#" },
    { title: "PageMaker including", url: "#" },
    { title: "Muestras", url: "#" },
    { title: "Contacto", url: "#" },
  ];

  return (
    <>
      {/* menu pegado al fondo */}
      <div
        className={clsx(
          "fixed bottom-0 left-0 w-full bg-gray-100 text-black flex justify-between items-center p-4 z-40 shadow-[0_-2px_10px_2px_rgba(0,0,0,0.1)] ",
          visible && "hidden"
        )}
      >
        <button
          onClick={toggleMenu}
          aria-label="Abrir menú"
          aria-expanded={visible}
          aria-controls="mobile-menu"
          className="cursor-pointer"
        >
          <Image
            width={30}
            height={30}
            alt="Menu"
            src={"/icons/MenuBurger.svg"}
          />
        </button>
        <FilterMobile />
      </div>

      {/* overlay - menu desplegable */}
      {visible && (
        <div
          onClick={toggleMenu}
          className="fixed inset-0 bg-white/10 backdrop-blur-md z-40 text-xl font-normal"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="fixed top-0 left-0 w-3/4 h-full bg-white text-black p-4 z-50 shadow-lg flex flex-col"
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
          >
            <button className="mt-auto" onClick={toggleMenu}>
              <Image
                width={15}
                height={15}
                alt="Filtro"
                className="mb-5"
                src={"/icons/CloseIcon.svg"}
              />
            </button>

            <ul className="space-y-4 mt-auto">
              {categories.map(({ title, url }, index) => (
                <li key={index}>
                  <Link href={url} className="text-black uppercase">
                    {title}
                  </Link>
                </li>
              ))}
            </ul>
            <span className="flex items-center space-x-12 mt-auto mb-24">
              <span>Social</span>
              <a href="#" target="_blank">
                <SocialMediaIcon />
              </a>
            </span>
          </div>
        </div>
      )}
    </>
  );
};
