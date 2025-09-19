import React from "react";

function Button({ onClick, children, className }) {
  const classes =
    "py-[10px] px-[10px] text-[15px] md:text-[16px] md:py-[13px]  md:px-[25px] font-outfit md:font-semibold " +
    className;
  return (
    <button type="submit" onClick={onClick} className={classes}>
      {children}
    </button>
  );
}

export default Button;
