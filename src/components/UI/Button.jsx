import React from "react";
import PropTypes from "prop-types";

export const Button = ({ children, variant, onClick }) => {
  let buttonClass = "text-sm px-12 py-2 z-50 flex justify-center";
  if (variant === "explorar") {
    buttonClass +=
      "bg-white text-black border rounded-4xl bg-white hover:bg-gray-200";
  } else if (variant === "disabled") {
    buttonClass +=
      "opacity-50 cursor-not-allowed bg-white border rounded-4xl hover:bg-gray-200";
  }
  return <button className={buttonClass}>{children}</button>;
};
Button.PropTypes = {
  variant: PropTypes.oneOf(["explorar", "disabled"]),
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node,
};
