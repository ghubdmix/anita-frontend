import querys from "@/utils/api";
import Link from "next/link";

export default async function AllProductsPage() {
  const products = await querys.getPiezas();
  return (
    <div>
      <h1 style={{ padding: "70px" }}> Listado de Piezas</h1>
      <hr />
      <br />
      <ul>
        {products.map((product) => (
          <li key={product.id} style={{ marginLeft: "5px" }}>
            <br />
            <p>titulo: {product.title}</p>
            <p>id de la product: {product.id}</p>
            <Link href={product.slug}>
              <p>slug: {product.slug}</p>
            </Link>
            <p>precio: {product.price}</p>
            <br />
            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}
