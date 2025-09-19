import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { Images } from "@/assets/Images";

function CarRentalHuston() {
  return (
    <div className=" relative mb-[160px] md:mb-[380px] mx-auto mt-[50px] md:mt-[100px] w-full lg:w-[90%] 2xl:p-0 px-[25px] md:px-[60px]">
      <section
        style={{ backgroundImage: `url(${Images.carBg})` }}
        className="relative z-10 bg-cover bg-center lg:bg-right lg:flex-row flex-col-reverse flex justify-between items-center px-[25px] md:px-[30px] lg:px-[50px] py-[45px] md:py-[50px] lg:py-[70px] bg-[#201F1D] rounded-[8px] md:rounded-[20px]"
      >
        <div className="left w-full  ">
          <h2 className="font-Pin mm:w-[90%] md:mx-0 mx-auto lg:w-[43%] font-normal text-center md:text-left text-[26px] md:text-[40px] text-white">
            Adventure Car <span className="text-[#409D27]">Rentals</span> in
            Hawaii
          </h2>
          <p className=" text-white opacity-[90%] font-Mont text-[14px] text-center md:text-left md:text-[16px] leading-[27px] mb-[30px] w-full mm:w-[85%] md:mx-0 mx-auto lg:w-[650px] mt-[15px] md:mt-[5px]">
            When you rent with Rent Local, you’re doing more than booking a car
            — you’re helping Hawaiʻi’s hardworking families, side hustlers, and
            small business owners thrive. Our cars come from real locals, not
            faceless companies. Whether you’re visiting or kamaʻāina, we’ve got
            clean, reliable rides and insider island tips to help you explore
            like a local — not a tourist.
            <p className="mt-[15px]">
              Let your next trip support someone’s dream.
            </p>
          </p>
          <Link
            to="/car-rental"
            className="flex md:w-auto w-fit mx-auto mt-[24px]"
          >
            <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] py-[14px] !md:py-[20px] px-[37px] w-[182px] justify-center !font-Mont font-semibold text-[16px]">
              Reserve Now
            </Button>
          </Link>
        </div>
      </section>
      <img
        src={Images.flowers2}
        className="  absolute left-[50%] translate-x-[-50%] bottom-[-80px] sm:bottom-[-180px] md:bottom-[-230px]"
        alt=""
      />
    </div>
  );
}

export default CarRentalHuston;
