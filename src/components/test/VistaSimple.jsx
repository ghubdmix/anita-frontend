import React from "react";
import { ProductInfoSection } from "../Layout/ProductInfoSection";

export const VistaSimple = ({ props }) => {
  return (
    <div className="hidden lg:grid lg:[grid-template-columns:1.2fr_2fr_1.2fr] max-w-7xl px-10 py-12">
      <aside>
        <ProductInfoSection />
      </aside>
      <section className="flex justify-center"> carousel </section>
      <aside> info</aside>
    </div>
  );
};
