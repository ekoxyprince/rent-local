import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";

function Submit({ onPress }) {
  return (
    <Button
      onClick={onPress}
      className="bg-[#409D27] text-white w-[143px] justify-center px-[30px] py-[9px] rounded-[30px] text-[16px] font-Mont flex md:py-[15px] font-normal md:font-semibold"
    >
      Submit
    </Button>
  );
}

export default Submit;
