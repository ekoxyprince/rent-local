import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { FaArrowRight } from "react-icons/fa6";

function ServicesCard({ icon, title, details, URL, ButtonText }) {
  return (
    <div className="each py-[25px] md:py-[30px] px-[15px] md:px-[20px] border flex flex-col items-center justify-between min-h-[150px] md:min-h-[350px]">
      <div>
        <img className="mb-[20px] mx-auto" src={icon} alt="" />
        <Link to={URL}>
          {" "}
          <h1 className="font-fig text-headingFs md:text-[27px] text-white font-bold mb-[10px]">
            {title}
          </h1>
        </Link>
        <p className="mb-[10px] md:mb-[15px] font-syne text-white opacity-[90%] text-[15px]">
          {details}
        </p>
      </div>
      <Link to={URL} className="w-full">
        <Button className="hvr-bounce-to-right font-semibold justify-center border-[1.8px] border-[#e4c161] hover:border-[#004FA2] text-white flex items-center gap-2 rounded-md py-[12px] md:py-[16px] md:px-[60px] w-full">
          {ButtonText} <FaArrowRight />
        </Button>
      </Link>
    </div>
  );
}

export default ServicesCard;
