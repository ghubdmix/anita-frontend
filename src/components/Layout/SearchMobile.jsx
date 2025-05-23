"use client";
import React, { useState } from "react";
import { SearchIcon } from "../svg/SearchIcon";
import clsx from "clsx";
import { Input } from "../UI/Input";
import Image from "next/image";

export const SearchMobile = () => {
  const [searchVisible, setSearchVisible] = useState(false);
  const handleSearch = () => {
    setSearchVisible((prev) => !prev);
    console.log("estado: ", searchVisible);
  };

  return (
    <div className="">
      <button onClick={handleSearch} className="cursor-pointer">
        <SearchIcon />
      </button>
      <div
        className={clsx(
          "fixed inset-0 w-full h-full bg-white text-black",
          "transition-transform duration-400",
          searchVisible
            ? "translate-x-0 ease-in "
            : "-translate-x-full ease-out"
        )}
      >
        {/* Header: título centrado y botón "X" a la derecha */}
        <div className="flex justify-between items-center px-4 py-3">
          <div className="flex-1 text-center">
            <h2 className="uppercase text-[#a5a5a5] text-xl">anit</h2>
          </div>
          <button className="bg-white" onClick={handleSearch}>
            <Image
              width={20}
              height={20}
              alt="cruz"
              src={"/icons/CloseIcon.svg"}
            />
          </button>
        </div>

        {/* Contenido centrado */}
        <div className="flex justify-center items-center h-full">
          <Input />
        </div>
      </div>
    </div>
  );
};
