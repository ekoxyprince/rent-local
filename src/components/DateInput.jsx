import { DatePicker } from "@nextui-org/react";
import { useState } from "react";

function DateInput({...props }) {
  const styling = {
    inputWrapper:
      `border-black/70 rounded-md border-1 hover:border-black/70 font-Mont h-[45px]`,
    label: "font-Mont text-[14px] font-medium",
    input: "text-[14px] text-black",
  };
  return (
    <div className="w-full">
      <DatePicker
        className="w-full"
        labelPlacement={"outside"}
        {...props}
        classNames={{ selectorIcon: "text-black/70" }}
        variant="bordered"
        radius="sm"
        dateInputClassNames={styling}
      />
    </div>
  );
}

export default DateInput;
