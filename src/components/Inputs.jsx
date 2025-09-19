import { Input } from "@nextui-org/react";

function Inputs({ width, col, className, ...props }) {
  const styling = {
    inputWrapper: `${className} border-[#0000001A] rounded-md border-1 hover:border-black/70 font-Mont h-[45px] w-[${width}]`,
    label: "font-Mont text-[9px] md:text-[14px] font-medium text-black",
    input: " text-[9px] md:text-[14px] text-black",
  };

  return <Input classNames={styling} variant="bordered" {...props} />;
}

export default Inputs;
