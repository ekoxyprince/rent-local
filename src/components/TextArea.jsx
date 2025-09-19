import { Textarea } from '@nextui-org/react';
import React from 'react'

function TextArea({ width, ...props }) {
    const styling = {
      Wrapper: `border-black/70 rounded-md border-1 hover:border-black/70 font-Mont h-[45px] w-[${width}]`,
      label: "font-Mont text-[14px] font-medium text-black",
      input: " text-[14px] text-black",
    };
  return (
    <Textarea
      variant="bordered"
      className={styling}
      label="Description"
      labelPlacement="outside"
      placeholder="Enter your description"
      {...props}
    />
  );
}

export default TextArea