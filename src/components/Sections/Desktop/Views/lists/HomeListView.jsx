import Image from "next/image";
import Link from "next/link";
import React from "react";

export const HomeListView = ({ data }) => {
  const activeIndex = 0;
  return (
    <div className="flex overflow-hidden">
      <div
        className="hover:underline grid xl:grid-cols-[1fr_3fr] gap-10 absolute left-0 top-0 pt-10"
        key={data[activeIndex].id}
      >
        <h2>Concepto</h2>

        <p className="max-w-[200px]">{data[activeIndex].concepto}</p>

        <h4>Texto breve</h4>
        <p className="max-w-[200px]">{data[activeIndex].textoBreve}</p>
      </div>

      <div className="mx-auto relative p-10">
        {/* {data[activeIndex]} */}
        <Image
          src={data[activeIndex].image}
          alt={data[activeIndex].title}
          width={550}
          height={250}
          className="object-cover rounded-lg flex-shrink-0"
        />
        <div className="absolute top-0 -left-100 -right-100 flex flex-col items-center text-6xl space-y-20">
          {data.map((item, i) => (
            <div className="" key={item.id}>
              {i === activeIndex ? (
                <Link href={"#"} className="font-bold bg-amber-500 ">
                  {item.title}
                  {""}
                </Link>
              ) : (
                <p className="opacity-50 bg-orange-500">{item.title}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
