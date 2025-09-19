import carBanner from "@/assets/images/car-banner.png";
import Button from "./ui/Button";
import { Link } from "react-router-dom";

function Ads() {
  return (
    <div className="flex 2xl:max-w-[1440px] mx-auto 2xl:mt-[170px] flex-col items-center justify-center w-full mt-[40px] md:mt-[70px] pb-[60px] md:pb-[100px]">
        <h1 className="px-[25px] text-center font-Cabin text-[25px] sm:text-[30px] md:text-[45px] font-bold max-w-[650px] w-full mx-auto leading-[1.4]">Explore Our Fleet And Rent Your Dream Car Today</h1>
        <Button className="bg-sec text-white mt-[15px] md:mt-[25px] mb-[25px] w-[40%] sm:w-[25%] lg:w-[18%] rounded-md">
            <Link>
                View Our Fleet
            </Link>
        </Button>
      <img src={carBanner} className=" px-[10px] w-[4000px] sm:w-full md:w-[95%]" alt="" />
    </div>
  );
}

export default Ads;
