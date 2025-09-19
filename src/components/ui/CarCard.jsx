import { TbManualGearbox } from "react-icons/tb";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
import test from "@/assets/images/test.png";
import { TbUsers } from "react-icons/tb";
import { RiGasStationLine } from "react-icons/ri";
import { IoSpeedometerOutline } from "react-icons/io5";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

// import required modules
import { Pagination } from "swiper/modules";

function CarCard({
  icon,
  title,
  image,
  price,
  URL,
  images,
  transmission,
  tripMile,
  person,
  fuel,
}) {
  return (
    <div className="flex flex-col rounded-[24px] md:rounded-[29px] rental-car border-small">
      <div className="top h-[284px] md:min-h-[260px] overflow-hidden rounded-[19px] md:rounded-[22px] w-full">
        <Swiper
          spaceBetween={0}
          autoplay={true}
          speed={100}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination]}
          className="mySwiper w-full h-[284px]"
        >
          <SwiperSlide>
            <img
              className="w-full h-full object-cover "
              src={images[1]?.url || image}
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              className="w-full h-full object-cover "
              src={images[2]?.url || image}
              alt=""
            />
          </SwiperSlide>
          <SwiperSlide>
            <img
              className="w-full h-full object-cover "
              src={images[3]?.url || image}
              alt=""
            />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="bottom py-[15px] md:p-[20px] px-[10px] md:py-[20px] md:px-[15px] pt-[20px] md:pt-[5px] ">
        <Link to={URL}>
          <h1 className="font-Pin font-normal text-[#965A3E] mb-[7px] md:mb-[10px] text-[22px] md:text-[24.79px] line-clamp-1">
            {title}
          </h1>
        </Link>
        <p className="mb-[13px] font-Pin font-normal text-[25px] md:text-[30px] text-[#965A3E]">
          {price}
          <span className="text-[#965A3E80] text-[11px] md:text-[14px]">
            /day
          </span>
        </p>
        <div className="flex gap-2 mb-[20px] justify-between items-center bg-[#965A3E0D] py-[8px] px-[10px] md:px-[16px] rounded-[16px]">
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
            <IoSpeedometerOutline className="text-[15px] md:text-[20px] text-[#965A3E]" />
            {tripMile}
          </p>
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
            <TbManualGearbox className="text-[15px] md:text-[20px] text-[#965A3E]" />
            {transmission}
          </p>
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
            <TbUsers className="text-[15px] md:text-[20px] text-[#965A3E]" />
            {person}
            Person
          </p>
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-[#965A3E] text-[12px] md:text-[14px]">
            <RiGasStationLine className="text-[15px] md:text-[20px] text-[#965A3E]" />
            {fuel}
          </p>
        </div>
        <Button className=" w-full font-Mont text-[16px] md:text-[20px] font-semibold text-[#409D27] border border-[#409D27] rounded-[32px] hover:text-white hover:bg-[#409D27] py-[10px]">
          <Link to={URL}>Rent Now</Link>
        </Button>
      </div>
    </div>
  );
}

export default CarCard;
