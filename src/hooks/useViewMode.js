const { useState } = require("react");

export const useViewMode = (defaultView = "grid") => {
  const [viewMode, setViewMode] = useState(defaultView);

  const toggleView = () => {
    setViewMode((prev) => (prev === "grid" ? "list" : "grid"));
  };

  const setGridView = () => setViewMode("grid");
  const setListView = () => setViewMode("list");

  return {
    viewMode,
    isGridView: viewMode === "grid",
    isListView: viewMode === "list",
    toggleView,
    setGridView,
    setListView,
  };
};
