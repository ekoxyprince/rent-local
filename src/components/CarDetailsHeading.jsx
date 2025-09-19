import { IoMdStar } from "react-icons/io";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";


function CarDetailsHeading({children, Data, hidden}) {
  const {title, make, cylinder, speed, rating} = Data;
  console.log(title)
  return (
    <div className="details mb-[25px] lg:flex-row flex-col flex gap-[15px] lg:gap-3 justify-between lg:items-center">
      <div>
        <h1 className=" font-outfit text-[25px] md:text-[30px] font-semibold mb-[5px] ">
          {title}
        </h1>
        <div className={`font-Cabin ${hidden} text-black text-[13px] md:text-[16px] flex-wrap flex gap-[15px] md:gap-[17px] items-center`}>
          <p>{make}</p>
          <div className="line w-[2px] h-[16px] bg-black/50"></div>
          <p>{cylinder}</p>
          <div className="line w-[2px] h-[16px] bg-black/50"></div>
          <p>{speed}</p>
          <div className="line w-[2px] h-[16px] bg-black/50"></div>
          <p
            className={`text-[#727272] text-[11px] md:text-[13px] flex items-center gap-1 ${hidden}`}
          >
            {" "}
            <div className={`flex `}>
              <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
              <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
              <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
              <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
              <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
            </div>{" "}
            <span>({rating} REVIEWS)</span>
          </p>
        </div>
      </div>
      <div className="flex items-center flex-wrap gap-3 md:gap-5">
        {children}
      </div>
    </div>
  );
}

export default CarDetailsHeading