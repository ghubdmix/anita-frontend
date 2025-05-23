import { ProductView } from "@/components/Views/ProductView";
import querys from "@/utils/api";

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const pieza = await querys.getPieza(slug);
  return <ProductView pieza={pieza} />;
}
