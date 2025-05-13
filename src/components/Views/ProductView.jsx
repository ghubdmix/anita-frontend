import React from "react";
import querys from "../../utils/api";

export const ProductView = async ({ slug }) => {
  const product = await querys.getPieza(slug);
  if (product === undefined) return null;
  return (
    <div>
      <p>titulo: {product.title}</p>
      <p>id de la pieza: {product.id}</p>
      <p>precio: {product.price}</p>
    </div>
  );
};
