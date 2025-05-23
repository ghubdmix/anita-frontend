import React, { useState } from "react";

export const Input = () => {
  const [value, setValue] = useState("");

  const handleValue = ({ target }) => {
    setValue(target.value);
  };
  return (
    <input
      type="text"
      value={value}
      onChange={handleValue}
      placeholder="Cuadros de Desierto"
      className="border-b border-[#C0C0C0] focus:outline-none px-4 py-2"
    />
  );
};
