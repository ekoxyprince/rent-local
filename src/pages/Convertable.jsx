import React from "react";
import CarCard from "@/components/ui/CarCard";
import { Images } from "@/assets/Images";
import Filter from "@/components/Filter";
import CarRentalMiami from "@/components/CarRentalMiami";
import useFetch from "@/hooks/useFetch";
import { useState, useEffect } from "react";

function Convertable() {
  const [url, setUrl] = useState(`/api/cars?category=convertible`);
  const { data: carsData, refetch } = useFetch(url, "cars-convertible");
  const [cars, setCars] = useState([]);
  useEffect(() => {
    setCars(carsData);
  }, [carsData]);
  useEffect(() => {
    refetch();
  }, [url]);
  const filterFn = (field, value) => {
    let searchParams = "";
    if (url.includes("=")) {
      const urlObj = new URL(`https://xyz.t` + url);
      const params = new URLSearchParams(urlObj.search);
      const paramsObj = {};
      for (const [key, value] of params.entries()) {
        paramsObj[key] = value;
      }
      const obj = { ...paramsObj, [field]: value };
      searchParams = new URLSearchParams(obj);
    } else {
      const obj = { [field]: value };
      searchParams = new URLSearchParams(obj);
    }
    setUrl((prev) => `/api/cars?`.concat(searchParams.toString()));
  };
  return (
    <div className="car-rental !bg-white">
      <section
        style={{ backgroundImage: `url(${Images.convertBG})` }}
        className="flex flex-col items-center banner px-[25px] h-[571px] md:h-auto mb-[150px] md:mb-auto pt-[217px] md:pt-[206.68px] bg-center bg-cover"
      >
        <h1 className="mx-auto max-w-[774px] w-full text-center font-normal mb-[50px] font-Pin text-[30px] md:text-[45px]  leading-[100%] uppercase text-white">
          EXPLORE OUR CONVERTIBLE FLEET.{" "}
          <span className="text-[#FFE600]">CHOOSE YOUR DREAM CAR</span>
        </h1>
        <div className="w-full max-w-[916px] mx-auto mb-[63px]">
          <div className="car-rental-form-hold rounded-md md:rounded-[16px] h-fit md:max-w-[95%] xl:max-w-[95%] w-full mx-auto  py-[20px] px-[15px] md:px-[24px] md:py-[28px]">
            <Filter filterFn={filterFn} />
          </div>
        </div>
      </section>
      <div>
        <div className=" w-full px-[25px] md:px-[100px] py-[76px] relative overflow-hidden">
          <img
            src={Images.yellowFlower}
            className="absolute left-[-10px] lg:block hidden top-[-110px] w-[350px]"
            alt=""
          />
          <img
            src={Images.greenFlower}
            className="absolute right-[-10px] lg:block hidden top-[-110px] w-[350px]"
            alt=""
          />
          <section className=" 2xl:max-w-[1440px] mx-auto mb-[15px]">
            <div className="flex flex-col justify-center items-center gap-[10px]">
              <img src={Images.treeIcon} alt="" />
              <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full xs:w-[80%] md:text-[40px] text-[#409D27]">
                Rent <span className="text-[#965A3E]">Local</span>
              </h1>
            </div>
          </section>
          <div className="rental-hold gap-[19px] md:!gap-[35px]">
            {carsData?.map((car, index) => (
              <CarCard
                icon={car.brand.image}
                title={car.name}
                price={car.price}
                image={car.images[0]}
                URL={`/car-rental/car-details?id=${car._id}`}
                key={index}
                images={car.images}
                transmission={
                  car.transmision == "automatic" ? "auto" : car?.transmision
                }
                tripMile={car.tripMile}
                person={car.person}
                fuel={car.fuel}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <div className="w-[1739px] lg:w-full">
          <img src={Images.patternYellow} alt="" />
        </div>
      </div>
      <CarRentalMiami />
    </div>
  );
}

export default Convertable;
