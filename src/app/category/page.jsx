import querys from "@/utils/api";

export default async function CategoryPage() {
  const categories = await querys.getSeries();
  return (
    <>
      <span className="p-[70px]">categorias</span>
      <hr />
      {categories.map((cat) => (
        <li key={cat.id}>
          <br />
          <p>Título: {cat.name}</p>
          <hr />
        </li>
      ))}
    </>
  );
}
