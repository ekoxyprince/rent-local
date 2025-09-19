import { Images } from "@/assets/Images";
import Button from "@/components/ui/Button";
import WhyUs from "@/components/WhyUs";
import { Link } from "react-router-dom";
import Gallery from "./Gallery";
import OurCars from "@/components/OurCars";

function About() {
  return (
    <div className="car-rental !bg-white">
      <section
        style={{ backgroundImage: `url(${Images.aboutBG})` }}
        className="flex flex-col items-center banner pt-[180px] md:pt-[206.68px] bg-center bg-cover pb-[150px] md:pb-[84px]"
      >
        <h1 className="mx-auto mb-[20px] max-w-[674px] w-full text-center font-normal font-Pin text-[30px] md:text-[45px] leading-[100%] uppercase text-[#FFE600]">
          ABOUT <span className="text-white">US</span>
        </h1>
        <Link to="/car-rental">
          <Button className="bg-[#409D27] text-white w-[143px] justify-center px-[30px] py-[9px] rounded-[30px] text-[16px] font-Mont flex md:py-[15px] font-normal md:font-semibold">
            Rent Car
          </Button>
        </Link>
      </section>
      <div>
        <div className="car-make w-full px-[25px] lg:px-[60px] py-[76px] relative overflow-hidden">
          <img
            src={Images.yellowFlower}
            className="absolute left-[-10px] lg:block hidden top-[-95px] w-[350px]"
            alt=""
          />
          <img
            src={Images.greenFlower}
            className="absolute right-[-10px] lg:block hidden top-[-95px] w-[350px]"
            alt=""
          />
          <div className="mx-auto mt-[20px] md:mt-[20px]">
            <section className="">
              <div className="flex flex-col justify-center items-center gap-[16px]">
                <img src={Images.treeIcon} alt="" />
                <p className="text-center text-[#D90000]  mx-auto font-Mont uppercase font-medium text-[16px]">
                  OUR MOTIVE
                </p>
                <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full max-w-[212px] xs:w-[80%] md:text-[40px] text-[#409D27] leading-[114.9%] ">
                  Vision and <span className="text-[#965A3E]">mission</span>
                </h1>
              </div>
              <div className="relative h-fit mt-[100px] md:mt-[200px] lg:mt-[310px]">
                <img
                  src={Images.flowers2}
                  alt=""
                  className="absolute rotate-180 scale-x-[-1] w-[444px] md:w-[650px] lg:w-auto top-[-5%] md:top-[-20%] lg:top-[-33%] left-[50%] translate-x-[-50%]"
                />
                <div className="w-full h-fit lg:h-[788px] relative rounded-[6px] md:rounded-none overflow-hidden">
                  <div className="top w-full h-[55%] flex md:flex-row flex-col ">
                    <div className="left w-full md:order-1 order-2 rounded-[6px] md:rounded-none md:w-[50%] bg-[#C2E2B9] h-fit md:h-full py-[30px] px-[25px] md:px-[35px]">
                      <h1 className="font-Sallomae text-[#409D27] mb-[15px] font-normal text-[30px] md:text-[40px] uppercase text-center">
                        EXPLORE OUR FINEST COLLECTION
                      </h1>
                      <p className="md:text-center text-[13.5px] md:text-[14px] font-Mont leading-[188%]">
                        To empower Hawaii’s local car owners and entrepreneurs
                        by creating a platform that connects them with travelers
                        and residents in need of safe, convenient, and authentic
                        rental experiences—while keeping money in the islands
                        and not in corporate pockets. To become Hawaii’s go-to
                        name in local car rentals, known for bringing travelers
                        and residents together through a spirit of aloha,
                        authenticity, and community support. To empower Hawaii’s
                        local car owners and entrepreneurs by creating a
                        platform that connects them with travelers and residents
                        in need of safe, convenient, and authentic rental
                        experiences—while keeping money in the islands and not
                        in corporate pockets. To become Hawaii’s go-to name in
                        local car rentals, known for bringing travelers and
                        residents together through a spirit of aloha,
                        authenticity, and community support.
                      </p>
                    </div>
                    <div className="right w-full md:w-[50%] md:order-2 order-1 h-full">
                      <img
                        src={Images.moana}
                        className="w-full h-full object-cover"
                        alt=""
                      />
                    </div>
                  </div>
                  <div className="bottom w-full md:mt-auto mt-[10px] h-fit md:h-[45%] grid grid-cols-1 md:gap-0 gap-[11px] md:grid-cols-3 rounded-[6px] md:rounded-none overflow-hidden">
                    <Link
                      to="/car-rental/jeep"
                      className="each h-[265px] md:h-auto relative"
                    >
                      <img
                        src={Images.jeep}
                        className="w-full h-full object-cover rounded-[6px] md:rounded-none"
                        alt=""
                      />
                      <h1 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-white font-Sallomae font-normal text-[48px] md:text-[63px] tracking-[8%] uppercase">
                        jeep
                      </h1>
                    </Link>
                    <Link
                      to="/car-rental/bronco"
                      className="each h-[265px] md:h-auto relative"
                    >
                      <img
                        src={Images.bronco}
                        className="w-full h-full object-cover rounded-[6px] md:rounded-none"
                        alt=""
                      />
                      <h1 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-white font-Sallomae font-normal text-[48px] md:text-[63px] tracking-[8%] uppercase">
                        bronco
                      </h1>
                    </Link>
                    <Link
                      to="/car-rental/convertable"
                      className="each h-[265px] md:h-auto relative"
                    >
                      <img
                        src={Images.convertable}
                        className="w-full h-full object-cover rounded-[6px] md:rounded-none"
                        alt=""
                      />
                      <h1 className="absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%] text-white font-Sallomae font-normal text-[48px] md:text-[63px] tracking-[8%] uppercase">
                        convertible
                      </h1>
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
        <WhyUs />
        <Gallery />
      </div>
    </div>
  );
}

export default About;
