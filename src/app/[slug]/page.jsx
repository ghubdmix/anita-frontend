import { ProductView } from "../../components/Views/ProductView";

export default async function ProductPage({ params }) {
  const { slug } = await params;
  return <ProductView slug={slug} />;
}
