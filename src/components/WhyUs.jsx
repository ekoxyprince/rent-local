
import FeatureCard from "./FeatureCard";
import { Images } from "@/assets/Images";
function WhyUs() {
  const heading = [
    "First class services",
    "no hidden charges",
    "reserve anytime",
    "24/7 support",
  ];
  const paragraph = [
    "Where luxury and aloha come together, creating unreal moments and going beyond what you expect, all with the beauty of Hawai‘i around you.",
    "Bringing you top quality without the big price tag—more value, less cost, all with the aloha spirit in Hawai‘i.",
    "Your adventure starts when you’re ready, reserve a car anytime. Whenever you ready, we got you. Book your ride and go explore.",
    "Solid support when you need it most, keeping you going with confidence and aloha in Hawai‘i.",
  ];
  return (
    <div className="mx-auto mt-[49.68px] md:mt-[100px] why-us relative overflow-X-hidden">
      <img
        src={Images.yellowTree}
        className="absolute md:block hidden right-0 w-[181px] top-[-55px]"
        alt=""
      />
      <section className="2xl:px-[100px] px-[25px] md:px-[60px] pb-[50px] md:pb-[100px]">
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
          <div className="left w-full lg:w-[30%] flex flex-col h-full justify-between py-[24px] md:py-[43px]">
            <FeatureCard
              className="mb-[40px] md:mb-[45px]"
              icon={<img src={Images.whyIcon1} className="w-[65px]" />}
              heading={heading[0]}
              paragraph={paragraph[0]}
            />
            <FeatureCard
              icon={<img src={Images.whyIcon2} className="w-[50px]" />}
              heading={heading[1]}
              paragraph={paragraph[1]}
            />
          </div>
          <div className="center flex justify-center">
            <img
              src={Images.bigCar}
              className="w-full carly md:w-[778px]"
              alt=""
            />
          </div>
          <div className="right w-full lg:w-[30%] flex flex-col h-full justify-between py-[20px] md:py-[43px]">
            <FeatureCard
              className="mb-[40px] md:mb-[45px] lg:flex-row-reverse lg:text-right"
              icon={<img src={Images.whyIcon3} className="w-[65px]" />}
              heading={heading[2]}
              paragraph={paragraph[2]}
            />
            <FeatureCard
              className="lg:flex-row-reverse lg:text-right"
              icon={<img src={Images.whyIcon4} className="w-[65px]" />}
              heading={heading[3]}
              paragraph={paragraph[3]}
            />
          </div>
        </div>
      </section>
      <div className="w-full overflow-hidden">
        <div className="w-[1739px] lg:w-full">
          <img src={Images.patternYellow} alt="" />
        </div>
      </div>
    </div>
  );
}

export default WhyUs;
