import { BackIcon } from "@/components/svg/BackIcon";
import querys from "@/utils/api";
import Image from "next/image";
import Link from "next/link";

export default async function SeriePage({ params }) {
  const { slug } = await params;
  const piezas = await querys.getPiezas();
  const serie = piezas.filter(
    (pieza) => pieza.serie.name.toLowerCase() === slug
  );
  const tituloSerie = serie[0].serie.name;

  return (
    <div className="px-4 mt-12">
      <p>Home - Obra - Exploraciones</p>
      <h1 className="p4-10 mt-10 font-bold text-lg">{tituloSerie}</h1>
      <div>
        {serie.map((s, index) => {
          return (
            <div
              key={index}
              className="shadow-[0px_4px_20px_0px_rgba(0,0,0,0.07)] w-full my-10 "
            >
              <Link href={`/pieza/${s.slug}`}>
                <div className="relative w-full h-[140px] ">
                  <Image
                    fill
                    src={`http://127.0.0.1:1337${s.main_image.url}`}
                    className="object-cover "
                    alt={s.title | `slide-${index}`}
                  />
                </div>
                <div className="px-4">
                  <h2 className="text-lg py-4">{s.title}</h2>
                  <p className="text-sm pb-10"> {s.description}</p>
                </div>
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
