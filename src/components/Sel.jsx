import React from "react";
import { Select, SelectItem, select } from "@nextui-org/react";

function Sel({ children, ...props }) {
  const styling = {
    trigger:
      "border-[#0000001A] rounded-md border-1 hover:border-black/70 font-Mont h-[45px] text-black",
    label: "font-Mont text-[8px] md:text-[14px] font-medium",
    value: "text-[12px] md:text-[14px] text-black font-Mont",
  };
  return (
    <Select
      labelPlacement="outside"
      className="w-full"
      classNames={styling}
      variant="bordered"
      {...props}
    >
      {children}
    </Select>
  );
}

export default Sel;
