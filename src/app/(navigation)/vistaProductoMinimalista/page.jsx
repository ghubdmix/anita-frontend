import { VerticalCarousel } from "@/components/test/VerticalCarousel";

const images = [
  "/images/imagen-1.png",
  "/images/imagen-2.png",
  "/images/imagen-3.png",
];

export default function Page() {
  return (
    <main className="flex items-center justify-center">
      <VerticalCarousel images={images} />
    </main>
  );
}
