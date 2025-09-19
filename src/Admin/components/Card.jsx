import { TbManualGearbox } from "react-icons/tb";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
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

function Card({ icon, title, image, price, URL }) {
  return (
    <div className="flex flex-col rounded-[24px] md:rounded-[29px] rental-car zezz border-small !border-gold !bg-[#1F2937]">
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
            <img className="w-full h-full object-cover " src={image} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full object-cover " src={image} alt="" />
          </SwiperSlide>
          <SwiperSlide>
            <img className="w-full h-full object-cover " src={image} alt="" />
          </SwiperSlide>
        </Swiper>
      </div>
      <div className="bottom py-[15px] md:p-[20px] px-[10px] md:py-[20px] md:px-[15px] pt-[20px] md:pt-[15px] ">
        <Link to={URL}>
          <h1 className="font-Pin font-normal text-white mb-[7px] md:mb-[10px] text-[22px] md:text-[24.79px] line-clamp-1">
            {title}
          </h1>
        </Link>
        <p className="mb-[13px] font-Pin font-normal text-[25px] md:text-[30px] text-white">
          {price}
          <span className="text-white text-[11px] md:text-[14px]">/day</span>
        </p>
        <div className="flex gap-2 mb-[20px] justify-between items-center bg-[#e0e0e0] py-[8px] px-[10px] md:px-[16px] rounded-[16px]">
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-pri text-[12px] md:text-[14px]">
            <IoSpeedometerOutline className="text-[15px] md:text-[20px] text-pri" />
            4,000
          </p>
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-pri text-[12px] md:text-[14px]">
            <TbManualGearbox className="text-[15px] md:text-[20px] text-pri" />
            Auto
          </p>
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-pri text-[12px] md:text-[14px]">
            <TbUsers className="text-[15px] md:text-[20px] text-pri" />2 Person
          </p>
          <p className="flex flex-col items-center gap-1 font-Mont font-medium text-pri text-[12px] md:text-[14px]">
            <RiGasStationLine className="text-[15px] md:text-[20px] text-pri" />
            Gasoline
          </p>
        </div>
        <Button className=" w-full font-Mont text-[16px] md:text-[20px] font-semibold text-gold border border-gold rounded-[32px] hover:text-pri hover:bg-gold py-[10px]">
          <Link to={URL}>View Details</Link>
        </Button>
      </div>
    </div>
  );
}

export default Card;
