import React from "react";
import FeatureCard from "./FeatureCard";
import { Images } from "@/assets/Images";
function WhyUs2() {
  const heading = [
    "Higher Payouts",
    "Tailored Support",
    " Exclusive Opportunities",
    "Local Loyalty",
    "Flexibility",
  ];
  const paragraph = [
    "Keep more of your earnings with lower platform fees.",
    "Dedicated relationship managers who actually understand your business.",
    "Promotions, partnerships, and referral programs only for Rent Local hosts.",
    "Travelers who rent with us choose to support local entrepreneurs like you.",
    "You stay in control of your fleet and your operations.",
  ];
  return (
    <div className="mx-auto mt-[49.68px] md:mt-[100px] why-us relative overflow-X-hidden">
      <img
        src={Images.yellowTree}
        className="absolute md:block hidden right-0 w-[181px] top-[-55px]"
        alt=""
      />
      <section className="2xl:px-[100px] px-[25px] md:px-[60px] pb-[100px]">
        <div className="flex flex-col justify-center items-center gap-[8px] md:gap-[16px]">
          <img src={Images.treeIcon2} className="md:w-auto w-[94px]" alt="" />
          <p className="text-center text-[#D90000]  mx-auto font-Mont uppercase font-medium text-[14px] md:text-[16px]">
            why choose us
          </p>
          <h1 className="uppercase heading font-Pin text-center font-normal text-[26.34px] mx-auto  md:w-full md:max-w-[600px] md:text-[40px] text-[#409D27] leading-[130%] md:leading-[114.9%] ">
            ADVENTURE Car <span className="text-[#965A3E]">Rentals</span>
            in HAWAII{" "}
          </h1>
        </div>
        <div className=" w-full lg:flex-row h-fit lg:h-[473px] items-center flex-col flex justify-between gap-4 mt-[20px] md:mt-[40px]">
          <div className="left w-full lg:w-[30%] flex flex-col !gap-[50px] h-full justify-between py-[43px]">
            <FeatureCard
              className="mb-[25px] md:mb-[45px]"
              icon={<img src={Images.whyIcon1} className="md:w-[55px]" />}
              heading={heading[0]}
              paragraph={paragraph[0]}
            />
            <FeatureCard
              icon={<img src={Images.whyIcon2} className="md:w-[65px]" />}
              heading={heading[1]}
              paragraph={paragraph[1]}
            />
            <FeatureCard
              icon={<img src={Images.whyIcon2} className="md:w-[65px]" />}
              heading={heading[2]}
              paragraph={paragraph[2]}
            />
          </div>
          <div className="center flex justify-center">
            <img
              src={Images.jeep2}
              className="w-full carly md:w-[700px]"
              alt=""
            />
          </div>
          <div className="right w-full lg:w-[30%] flex flex-col h-full gap-[30px] md:gap-[150px] py-[43px]">
            <FeatureCard
              className="mb-[25px] md:mb-[45px] lg:flex-row-reverse lg:text-right"
              icon={<img src={Images.whyIcon3} className="md:w-[65px]" />}
              heading={heading[3]}
              paragraph={paragraph[3]}
            />
            <FeatureCard
              className="lg:flex-row-reverse lg:text-right"
              icon={<img src={Images.whyIcon4} className="md:w-[65px]" />}
              heading={heading[4]}
              paragraph={paragraph[4]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

export default WhyUs2;
