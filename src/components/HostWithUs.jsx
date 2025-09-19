import { Images } from "@/assets/Images";
import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import WhyUs from "./WhyUs";
import WhyUs2 from "./WhyUs2";
import CarFlyer from "./CarFlyer";

function HostWithUs() {
  const content = [
    {
      icon: Images.IC1,
      heading: "QUANTITY OF FLEET",
      disc: "10 or more vehicles in your fleet",
    },
    {
      icon: Images.IC2,
      heading: "EXTERNAL RATING",
      disc: "5-star average rating on Turo, HyreCar, or other platforms",
    },
    {
      icon: Images.IC3,
      heading: "PAST EXPERIENCE",
      disc: "Experienced in delivering safe, clean, reliable vehicles",
    },
    {
      icon: Images.IC4,
      heading: "LOCATION",
      disc: "Based in Hawaii (or planning to expand here soon)",
    },
    {
      icon: Images.IC5,
      heading: "COMMINITY VALUES",
      disc: "Committed to customer service, and the spirit of aloha",
    },
  ];
  return (
    <div className="mb-[100px]">
      <div
        className="top w-full bg-cover bg-center py-[20px] md:py-[30px] pb-[50px] md:pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>
      <div className="mt-[50px] mb-[0px] md:mb-[100px]">
        <div className="top px-[25px] md:px-[60px]">
          <h1 className="font-Pin md:max-w-[426px] w-full text-center mx-auto text-[30px] md:text-[40px] font-normal mb-[10px] md:mb-[20px] text-[#965A3E] uppercase">
            Host with <span className="text-[#409D27]">Rent Local</span>
          </h1>
          <p className="text-center w-full md:max-w-[900px] mx-auto font-Mont text-[14px] md:text-[16px] whitespace-pre-line leading-[30px] capitalize">
            Own a Fleet? Earn More. Support Local. <br />
            <br className="md:block hidden" />
            Are you an experienced fleet owner tired of the rising fees and
            shrinking payouts on the big platforms? At Rent Local, we’re
            building something different — a community-powered car-sharing
            platform where local entrepreneurs like you can earn more, keep
            more, and be a part of something bigger.
            <br /> <br className="md:block hidden" /> We’re looking for
            seasoned, 5-star hosts with 10+ vehicles who want a better way to
            run their fleet and support the local community at the same time.
          </p>
          <Link
            to="/host-with-us/apply-host"
            className="flex mt-[24px] mx-auto w-fit"
          >
            <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] py-[12px] md:!py-[15px] px-[20px] w-[182px] justify-center !font-Mont font-semibold text-[16px]">
              Apply Now
            </Button>
          </Link>
        </div>
        <div className="mt-[50px] md:mt-[100px] mb-[20px] md:mb-[100px]">
          <div className="flex flex-col justify-center items-center gap-[5px] md:gap-[16px] mb-[30px]">
            <img src={Images.treeIcon} alt="" />
            <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full max-w-[235px] xs:w-[80%] md:text-[40px] text-[#409D27] leading-[114.9%] ">
              WHO WE ARE <span className="text-[#965A3E]">LOOKING FOR</span>
            </h1>
          </div>
          <div className="lg:max-w-[80%] px-[25px] w-full looking-for mx-auto flex lg:flex-row flex-col gap-[30px] items-center ">
            <div className="left order-2 w-full lg:w-auto flex flex-col gap-[20px] md:gap-[20px]">
              {content.map((item, index) => {
                return (
                  <div
                    className="cardy p-[18px] flex gap-[25px] items-center"
                    key={index}
                  >
                    <div className="ic p-[10px] md:p-[12px] md:w-[46px] w-[35px] md:h-[44px] h-[33px] rounded-[7px] bg-[#409D27] flex justify-center items-center">
                      <img
                        src={item.icon}
                        className="w-[19px] md:w-auto"
                        alt=""
                      />
                    </div>
                    <div className="flex flex-col md:gap-[4px]">
                      {" "}
                      <h1 className="font-Sallomae font-normal text-[#409D27] text-[26px] md:text-[27px]">
                        {item.heading}
                      </h1>
                      <p className="font-Mont font-normal text-black text-[12px] md:text-[14.4px]">
                        {item.disc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="lg:w-[50%] lg:order-2 w-full h-[219px] md:h-[590px] rounded-[15px] md:rounded-[20px] overflow-hidden">
              <img
                src={Images.mon}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="w-full overflow-hidden mt-[80px] md:mt-0">
          <div className="w-[1739px] lg:w-full">
            <img className=" " src={Images.patternYellow} alt="" />
          </div>
        </div>
      </div>
      <WhyUs2 />
      <CarFlyer />
    </div>
  );
}

export default HostWithUs;
