import React from "react";
import { ProductInfoSection } from "../Layout/ProductInfoSection";

export const VistaSimple = ({ props }) => {
  return (
    <div className="hidden lg:grid lg:[grid-template-columns:3fr_1.2fr] h-full">
      <aside className="absolute top-0 left-0 w-[385px] h-[950px] shadow-custom ">
        <ProductInfoSection />
      </aside>
      <section className="flex justify-center"> carousel </section>
      <aside> info</aside>
    </div>
  );
};
