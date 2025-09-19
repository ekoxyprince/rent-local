import { TbManualGearbox } from "react-icons/tb";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
import test from "@/assets/images/test.png";
import { TbUsers } from "react-icons/tb";
import { RiGasStationLine } from "react-icons/ri";
import { IoSpeedometerOutline } from "react-icons/io5";


function RetiredCard({ icon, title, image, URL }) {
  return (
    <div className="flex flex-col rounded-[12px] rental-car border-small">
      <div className="top min-h-[230px] md:min-h-[260px]  w-full">
        <div className=" cursor-pointer rounded-[12px] overflow-hidden">
          <img
            className="w-full h-full object-cover hover:scale-[105%] transition-all"
            src={image}
            alt=""
          />
        </div>
      </div>
      <div className="bottom p-[15px] md:p-[24px] py-[20px] pt-[5px] ">
        <Link to={URL}>
          <div className="font-fig font-semibold text-[#666666] mb-[7px] md:mb-[10px] text-[20px] flex items-center gap-2">
            <img
              className="com opacity-[100%] w-[30px] md:w-[40px]"
              src={icon}
              alt=""
            />
            <h1 className=" line-clamp-2">{title}</h1>
          </div>
        </Link>
        <div className="flex gap-2 mb-[20px] mt-[20px] justify-between items-center bg-[#e7e6e6b9] py-[8px] px-[10px] md:px-[16px] rounded-[16px]">
          <p className="flex flex-col items-center gap-1 font-syne font-medium text-black text-[14px]">
            <IoSpeedometerOutline className="text-[15px] md:text-[20px] text-sec" />
            4,000
          </p>
          <p className="flex flex-col items-center gap-1 font-syne font-medium text-black text-[14px]">
            <TbManualGearbox className="text-[15px] md:text-[20px] text-sec" />
            Auto
          </p>
          <p className="flex flex-col items-center gap-1 font-syne font-medium text-black text-[14px]">
            <TbUsers className="text-[15px] md:text-[20px] text-sec" />2 Person
          </p>
          <p className="flex flex-col items-center gap-1 font-syne font-medium text-black text-[14px]">
            <RiGasStationLine className="text-[15px] md:text-[20px] text-sec" />
            Gasoline
          </p>
        </div>
        <Button className=" w-full font-Jost md:font-bold  bg-[gray] rounded-[20px] text-white hover:bg-[#454545] md:py-[7px]">
          <Link className="flex flex-col" to={URL}>
          Retired Car
          <span className="font-Jost font-normal text-[15px]">More Information</span>
          </Link>
        </Button>
      </div>
      
    </div>
  );
}

export default RetiredCard;
