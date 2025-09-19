import CarMakeCard from "./ui/CarMakeCard";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { Images } from "@/assets/Images";
import useFetch from "@/hooks/useFetch";

function CarMake() {
  const { data } = useFetch("/api/brand", "brands");
  return (
    <div>
      <div className="car-make w-full px-[25px] lg:px-[60px] py-[50px] mt-[230px] md:mt-auto lg:py-[76px] relative overflow-hidden">
        <div className="lg:block hidden">
          <img
            src={Images.yellowFlower}
            className="absolute left-[-10px] top-[-95px] w-[350px]"
            alt=""
          />
          <img
            src={Images.greenFlower}
            className="absolute right-[-10px] top-[-95px] w-[350px]"
            alt=""
          />
        </div>
        <section className=" 2xl:max-w-[1440px] mx-auto">
          <div className="flex flex-col justify-center items-center gap-[10px]">
            <img src={Images.treeIcon} alt="" />
            <h1 className="uppercase heading font-Pin text-center font-normal mx-auto md:w-full xs:w-full md:text-[40px] text-[#409D27] text-[26px]">
              Rent by <span className="text-[#965A3E]">Brand</span>
            </h1>
          </div>
          <div className="car-holderz mt-[20px] md:mt-[50px] gap-[20px] !md:gap-y-[35px] !md:gap-x-[35px]">
            {data?.map((car, index) => {
              return (
                <CarMakeCard
                  URL={`/car-rental?brand=${car._id}&brandName=${car.name}`}
                  key={car._id}
                  logo={car.image}
                  title={car.name}
                />
              );
            })}
          </div>
        </section>
      </div>
      <div className="w-full overflow-hidden">
        <div className="w-[1739px] lg:w-full">
          <img className=" " src={Images.patternGreen} alt="" />
        </div>
      </div>
    </div>
  );
}

export default CarMake;
