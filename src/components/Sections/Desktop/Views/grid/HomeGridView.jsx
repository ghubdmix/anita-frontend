import { ProductCard } from "./ProductCard";

export const HomeGridView = ({ data }) => {
  const itemsPerPage = 3;
  const currentPage = 0;

  const startIndex = currentPage * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = data.slice(startIndex, endIndex);

  const cardConfigs = [
    { variant: "small", position: "start" },
    { variant: "wide", position: "end" },
    { variant: "square", position: "start" },
  ];

  return (
    <div className="flex flex-row justify-between  overflow-x-auto min-h-[200px] px-4">
      {currentItems.map((item, index) => {
        const config = cardConfigs[index % cardConfigs.length];
        const justifyClass =
          config.position === "start" ? "justify-start" : "justify-end";

        // Si es la tercera tarjeta (index 2), agregamos items-center
        const extraAlignClass = index === 2 ? "items-center" : "";

        return (
          <div
            key={item.id}
            className={`flex flex-col ${justifyClass} ${extraAlignClass} flex-1 min-h-[600px]`}
          >
            <ProductCard
              item={item}
              position={config.position}
              variant={config.variant}
            />
          </div>
        );
      })}
    </div>
  );
};
