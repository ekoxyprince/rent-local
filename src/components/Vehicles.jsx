import React from "react";
import AvaliabilityCard from "./AvaliabilityCard";
import img from "@/assets/images/bently1.webp";
import Button from "./ui/Button";
import { Link } from "react-router-dom";
import BookingHeader from "./BookingHeader";

function Vehicles() {
  return (
    <div className="">
      <BookingHeader title="Selected Vehicle Class" />
      <div className="mt-[20px]">
        <AvaliabilityCard className="bg-transparent">
          <div className="left flex xl:flex-row flex-col gap-[10px] md:gap-[20px] w-[100%] xl:w-[70%] h-full">
            <div className="img-hold overflow-hidden h-[200px] w-full md:h-full xl:max-w-[280px]">
              <img
                src={img}
                alt=""
                className="w-full md:max-w-full h-full object-cover"
              />
            </div>
            <div className="texts flex flex-col justify-center w-full md:pt-[8px] md:pb-[20px] md:px-[10px] xl:px-0">
              <h2 className="text-[20px] md:text-[30px] font-Jost text-black md:mb-[10px]">
                Bentley Bentayga
              </h2>
            </div>
          </div>
          <div className="right flex flex-col md:items-center w-full md:w-[40%] xl:w-[20%] md:px-[10px] xl:px-0">
            <h5 className=" font-medium font-Jost text-black text-[20px] md:text-[27px]">
              $1,128.75 <span className="text-[14px] text-black/70">/ day</span>
            </h5>
            <div className=" font-Cabin text-[14px] text-black/90">
              $1,128.75 total for 1 Day
            </div>
            <div className="md:text-center font-Cabin text-[16px] text-black">
              Excl. taxes & insurance(s)
            </div>
            <Link to="/booking/personal-information">
            <Button className="border border-sec text-sec w-full mt-[10px] md:py-[7px] md:font-normal rounded-md hover:bg-[#00366F] hover:text-white ">
              Rent this Vehicle
            </Button>
            </Link>
          </div>
        </AvaliabilityCard>
      </div>
      <Link to="/booking" className="w-fit flex me-auto">
        <Button className="bg-[gray] text-white mt-[25px] md:mt-[30px] w-[75px] justify-center py-[5px] flex md:py-[7px] font-normal md:font-normal">
          Prev
        </Button>
      </Link>
    </div>
  );
}

export default Vehicles;
