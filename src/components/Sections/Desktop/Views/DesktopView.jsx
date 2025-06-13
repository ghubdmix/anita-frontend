"use client";
import React from "react";
import { ViewToggle } from "@/components/UI/ViewToggle";
import { HomeListView } from "./lists/HomeListView";
import { HomeGridView } from "./grid/HomeGridView";
import { useViewMode } from "@/hooks/useViewMode";
import { FilterMobile } from "@/components/Layout/FilterMobile";

export const DesktopView = () => {
  const { viewMode, isGridView, toggleView, setGridView, setListView } =
    useViewMode("grid");

  // Datos de ejemplo - reemplaza con tus datos reales
  const sampleData = [
    {
      id: 1,
      title: "iPhone 15 Pro",
      description:
        "El último smartphone de Apple con tecnología avanzada y cámara profesional",
      price: 999,
      category: "Tecnología",
      image:
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&h=300&fit=crop",
      titulo: "Potencia en tu bolsillo",
      textoBreve: "El iPhone más avanzado con materiales premium.",
      concepto: "Innovación, diseño, rendimiento de alto nivel.",
    },
    {
      id: 2,
      title: "MacBook Air M3",
      description:
        "Laptop ultraliviana con el chip M3 de Apple para máximo rendimiento",
      price: 1299,
      category: "Computadoras",
      image:
        "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=400&h=300&fit=crop",
      titulo: "Ligera, potente y silenciosa",
      textoBreve: "MacBook con chip M3 ideal para todo tipo de trabajo.",
      concepto: "Productividad, movilidad, eficiencia energética.",
    },
    {
      id: 3,
      title: "AirPods Pro",
      description: "Auriculares inalámbricos con cancelación de ruido activa",
      price: 249,
      category: "Audio",
      image:
        "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=400&h=300&fit=crop",
      titulo: "Escucha sin interrupciones",
      textoBreve:
        "Sonido envolvente y cancelación de ruido de última generación.",
      concepto: "Inmersión, conectividad, experiencia auditiva.",
    },
    {
      id: 4,
      title: 'iPad Pro 12.9"',
      description:
        "Tablet profesional con pantalla Liquid Retina XDR y chip M2",
      price: 1099,
      category: "Tablets",
      image:
        "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop",
      titulo: "Una pantalla que asombra",
      textoBreve: "El iPad más poderoso para profesionales y creativos.",
      concepto: "Versatilidad, creatividad, potencia móvil.",
    },
    {
      id: 5,
      title: "Apple Watch Series 9",
      description:
        "Smartwatch con seguimiento de salud avanzado y GPS integrado",
      price: 399,
      category: "Wearables",
      image:
        "https://images.unsplash.com/photo-1434493907317-a46b5bbe7834?w=400&h=300&fit=crop",
      titulo: "Tu salud en la muñeca",
      textoBreve: "Control total del cuerpo y rendimiento deportivo.",
      concepto: "Salud, bienestar, conectividad inteligente.",
    },
    {
      id: 6,
      title: "Magic Keyboard",
      description:
        "Teclado inalámbrico con diseño ergonómico y retroiluminación",
      price: 179,
      category: "Accesorios",
      image:
        "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400&h=300&fit=crop",
      titulo: "Escribí como nunca antes",
      textoBreve: "Comodidad y precisión para largas jornadas de trabajo.",
      concepto: "Ergonomía, diseño minimalista, experiencia de escritura.",
    },
  ];

  return (
    <div className="bg-[#EEEDEE] w-full">
      <div className="px-8">
        {/* Header */}
        <header className="mt-10 max-w-md space-y-12 pl-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            Exploraciones
          </h2>
          <p className="text-gray-600 pt-2.5">
            Obras que nacen del encuentro entre lo duro y lo sentimental, lo
            fisico y lo etereo. Cada serie es una exploracion de texturas,
          </p>
          <span className="z-30">
            <FilterMobile />
          </span>
        </header>

        {/* Renderizado condicional de las vistas */}
        <main className="relative mb-10 py-10 min-h-[600px]">
          {isGridView ? (
            <HomeGridView data={sampleData} />
          ) : (
            <HomeListView data={sampleData} />
          )}
        </main>

        {/* Footer informativo */}
        <footer className="mb-5">
          {/* Controles de vista */}

          <ViewToggle
            viewMode={viewMode}
            setGridView={setGridView}
            setListView={setListView}
            toggleView={toggleView}
          />
        </footer>
      </div>
    </div>
  );
};

export default DesktopView;
