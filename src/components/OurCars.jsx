import React from "react";
import { Images } from "@/assets/Images";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
function OurCars() {
  return (
    <div className="mx-auto mt-[50px] lg:mt-[100px]">
      <section className="2xl:px-[60px] px-[25px] md:px-[60px] pb-[40px] lg:pb-[100px]">
        <div className="flex flex-col justify-center items-center gap-[8px] md:gap-[16px]">
          <img src={Images.treeIcon2} className="md:w-auto w-[94px]" alt="" />
          <p className="text-center text-[#D90000] mx-auto font-Mont uppercase font-medium text-[14px] md:text-[16px]">
            OUR CARS
          </p>
          <h1 className="uppercase heading font-Pin text-center font-normal text-[26.34px] mx-auto md:w-full md:max-w-[600px] md:text-[40px] text-[#409D27] leading-[130%] md:leading-[114.9%] ">
            ADVENTURE CarS FOR <span className="text-[#965A3E]">RENT </span>
          </h1>
        </div>
        <div className="relative h-fit mt-[100px] md:mt-[200px] lg:mt-[310px]">
          <img
            src={Images.flowers2}
            alt=""
            className="absolute rotate-180 scale-x-[-1] w-[444px] md:w-[650px] lg:w-auto top-[-10%] md:top-[-20%] lg:top-[-33%] left-[50%] translate-x-[-50%]"
          />
          <div className="w-full h-fit lg:h-[788px] relative rounded-[6px] md:rounded-none overflow-hidden">
            <div className="top w-full h-[55%] flex md:flex-row flex-col ">
              <div className="left w-full md:order-1 order-2 rounded-[6px] md:rounded-none md:w-[50%] bg-[#C2E2B9] h-fit md:h-full py-[30px] px-[25px] md:px-[35px]">
                <h1 className="font-Sallomae text-[#409D27] mb-[15px] font-normal text-[30px] md:text-[40px] uppercase text-center">
                  EXPLORE OUR FINEST COLLECTION
                </h1>
                <p className="md:text-center text-[13.5px] md:text-[14px] font-Mont leading-[188%]">
                  To empower Hawaii’s local car owners and entrepreneurs by
                  creating a platform that connects them with travelers and
                  residents in need of safe, convenient, and authentic rental
                  experiences—while keeping money in the islands and not in
                  corporate pockets. To become Hawaii’s go-to name in local car
                  rentals, known for bringing travelers and residents together
                  through a spirit of aloha, authenticity, and community
                  support. To empower Hawaii’s local car owners and
                  entrepreneurs by creating a platform that connects them with
                  travelers and residents in need of safe, convenient, and
                  authentic rental experiences—while keeping money in the
                  islands and not in corporate pockets. To become Hawaii’s go-to
                  name in local car rentals, known for bringing travelers and
                  residents together through a spirit of aloha, authenticity,
                  and community support.
                </p>
              </div>
              <div className="right w-full md:w-[50%] md:order-2 order-1 h-full">
                <img
                  src={Images.moana}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
            </div>
            <div className="bottom w-full md:mt-auto mt-[10px] h-fit md:h-[45%] grid grid-cols-1 md:gap-0 gap-[11px] md:grid-cols-3 rounded-[6px] md:rounded-none overflow-hidden">
              <Link
                to="/car-rental/jeep"
                className="each h-[265px] md:h-auto relative"
              >
                <img
                  src={Images.jeep}
                  className="w-full h-full object-cover rounded-[6px] md:rounded-none"
                  alt=""
                />
                <h1 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-white font-Sallomae font-normal text-[48px] md:text-[63px] tracking-[8%] uppercase">
                  jeep
                </h1>
              </Link>
              <Link
                to="/car-rental/bronco"
                className="each h-[265px] md:h-auto relative"
              >
                <img
                  src={Images.bronco}
                  className="w-full h-full object-cover rounded-[6px] md:rounded-none"
                  alt=""
                />
                <h1 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-white font-Sallomae font-normal text-[48px] md:text-[63px] tracking-[8%] uppercase">
                  bronco
                </h1>
              </Link>
              <Link
                to="/car-rental/convertable"
                className="each h-[265px] md:h-auto relative"
              >
                <img
                  src={Images.convertable}
                  className="w-full h-full object-cover rounded-[6px] md:rounded-none"
                  alt=""
                />
                <h1 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-white font-Sallomae font-normal text-[48px] md:text-[63px] tracking-[8%] uppercase">
                  convertible
                </h1>
              </Link>
            </div>
          </div>
        </div>
        <Link className="flex mx-auto w-fit mt-[30px]">
          <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] py-[15px] !md:py-[20px] px-[70px] w-auto md:w-[182px] justify-center !font-Mont font-semibold text-[14px] md:text-[16px]">
            See More
          </Button>
        </Link>
      </section>
    </div>
  );
}

export default OurCars;
