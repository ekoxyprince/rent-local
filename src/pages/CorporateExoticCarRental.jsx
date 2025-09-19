import Banner from "@/components/Banner";
import RentalForm from "@/components/RentalForm";
import { Link } from "react-router-dom";
import React from "react";
import { DatePicker } from "@nextui-org/react";
import Button from "@/components/ui/Button";
import { IoIosArrowRoundForward } from "react-icons/io";
import FeaturesHold from "@/components/FeaturesHold";
import Flyer from "@/components/Flyer";
import Each from "@/components/Each";
import CarCustomerFeedback from "@/components/CarCustomerFeedback";
import CarDetailsFaq from "@/components/CarDetailsFaq";
import RentalServices from "@/components/RentalServices";
import { CorporateData } from "@/Datas";

function CorporateExoticCarRental() {
  const {
    flyerData,
    featuresData,
    contentData,
    head,
    accData,
    title,
    para,
    paras,
    Review,
  } = CorporateData;

  return (
    <div className="pt-[50px] md:pt-[80px] lg:pt-[100px] cop cop1">
      <Banner>
        <div className="content pt-[40px] z-[5] flex relative flex-col items-center">
          <h1 className=" font-Cabin md:font-extrabold text-center text-white text-[25px] font-semibold md:text-[40px]">
            CORPORATE EXOTIC CAR RENTALS
          </h1>
          <div className="line w-[70px] md:w-[200px] h-[2px] bg-white mt-2"></div>
          <div className="line w-[50px] md:w-[150px] h-[2px] bg-white mt-2"></div>
          <div className="breadcrumbs font-syne mt-[10px]">
            <ul className=" text-white">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className="">Corporate Exotic Car Rentals</li>
            </ul>
          </div>
        </div>
        <div className="2xl:max-w-[1440px] car-rental-form-hold rounded-md md:rounded-[16px] h-fit relative z-[5] mt-[30px] md:mt-[50px] md:max-w-[95%] xl:max-w-[75%] w-full mx-auto  py-[20px] px-[15px] md:px-[24px] md:py-[30px]">
          <RentalForm>
            <div className="flex justify-between w-full flex-wrap items-end md:flex-nowrap md:mb-0 gap-4">
              <DatePicker
                label={"Pickup Date"}
                className="w-full md:max-w-[284px] font-Cabin uppercase datty"
                labelPlacement="outside"
              />
              <DatePicker
                label={"Return Date"}
                className="w-full md:max-w-[284px] font-Cabin uppercase datty"
                labelPlacement="outside"
              />
              <Button className="buts flex items-center gap-2 bg-black rounded-md md:rounded-large text-white w-full justify-center md:w-fit">
                Check Availability
                <IoIosArrowRoundForward className="text-[15px] md:text-[22px]" />
              </Button>
            </div>
          </RentalForm>
        </div>
      </Banner>
      <FeaturesHold Data={featuresData} />
      <Flyer Data={flyerData} />
      <Each Data={contentData} />
      <CarCustomerFeedback Data={Review} heading={head} para={paras} />
      <CarDetailsFaq title={title} para={para} accData={accData} />
      <RentalServices
        title={"Other Exotic Car Rental Services"}
        para={
          "RentLocals provides the best exotic car rental services for both people and businesses"
        }
      />
    </div>
  );
}

export default CorporateExoticCarRental;
