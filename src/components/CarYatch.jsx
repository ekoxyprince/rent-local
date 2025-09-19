import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { FaArrowRight } from "react-icons/fa6";
import car2 from "@/assets/images/car-rental6.jpg";
import car1 from "@/assets/images/car-bg2.jpg";
import car3 from "@/assets/images/car-rental8.jpg";
import yacht2 from "@/assets/images/yacht1.jpg";
import yacht1 from "@/assets/images/yacht3.jpg";
import yacht3 from "@/assets/images/yacht4.jpg";

function CarYatch() {
  return (
    <div className="py-[30px] md:py-[40px] xl:py-[100px] 2xl:px-0 bg-[#F5F5F5] flex flex-col gap-[60px] md:gap-[150px]">
      <section className="2xl:max-w-[1440px] mx-auto flex xl:flex-row flex-col justify-between items-center gap-3">
        <div className="left relative w-full xl:mb-0 mb-[20px] md:mb-[50px] md:w-[80%] xl:w-[60%] rounded-r-md flex gap-[10px] md:gap-[20px] min-h-[440px] md:min-h-[600px] ">
          <div className="w-[50%] h-[250px] md:h-[480px]  overflow-hidden">
            <img src={car1} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="w-[50%] h-[250px] md:h-[350px] overflow-hidden">
            <img src={car2} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="absolute w-full md:w-[70%] h-[180px] md:h-[230px]  bottom-0 right-0 overflow-hidden">
            <img src={car3} className="w-full h-full object-cover" alt="" />
          </div>
        </div>
        <div className="right w-full md:w-[75%] xl:w-[45%] ps-[25px] md:ps-[30px] pe-[25px] md:pe-[60px]">
          <h1 className=" font-fig font-semibold md:text-center xl:text-left text-[25px] md:text-[30px] mb-[6px]">
            Huston Exotic Car Rentals
          </h1>
          <div className=" font-syne opacity-[95%] text-left md:text-center xl:text-left text-[15px] md:text-[16px] leading-[1.6rem]">
            Drive the wow factor and cause others to rubberneck as you roll in
            style. <br className="md:block hidden" /> RentLocals has an
            extensive and showstopping inventory of exotic car rentals available
            in Huston.{" "}
            <p className="mb-[5px] md:mb-[10px]">
              Roll to your destination in an exotic car while experiencing the
              most luxury car amenities and features without maintenance,
              commitment, and purchasing investment.
            </p>{" "}
            <p className="mb-[5px] md:mb-[10px]">
              RentLocals is the go-to destination for standout service for your
              exotic rental car needs. Experience the thrill of driving and
              arriving in the exotic car of your choice.
            </p>
            Our stock includes Lamborghini, Ferrari, Rolls Royce, Corvette, BMW,
            McLaren, and more! Whether it's business or pleasure, embrace an
            exhilarating driving experience as you enjoy the power behind the
            wheel of a magnificent exotic car.{" "}
            <p className="mb-[5px] md:mb-[10px]">
              Discover why our exotic car rental in Huston is the top choice by
              discerning car rental customers. If you're ready for a spectacular
              breathtaking experience, trust us for your exotic car rental
              needs.
            </p>
          </div>
          <Link className="flex md:w-fit xl:mx-0 mx-auto mt-[20px] md:mt-[30px]">
            <Button className="w-full bg-sec leading-8 text-white flex items-center justify-center gap-2 rounded-[64px] py-[11px] md:py-[16px] px-[20px] md:px-[70px]">
              Rent an Exotic Car in Huston <FaArrowRight />
            </Button>
          </Link>
        </div>
      </section>
      <section className="2xl:max-w-[1440px] mx-auto flex flex-col justify-between items-center gap-3 xl:flex-row-reverse">
        <div className="left relative w-full xl:mb-0 mb-[20px] md:mb-[50px] md:w-[80%] xl:w-[60%] rounded-r-md flex gap-[10px] md:gap-[20px] min-h-[440px] md:min-h-[600px]">
          <div className="w-[50%] h-[250px] md:h-[480px]  overflow-hidden">
            <img
              src={yacht1}
              className="w-full h-full object-cover object-left"
              alt=""
            />
          </div>
          <div className="w-[50%] h-[250px] md:h-[350px] overflow-hidden">
            <img src={yacht3} className="w-full h-full object-cover" alt="" />
          </div>
          <div className="absolute w-full md:w-[70%] h-[180px] md:h-[230px] bottom-0 right-0 overflow-hidden">
            <img
              src={yacht2}
              className="w-full h-full object-cover object-top"
              alt=""
            />
          </div>
        </div>
        <div className="right w-full md:w-[75%] xl:w-[45%] ps-[25px] pe-[25px] md:ps-[60px]">
          <h1 className=" font-fig font-semibold md:text-center xl:text-left text-[25px] md:text-[30px] mb-[6px]">
            Luxury Yacht Rentals in Huston
          </h1>
          <div className="font-syne opacity-[95%] text-left md:text-center xl:text-left text-[15px] md:text-[16px] leading-[1.6rem]">
            Don't leave it to the elite few to afford an exotic and luxury
            yacht. Instead, sail away and embrace extravagance on a yacht! Live
            a dream and relax like royalty as you cruise with our yacht rental
            for a week or day! Vacation with friends or family, host a
            bachelorette party, or celebrate a milestone, enjoy the sunshine and
            too many amenities to list as you make experience something new and
            memories on a yacht!
            <p className="mb-[5px] md:mb-[10px]">
              We have various sizes of impressive yachts to accommodate
              weddings, corporate events, retreats, and celebrations of all
              sizes. So voyage with us on the perfect size rental yacht for your
              occasion. Count on us to help you navigate as we provide stellar
              service with our yacht rental in NYC services for proms,
              birthdays, holidays, and more.
            </p>{" "}
            <p className="mb-[5px] md:mb-[10px]">
              RentLocals is a leader in providing exotic and luxury yacht
              rentals in NYC, Manhattan, Queens, and NJ. We provide some of the
              best first-class exotic yacht rentals available! Take advantage of
              an opportunity to provide your guests with a once-in-a-lifetime
              experience. So get in touch today and reserve your special dates
              today so you can indulge in luxury and let stress float away.
            </p>
          </div>
          <Link className="flex md:w-fit xl:mx-0 mx-auto mt-[20px] md:mt-[30px]">
            <Button className=" w-full bg-sec leading-8 text-white flex items-center justify-center gap-2 rounded-[64px] py-[11px] md:py-[16px] px-[20px] md:px-[70px]">
              Rent a Luxury Yacht in Huston <FaArrowRight />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default CarYatch;
