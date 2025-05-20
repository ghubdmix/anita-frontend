"use client";
import { CardCarousel } from "@/components/Sections/Cards/CardCarousel";
import { CardCarouselController } from "@/components/Sections/Cards/CardCarouselController";
import querys from "@/utils/api";
import Link from "next/link";
// falta async
export default function CategoryPage() {
  // const series = await querys.getSeries();

  // tomar el param de la serie a la que me dirijo, usar slug, crear vista de series
  // /series/bosque tomar el param bosque (slug) y buscar por slug, o por id /series/1 y buscar por id
  return (
    <div>
      <CardCarousel />
    </div>
  );
}
