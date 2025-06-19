import { useState } from "react";

export const useProductViewMode = (defaultView = "simple") => {
  const [viewMode, setViewMode] = useState(defaultView);

  const toggleView = () => {
    setViewMode((prev) => (prev === "simple" ? "minimal" : "simple"));
  };

  const setSimpleView = () => setViewMode("simple");
  const setMinimalView = () => setViewMode("minimal");

  return {
    viewMode,
    isSimpleView: viewMode === "simple",
    isMinimalView: viewMode === "minimal",
    toggleView,
    setSimpleView,
    setMinimalView,
  };
};
