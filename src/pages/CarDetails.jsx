import { IoMdStar } from "react-icons/io";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
import CarDescription from "@/components/CarDescription";
import CarDetailsHeading from "@/components/CarDetailsHeading";
import CarCustomerFeedback from "@/components/CarCustomerFeedback";
import FreeShuttle from "@/components/FreeShuttle";
import CarDetailsFaq from "@/components/CarDetailsFaq";
import MoreFleet from "@/components/MoreFleet";
import Preview from "@/components/Preview";
import { TbManualGearbox } from "react-icons/tb";
import { TbUsers } from "react-icons/tb";
import { RiGasStationLine } from "react-icons/ri";
import { IoSpeedometerOutline } from "react-icons/io5";
import RequireHold from "@/components/RequireHold";
import { Images } from "@/assets/Images";
import CarCard from "@/components/ui/CarCard";
import CarRentalHuston from "@/components/CarRentalMiami";
import useFetch from "@/hooks/useFetch";
import { useSearchParams } from "react-router-dom";
function CarDetails() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { data: cars } = useFetch(`/api/other_cars?id=${id}`, `cars-${id}`);
  const { data: car } = useFetch(`/api/car/${id}`, `car-${id}`);
  return (
    <div className="car-details">
      <div
        className="top w-full bg-cover bg-center py-[20px] md:py-[30px] pb-[50px] md:pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>
      <div className="px-[25px] md:px-[60px] mx-auto 3xl:px-0 2xl:max-w-[1440px] mt-[30px] md:mt-[50px]">
        <h1 className="font-Pin text-[27px] md:text-[30px] font-normal mb-[20px] text-[#409D27]">
          Car <span className="text-[#965A3E]">Description</span>
        </h1>
        <div className="flex xl:flex-row flex-col gap-[49px] xl:gap-[22px]">
          <div className="xl:w-[65%] w-full">
            <Preview>
              {car?.images.map((data, index) => {
                return (
                  <div key={index} className="w-full">
                    <img
                      className="w-full h-full object-cover"
                      src={data.url}
                    />
                  </div>
                );
              })}
            </Preview>
          </div>
          <div className="w-full border-[1.24px] border-[#409D27] rounded-[10px] p-[20px] md:p-[30px] h-fit">
            <div className="bottom">
              <div className="flex gap-[10px] w-full items-center mb-[7px] md:mb-[20px]">
                <img src={Images.keyIC} alt="" className="w-[24px] md:w-auto" />
                <h1 className="font-Pin font-normal text-[#965A3E] text-[21px] md:text-[24.79px] line-clamp-1">
                  {car?.name}
                </h1>
              </div>
              <div className="flex items-center gap-[10px] mb-[20px]">
                <img
                  src={car?.images[0].url}
                  alt=""
                  className="w-[22px] md:w-auto"
                />
                <p className="font-Pin font-normal text-[24px] md:text-[30px] text-[#965A3E]">
                  ${car?.price}
                  <span className="text-[#965A3E80] text-[12px] md:text-[14px]">
                    /day
                  </span>
                </p>
              </div>
              <div className="flex gap-2 mb-[23px] justify-between items-center bg-[#965A3E0D] py-[15px] px-[15px] md:px-[20px] rounded-[16px]">
                <div className=" flex flex-col gap-[25px] md:gap-[40px]">
                  <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
                    <IoSpeedometerOutline className="text-[15px] md:text-[24.79px] text-[#965A3E]" />
                    {car?.tripMile}
                  </p>
                  <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
                    <TbUsers className="text-[15px] md:text-[24.79px] text-[#965A3E]" />
                    {car?.person} Person
                  </p>
                </div>
                <div className=" flex flex-col gap-[25px] md:gap-[40px]">
                  <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
                    <TbManualGearbox className="text-[15px] md:text-[24.79px] text-[#965A3E] capitalize" />
                    {car?.transmision == "automatic"
                      ? "Auto"
                      : car?.transmision}
                  </p>
                  <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
                    <RiGasStationLine className="text-[15px] md:text-[24.79px] text-[#965A3E] capitalize" />
                    {car?.fuel}
                  </p>
                </div>
              </div>
              <p className="flex gap-[5px] items-center font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px] mb-[30px]">
                <img src={Images.clockIC} alt="" />
                24/7 Rental Delivery and Pickup
              </p>
              <Button className=" w-full font-Mont text-[15px] md:text-[20px] font-semibold text-[white] bg-[#409D27] rounded-[32px]">
                <Link to={`/car-rental/booking?id=${id}`}>Rent Now</Link>
              </Button>
            </div>
          </div>
        </div>
        <section className=" 2xl:max-w-[1440px] mx-auto mb-[15px] mt-[50px] md:mt-[100px]">
          <div className="flex flex-col justify-center items-center gap-[10px]">
            <img src={Images.treeIcon} alt="" />
            <h1 className="uppercase heading font-Pin text-center font-normal text-[27px] mx-auto md:w-full xs:w-[80%] md:text-[40px] text-[#409D27]">
              You May <span className="text-[#965A3E]">Also Like</span>
            </h1>
          </div>
        </section>
        <div className="rental-hold gap-[20px] md:!gap-[35px] mb-[50px] md:mb-[100px]">
          {cars?.map((car, index) => {
            return (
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
            );
          })}
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <div className="w-[1739px] lg:w-full">
          <img src={Images.patternYellow} alt="" />
        </div>
      </div>
      <CarRentalHuston />
    </div>
  );
}

export default CarDetails;
