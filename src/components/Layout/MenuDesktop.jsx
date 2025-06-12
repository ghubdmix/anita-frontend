"use client";
import React, { useEffect, useState } from "react";
import { MenuIcon } from "../svg/MenuIcon";
import { CloseIcon } from "../svg/CloseIcon";
import clsx from "clsx";
import Link from "next/link";
import { SocialMediaIcon } from "../svg/SocialMediaIcon";

export const MenuDesktop = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    console.log("click", isMenuOpen);
  };

  // Efecto para controlar el scroll del body
  useEffect(() => {
    if (isMenuOpen) {
      // Desactivar scroll

      document.body.style.overflow = "hidden";
    } else {
      // Reactivar scroll
      document.body.style.overflow = "unset";
    }

    // Cleanup: reactivar scroll al desmontar
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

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
    <div className="">
      {/* Boton del Menu */}
      <div onClick={toggleMenu}>
        <MenuIcon />
      </div>
      {/* Menú */}
      <div
        className={clsx(
          "fixed top-0 bottom-0 left-0 h-screen bg-white w-full transition-transform duration-300",
          isMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="h-full flex flex-col px-10">
          <div className="py-6" onClick={toggleMenu}>
            <CloseIcon />
          </div>
          <div className=" flex flex-col py-6 h-full gap-10">
            <ul>
              {categories.map((category, i) => {
                return (
                  <li
                    className="hover:bg-amber-800 py-2 px-10 uppercase"
                    key={i}
                  >
                    <Link href={"#"}>{category.title}</Link>
                  </li>
                );
              })}
            </ul>
            {/** Redes sociales **/}
            <div className="flex items-center space-x-8 px-10 ">
              <span>Social</span>
              <a href="#" target="_blank" rel="noreferrer">
                <SocialMediaIcon />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
