import React from 'react'
import { Images } from "@/assets/Images";
import TestimonialCard from './TestimonialCard';
function Testimonial() {
  return (
    <div className="mx-auto mt-[50px] lg:mt-[100px]">
      <section className="2xl:px-[100px] px-[25px] lg:px-[60px] pb-[50px] md:pb-[100px]">
        <div className="flex flex-col justify-center items-center gap-[16px] mb-[30px]">
          <img src={Images.treeIcon} alt="" />
          <p className="text-center text-[#D90000]  mx-auto font-Mont uppercase font-medium text-[14px] md:text-[16px]">
            TESTIMONIALS
          </p>
          <h1 className="uppercase heading font-Pin text-center font-normal text-[26.34px] mx-auto md:w-full max-w-[450px] xs:w-[80%] md:text-[40px] text-[#409D27] leading-[114.9%] ">
            <span className="text-[#965A3E]">WHAT OUR </span> HAPPY USERS SAY
          </h1>
        </div>
        <div className=" xl:justify-center flex items-center hide-scrollbar gap-[30px] relative overflow-x-auto lg:overflow-visible">
          <img
            src={Images.leafLeft}
            className="absolute  top-[-125px] w-[137px] left-0 xl:block hidden"
            alt=""
          />
          <img
            src={Images.leafRight}
            className="absolute top-[-85px] w-[185px] right-[-70px] xl:block hidden"
            alt=""
          />
          <TestimonialCard />
          <TestimonialCard />
          <TestimonialCard />
        </div>
      </section>
      <div className="w-full overflow-hidden">
        <div className="w-[1739px] lg:w-full">
          <img src={Images.patternGreen} alt="" />
        </div>
      </div>
    </div>
  );
}

export default Testimonial