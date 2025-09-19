import RetiredCard from "@/components/RetiredCard";
import { Link } from "react-router-dom";
import car1 from "@/assets/images/retired2.webp";
import car2 from "@/assets/images/retired3.webp";
import car3 from "@/assets/images/retired.webp";
import car4 from "@/assets/images/retired4.webp";
import car5 from "@/assets/images/retired5.webp";
import car6 from "@/assets/images/retired6.webp";
import brandLogo1 from "@/assets/images/ferrari-logo.png";
import brandLogo2 from "@/assets/images/bmw-logo.png";
import brandLogo3 from "@/assets/images/mclarenlogo.png";
import brandLogo4 from "@/assets/images/r&r-logo.png";
import brandLogo5 from "@/assets/images/audi-logo.png";
import {Pagination} from "@nextui-org/react";
function RetiredCars() {
    const RetiredCarsData = [
        {
          brandIcon: brandLogo5,
          carImage: car1,
          carName: "Audi RS3",
          URL: "/retired-cars/retired-car-details",
        },
        {
          brandIcon: brandLogo2,
          carImage: car2,
          carName: "BMW i8 Coupe",
          URL: "",
        },
        {
          brandIcon: brandLogo5,
          carImage: car3,
          carName: "Audi RS7 ",
          URL: "",
        },
        {
          brandIcon: brandLogo2,
          carImage: car4,
          carName: "BMW M5",
          URL: "",
        },
        {
          brandIcon: brandLogo1,
          carImage: car5,
          carName: "Ferrari California T",
          URL: "",
        },
        {
          brandIcon: brandLogo1,
          carImage: car6,
          carName: "Ferrari 488 Spyder",
          URL: "",
        },
      ];
  return (
    <div className="retired-cars pt-[50px] md:pt-[80px] lg:pt-[100px]">
      <section className="flex flex-col items-center banner bg-fixed bg-[url(./assets/images/rer2.jpg)] py-[80px] md:py-[100px] bg-bottom bg-cover">
        <h1 className=" font-syne font-semibold md:font-bold text-white text-[25px] md:text-[35px]">
        RETIRED CARS
        </h1>
        <div className="line w-[70px] md:w-[200px] h-[2px] bg-white mt-2"></div>
        <div className="line w-[50px] md:w-[150px] h-[2px] bg-white mt-2"></div>
        <div className="breadcrumbs font-syne mt-[10px]">
          <ul className=" text-white">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>Retired Cars</li>
          </ul>
        </div>
      </section>
      <section className="mt-[30px] 2xl:max-w-[1440px] mx-auto md:mt-[60px] lg:mt-[100px] md:px-[60px] px-[25px]">
      <div className="rental-hold mb-[50px]">
          {RetiredCarsData.map((car, index) => {
            return (
              <RetiredCard
                icon={car.brandIcon}
                title={car.carName}
                image={car.carImage}
                URL={car.URL}
                key={index}
              />
            );
          })}
        </div>
        <div className="pagination flex justify-center font-Cabin pb-[100px]">
        <Pagination siblings={3} classNames={{cursor: 'bg-sec z-0', wrapper: '', item: 'bg-white text-[16px]', prev: 'bg-white', next:'bg-white'}} showControls total={5} initialPage={1} />
        </div>
      </section>
    </div>
  );
}

export default RetiredCars;
