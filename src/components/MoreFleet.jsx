import { HiOutlineArrowNarrowRight } from "react-icons/hi";
import { Link } from "react-router-dom";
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
import { FaArrowRight } from "react-icons/fa6";

function MoreFleet() {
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
    <div className='w-full 2xl:max-w-[1440px] 2xl:px-0 mx-auto px-[25px] md:px-[60px] mb-[100px]'>
        <div className="top flex items-center justify-between mb-[30px]">
            <h1 className="font-Cabin text-[25px] md:text-[28px] font-semibold">Other Car Rentals</h1>
            <Link to='/car-rental'><p className="flex gap-3 items-center font-syne text-black text-[13px] md:text-[16px]">View More <HiOutlineArrowNarrowRight /></p></Link>
        </div>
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
    </div>
  )
}

export default MoreFleet