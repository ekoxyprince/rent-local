import React from "react";
import Banner from "./Banner";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { FaArrowRight } from "react-icons/fa6";

function Flyer({Data}) {
  const {heading, para1, para2, para3, URL, buttonText} = Data;
  return (
    <div className="flyer">
      <Banner>
        <div className="relative z-[5] w-full lg:w-[50%] 2xl:max-w-[1440px] mx-auto lg:mx-[unset] 2xl:mx-auto">
          <h2 className="font-Jost mt-[20px] lg:mt-[0px] 2xl:text-center lg:text-left text-center font-semibold text-headingFs md:text-[45px] text-white">
            {heading}
          </h2>
          <p className="font-syne lg:text-left 2xl:text-center text-center md:w-[90%] text-white opacity-[95%] text-[15px] sm:text-[17px] mb-[10px] md:mb-[35px] mt-[10px]">
           {para1}
          </p>
          <p className="font-syne lg:text-left 2xl:text-center text-center md:w-[90%] text-white opacity-[95%] text-[15px] sm:text-[17px] mb-[10px] md:mb-[35px] mt-[10px]">
           {para2}
          </p>
          <p className="font-syne lg:text-left 2xl:text-center text-center md:w-[90%] text-white opacity-[95%] text-[15px] sm:text-[17px] mb-[10px] md:mb-[35px] mt-[10px]">
           {para3}
          </p>
          <Link to={URL} className="mx-auto w-[85%] md:w-fit flex lg:mx-[unset] 2xl:mx-auto">
            <Button className="w-full bg-sec text-white flex items-center justify-center gap-2 rounded-[15px] md:rounded-[64px] py-[13px] sm:py-[16px] md:py-[17px] md:px-[70px]">
              {buttonText} <FaArrowRight />
            </Button>
          </Link>
        </div>
      </Banner>
    </div>
  );
}

export default Flyer;
