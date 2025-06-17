import { MenuMobile } from "@/components/Layout/MenuMobile";
import { CardCarousel } from "@/components/Sections/Cards/CardCarousel";
import DesktopView from "@/components/Sections/Desktop/Views/DesktopView";
import { HeroCarousel } from "@/components/Sections/Hero/HeroCarousel";
import querys from "@/utils/api";

export const metadata = {
  title: "Anita Vila",
  description: "Anita Vila Home Page",
};

export default async function Home() {
  const series = await querys.getSeries();
  return (
    <div className="relative">
      <HeroCarousel />
      <div className="lg:hidden">
        <CardCarousel />
      </div>
      <div className="hidden lg:flex">
        <DesktopView data={series} />
      </div>
      <MenuMobile />
    </div>
  );
}
