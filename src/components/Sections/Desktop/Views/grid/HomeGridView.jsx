import Image from "next/image";
import React from "react";

export const HomeGridView = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {data.map((item) => (
        <div
          key={item.id}
          className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden"
        >
          <Image
            src={item.image}
            alt={item.title}
            width={160}
            height={160}
            className={"w-full h-48 object-cover"}
          />
        </div>
      ))}
    </div>
  );
};
