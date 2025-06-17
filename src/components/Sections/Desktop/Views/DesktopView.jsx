"use client";
import React from "react";
import { ViewToggle } from "@/components/UI/ViewToggle";
import { HomeListView } from "./lists/HomeListView";
import { HomeGridView } from "./grid/HomeGridView";
import { useViewMode } from "@/hooks/useViewMode";
import { FilterMobile } from "@/components/Layout/FilterMobile";

export const DesktopView = ({ data }) => {
  const { viewMode, isGridView, toggleView, setGridView, setListView } =
    useViewMode("grid");

  return (
    <div className="bg-white w-full">
      <div className="px-8">
        {/* Header */}
        <header className="mt-24 max-w-md space-y-12 pl-4">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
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
            <HomeGridView data={data} />
          ) : (
            <HomeListView data={data} />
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
