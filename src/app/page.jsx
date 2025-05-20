import { MenuMobile } from "@/components/Layout/MenuMobile";
import { CardCarousel } from "@/components/Sections/Cards/CardCarousel";
import {
  Carousel,
  HeroCarousel,
} from "@/components/Sections/Hero/HeroCarousel";

export const metadata = {
  title: "Anita Vila",
  description: "Anita Vila Home Page",
};

export default async function Home() {
  return (
    <div className="relative">
      <HeroCarousel />
      <CardCarousel />
      <MenuMobile />
    </div>
  );
}
