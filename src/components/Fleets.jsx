import React from "react";
import Card from "./ui/Card";
import car1 from "@/assets/images/lambo1.webp";
import car2 from "@/assets/images/mc1.webp";
import car3 from "@/assets/images/bently1.webp";
import car4 from "@/assets/images/bently2.webp";
import car5 from "@/assets/images/lambo3.webp";
import car6 from "@/assets/images/r&r.webp";
import brandLogo1 from "@/assets/images/lambo-logo.png";
import brandLogo2 from "@/assets/images/bently-logo.png";
import brandLogo3 from "@/assets/images/mclarenlogo.png";
import brandLogo4 from "@/assets/images/r&r-logo.png";
import Button from "./ui/Button";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

function Fleets() {
  const CarsData = [
    {
      brandIcon: brandLogo1,
      carImage: car1,
      carName: "Lamborghini Urus",
      price: "$1,499",
      URL: "",
    },
    {
      brandIcon: brandLogo3,
      carImage: car2,
      carName: "McLaren 570S",
      price: "$1,599",
      URL: "",
    },
    {
      brandIcon: brandLogo2,
      carImage: car3,
      carName: "Bentley Continental GT ",
      price: "$849",
      URL: "",
    },
    {
      brandIcon: brandLogo2,
      carImage: car4,
      carName: "Bentley Bentayga",
      price: "$1,299",
      URL: "",
    },
    {
      brandIcon: brandLogo1,
      carImage: car5,
      carName: "Lamborghini Huracan Coupe",
      price: "$1,599",
      URL: "",
    },
    {
      brandIcon: brandLogo4,
      carImage: car6,
      carName: "Rolls Royce Ghost",
      price: "$1,599",
      URL: "",
    },
  ];
  return (
    <div className="fleets 2xl:max-w-[1440px] mx-auto mt-[50px] md:mt-[80px]">
      <section className="px-[25px] md:px-[60px] 2xl:p-0">
        <h1 className="font-Cabin text-center font-bold text-headingFs md:text-[42px] text-[#020202]">
          Our Vehicle Fleet
        </h1>
        <p className="text-center text-black opacity-[80%] w-full max-w-[600px] mx-auto font-syne mt-[5px] text-paragraphfs md:text-[17px]">
          Driving your dreams to reality with an exquisite fleet of versatile
          vehicles for unforgettable journeys.
        </p>
        <div className="fleet mt-[20px] md:mt-[40px] gap-y-[20px] md:gap-y-[40px]">
          {CarsData.map((car, index) => {
            return (
              <Card
                icon={car.brandIcon}
                title={car.carName}
                price={car.price}
                image={car.carImage}
                URL={car.URL}
                key={index}
              />
            );
          })}
        </div>
        <Link className="flex mx-auto w-fit mt-[30px] md:mt-[50px] mb-[50px] md:mb-[100px]">
          <Button className=" bg-sec text-white flex items-center gap-2 rounded-[64px] py-[16px] px-[70px]">
            View Full Car Fleet <FaArrowRight />
          </Button>
        </Link>
      </section>
    </div>
  );
}

export default Fleets;
