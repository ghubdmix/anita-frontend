"use client";
import { useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";

const cardConfigs = [
  { variant: "small", position: "start" },
  { variant: "wide", position: "end" },
  { variant: "square", position: "start" },
];

const getCurrentItems = (page, data) => {
  const startIndex = page * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  return data.slice(startIndex, endIndex);
};

const itemsPerPage = 3;

export const HomeGridView = ({ data }) => {
  console.log("Data: ", data);
  const [page, setPage] = useState(0);
  const currentItems = useMemo(() => getCurrentItems(page, data), [page]);

  return (
    <div className="flex flex-row justify-between overflow-x-auto min-h-[200px] px-4 gap-x-6">
      {currentItems.map((item, index) => {
        const config = cardConfigs[index % cardConfigs.length];
        const justifyClass =
          config.position === "start" ? "justify-start " : "justify-end";
        const extraAlignClass = index === 2 ? "items-center" : "";

        const widthClass =
          index === 0
            ? "basis-[300px] lg:basis-[350px]"
            : index === 1
            ? "basis-[450px] lg:basis-[590px]"
            : "basis-[380px] lg:basis-[460px]";

        return (
          <div
            key={item.id}
            className={`flex flex-col ${justifyClass} ${extraAlignClass} min-h-[600px] ${widthClass}`}
          >
            <ProductCard
              item={item}
              position={config.position}
              variant={config.variant}
            />
          </div>
        );
      })}
    </div>
  );
};
