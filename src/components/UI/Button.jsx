import React from "react";
import PropTypes from "prop-types";

export const Button = ({ children, variant, onClick }) => {
  let buttonClass = "text-sm px-12 z-50 py-2 my-4 ";
  if (variant === "explorar") {
    buttonClass += "bg-white text-black border rounded-4xl hover:bg-gray-200";
  } else if (variant === "disabled") {
    buttonClass +=
      "opacity-50 cursor-not-allowed bg-white border rounded-4xl hover:bg-gray-200";
  } else if (variant === "info") {
    buttonClass += "bg-black text-white border rounded-4xl";
  }
  return <button className={buttonClass}>{children}</button>;
};
Button.propTypes = {
  variant: PropTypes.oneOf(["explorar", "disabled", "info"]),
  onClick: PropTypes.func,
  className: PropTypes.string,
  children: PropTypes.node,
};
