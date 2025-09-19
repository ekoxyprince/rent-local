import {useState} from "react";
import {TimeInput} from "@nextui-org/react";
import {ClockCircleLinearIcon} from './ClockCircleLinearIcon';


function InputTime({...props}) {
  const styling = {
    inputWrapper:
    "border-black/70 rounded-md border-1 hover:border-black/70 font-Mont h-[45px]",
  label: "font-Mont text-[14px] font-medium",
  input: "text-[14px] text-black",
  };
  return (
    <div className="w-full">
      <TimeInput
        labelPlacement="outside"
        variant="bordered"
        {...props}
        radius="sm"
        startContent={(
          <ClockCircleLinearIcon className="text-xl text-default-400 pointer-events-none text-black/70 flex-shrink-0" />
        )}
        
        classNames={styling}
      />
      {/* <p>{value}</p> */}
    </div>
  );
}

export default InputTime;
