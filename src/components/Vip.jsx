import logo from "@/assets/images/vip-logo.webp";
import  Button  from "@/components/ui/Button";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";
function Vip() {
  return (
    <div className="px-[25px] md:px-[60px] py-[35px] md:py-[100px] 2xl:px-0 bg-[url(./assets/images/vip.webp)] bg-cover bg-center">
      <section className="2xl:max-w-[1440px] mx-auto flex justify-center">
        <div className="content flex flex-col items-center">
          <img className="w-[70px] md:w-auto" src={logo} alt="" />
          <h1 className="font-syne text-headingFs md:text-[45px] mt-[10px] text-center md:mb-[10px] text-white font-semibold">
            MANHATTAN VIP DINING EXPERIENCE
          </h1>
          <p className=" opacity-[97%] text-white font-Cabin text-paragraphfs md:text-[19px]">
            49 W 20th St, Huston, NY 10011
          </p>
          <div className=" flex max-w-[400px] gap-2 md:gap-4 text-white font-syne text-[15px] md:text-[20px] mt-[20px] md:mt-[40px] w-full flex-col text-center items-center">
            <div className="flex max-w-[400px] flex-wrap w-full justify-between">
                <p>Prix Fixe Dinner</p>
                <p>Bottle Of Champagne</p>
            </div>
            <div className="flex max-w-[400px] flex-wrap w-full justify-between ">
                <p>VIP Booth Table</p>
                <p>VIP Parking</p>
            </div>
          </div>
          <Link className="flex mx-auto w-fit mt-[30px] md:mt-[30px]">
          <Button className=" bg-sec text-white flex items-center gap-2 rounded-[64px] py-[16px] px-[70px]">
            CONTACT US <FaArrowRight />
          </Button>
        </Link>
        </div>
      </section>
    </div>
  );
}

export default Vip;
