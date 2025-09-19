import Banner from "@/components/Banner";
import RentalForm from "@/components/RentalForm";
import { Link } from "react-router-dom";
import React from "react";
import { DatePicker } from "@nextui-org/react";
import Button from "@/components/ui/Button";
import { IoIosArrowRoundForward } from "react-icons/io";
import img1 from "@/assets/images/av1.png";
import img2 from "@/assets/images/av2.png";
import img3 from "@/assets/images/av3.png";
import img4 from "@/assets/images/av4.png";
import img5 from "@/assets/images/av5.png";
import img6 from "@/assets/images/av6.png";
import { FaBluetoothB } from "react-icons/fa6";
import { MdCheck } from "react-icons/md";
import { IoCameraOutline } from "react-icons/io5";
import { RiSofaLine } from "react-icons/ri";
import { RiSofaFill } from "react-icons/ri";
import { RiSteeringLine } from "react-icons/ri";
import { PiSteeringWheelFill } from "react-icons/pi";
import { FaCar } from "react-icons/fa";
import { FaDoorOpen } from "react-icons/fa";
import { TbAirConditioning } from "react-icons/tb";
import { GiHeatHaze } from "react-icons/gi";
import AvaliabilityCard from "@/components/AvaliabilityCard";
import { useState } from "react";
import { parseDate } from "@internationalized/date";

function CheckAvaliability() {
  const [value, setValue] = useState(parseDate("2024-04-04"));

  return (
    <div>
      <section className="pt-[50px] md:pt-[80px] lg:pt-[100px] cop cop7">
        <Banner>
          <div className="content pt-[40px] z-[5] flex relative flex-col items-center">
            <h1 className=" font-Cabin md:font-extrabold text-center text-white text-[25px] font-semibold md:text-[40px]">
              Availability Check
            </h1>
            <div className="line w-[70px] md:w-[200px] h-[2px] bg-white mt-2"></div>
            <div className="line w-[50px] md:w-[150px] h-[2px] bg-white mt-2"></div>
            <div className="breadcrumbs font-syne mt-[10px]">
              <ul className=" text-white">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li className="">Check Availability</li>
              </ul>
            </div>
          </div>
          <div className="2xl:max-w-[1440px] car-rental-form-hold rounded-md md:rounded-[16px] h-fit relative z-[5] mt-[30px] md:mt-[50px] md:max-w-[95%] xl:max-w-[75%] w-full mx-auto  py-[20px] px-[15px] md:px-[24px] md:py-[30px]">
            <RentalForm>
              <div className="flex justify-between w-full flex-wrap items-end md:flex-nowrap md:mb-0 gap-4">
                <DatePicker
                  label={"Pickup Date"}
                  className="w-full md:max-w-[284px] font-Cabin uppercase datty"
                  labelPlacement="outside"
                  defaultValue={value}
                />
                <DatePicker
                  label={"Return Date"}
                  className="w-full md:max-w-[284px] font-Cabin uppercase datty"
                  labelPlacement="outside"
                  defaultValue={value}
                />
                <Button className="buts flex items-center gap-2 bg-black rounded-md md:rounded-large text-white w-full justify-center md:w-fit">
                  Check Availability
                  <IoIosArrowRoundForward className="text-[15px] md:text-[22px]" />
                </Button>
              </div>
            </RentalForm>
          </div>
        </Banner>
        <div className="each-holder mb-[50px] md:mb-[100px] 2xl:max-w-[1440px] 2xl:px-0 mx-auto flex flex-col gap-[20px] md:gap-[20px] px-[25px] md:px-[60px]">
          {/* <AvaliabilityCard>
            <div className="left flex xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img1}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  Lamborghini Urus
                </h2>
                <div className="icons flex xl:justify-between md:justify-start justify-between gap-[10px] sm:gap-[50px] xl:gap-[5px] font-syne font-meduim text-[13px] md:text-[15px]">
                  <ul className="flex flex-col gap-[10px] md:gap-[12px]">
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaBluetoothB />
                      </i>{" "}
                      Bluetooth
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <IoCameraOutline />
                      </i>{" "}
                      Back up Camera
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <MdCheck />
                      </i>{" "}
                      Sunroof
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <RiSofaLine />
                      </i>{" "}
                      Massaging Seats
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <RiSteeringLine />
                      </i>{" "}
                      Paddle Shifters
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaCar />
                      </i>{" "}
                      Automatic Transmission
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaDoorOpen />
                      </i>{" "}
                      4-doors
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-[10px] md:gap-[12px]">
                    <li className="flex gap-1 items-center">
                      <i>
                        <MdCheck />
                      </i>
                      AWD
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <GiHeatHaze />
                      </i>
                      Heated Seats
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <RiSofaFill />
                      </i>
                      Cooling Seats
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <RiSofaFill />
                      </i>
                      4 Seater
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <PiSteeringWheelFill />
                      </i>
                      Heated Steering Wheel
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <TbAirConditioning />
                      </i>
                      Airconditioning
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="/booking">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard> */}
          <AvaliabilityCard>
            <div className="left flex xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img1}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  Lamborghini Urus
                </h2>
                <div className="icons flex xl:justify-between md:justify-start justify-between gap-[10px] sm:gap-[50px] xl:gap-[5px] font-syne font-meduim text-[13px] md:text-[15px]">
                  <ul className="flex flex-col gap-[10px] md:gap-[12px]">
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaCar />
                      </i>{" "}
                      Automatic Transmission
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaDoorOpen />
                      </i>{" "}
                      2-doors
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-[10px] md:gap-[12px]">
                    <li className="flex gap-1 items-center">
                      <i>
                        <RiSofaFill />
                      </i>
                      4 Seater
                    </li>

                    <li className="flex gap-1 items-center">
                      <i>
                        <TbAirConditioning />
                      </i>
                      Airconditioning
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="/booking">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard>
          <AvaliabilityCard>
            <div className="left flex  xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img2}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  Bentley Continental GT V8
                </h2>
                <div className="icons flex xl:justify-between md:justify-start justify-between gap-[10px] sm:gap-[50px] xl:gap-[5px] font-syne font-meduim text-[13px] md:text-[15px]">
                  <ul className="flex flex-col gap-[10px] md:gap-[12px]">
                    <li className="flex gap-1 items-center">
                      <i>
                        <RiSofaFill />
                      </i>
                      4 Seater
                    </li>
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaCar />
                      </i>{" "}
                      Automatic Transmission
                    </li>
                  </ul>
                  <ul className="flex flex-col gap-[10px] md:gap-[12px]">
                    <li className="flex gap-1 items-center">
                      <i>
                        <FaDoorOpen />
                      </i>{" "}
                      2-doors
                    </li>

                    <li className="flex gap-1 items-center">
                      <i>
                        <TbAirConditioning />
                      </i>
                      Airconditioning
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard>
          <AvaliabilityCard>
            <div className="left flex xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img3}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  Ferrari 812 Superfast
                </h2>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard>
          <AvaliabilityCard>
            <div className="left flex xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img4}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  Bentley Bentayga
                </h2>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard>
          <AvaliabilityCard>
            <div className="left flex xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img5}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  BMW X5 40i M
                </h2>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard>
          <AvaliabilityCard>
            <div className="left flex xl:flex-row flex-col gap-[20px]  w-[100%] xl:w-[70%] h-full">
              <div className="img-hold overflow-hidden h-full xl:max-w-[400px]">
                <img
                  src={img6}
                  alt=""
                  className="max-w-full h-full object-cover"
                />
              </div>
              <div className="texts flex flex-col justify-center w-full pt-[8px] pb-[20px] px-[10px] xl:px-0">
                <h2 className="text-[23px] md:text-[30px] font-Jost text-black font-semibold mb-[10px]">
                  BMW M3 Coal
                </h2>
              </div>
            </div>
            <div className="right flex flex-col items-center w-full md:w-[40%] xl:w-[20%] px-[10px] xl:px-0">
              <h5 className=" font-semibold text-[green] font-Cabin text-[17px]">
                Car Rental Available
              </h5>
              <div className="time font-Cabin text-[13px] text-black/80">
                <span>1/1/70 12:00 AM</span> - <span>1/1/70 12:00 AM</span>
              </div>
              <Button className="bg-sec text-white w-full mt-[10px] rounded-full hover:bg-[#00366F]">
                <Link to="">Continue</Link>
              </Button>
            </div>
          </AvaliabilityCard>
        </div>
      </section>
    </div>
  );
}

export default CheckAvaliability;
