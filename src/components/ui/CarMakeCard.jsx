import React from "react";
import { Link } from "react-router-dom";

function CarMakeCard({ logo, title, URL }) {
  return (
    <Link
      to={URL}
      className="hz hvr-float-shadow bg-[#C2E2B999] sm:w-[186px] sm:h-[120px] border rounded-[8px] !flex justify-center items-center"
    >
      <div className="relative cons flex justify-center items-center gap-[10px] md:gap-[15px] flex-col py-[15px] px-[15px]">
        <img src={logo} alt="logo" />
        <p className=" capitalize font-Mont text-[11px] md:text-[14px] text-[#409D27] font-semibold">
          {title}
        </p>
      </div>
    </Link>
  );
}

export default CarMakeCard;
