import React from "react";
import { Link } from "react-router-dom";
import Button from "./ui/Button";
import { FaArrowRight } from "react-icons/fa6";


function Each({ Data }) {
  const {
    heading1,
    heading2,
    para1,
    para2,
    para3,
    para4,
    URL1,
    URL2,
    buttonText1,
    buttonText2,
    img1,
    img2,
    img3,
    img4,
    img5,
    img6,
  } = Data;
  return (
    <div>
      <div className="py-[20px] md:py-[40px] xl:py-[100px] 2xl:px-0 bg-[#F5F5F5] flex flex-col gap-[60px] md:gap-[150px]">
        <section className="2xl:max-w-[1440px] mx-auto flex xl:flex-row flex-col justify-between items-center gap-3">
          <div className="left  h-fit ps-[25px] md:pe-0 pe-[25px] relative w-full xl:mb-0 mb-[10px] md:mb-[50px] md:w-[80%] xl:w-[60%] rounded-r-md flex gap-[10px] md:gap-[20px] min-h-[unset] md:min-h-[560px] ">
            <div className="w-[50%] h-[300px] md:h-[500px]  overflow-hidden">
              <img src={img1} className="w-full h-full object-cover" alt="" />
            </div>
            <div className="w-[50%] h-[300px] md:h-[500px] overflow-hidden">
              <img src={img2} className="w-full h-full object-cover" alt="" />
            </div>
          </div>
          <div className="right w-full md:w-[75%] xl:w-[45%] ps-[25px] md:ps-[30px] pe-[25px] md:pe-[60px]">
            <h1 className=" font-fig font-bold text-black md:text-center xl:text-left text-[25px] md:text-[30px] mb-[6px] md:mb-[15px]">
              {heading1}
            </h1>
            <p className=" font-syne opacity-[95%] text-left md:text-center xl:text-left text-[15px] md:text-[18px] leading-[1.6rem]">
              <p className="mb-[5px] md:mb-[10px]">{para1}</p>{" "}
              <p className="mb-[5px] md:mb-[10px]">{para2}</p>
            </p>
            <Link to={URL1} className="flex md:w-fit xl:mx-0 mx-auto mt-[20px] md:mt-[30px]">
              <Button className="w-full bg-sec leading-8 text-white flex items-center justify-center gap-2 rounded-[64px] py-[11px] md:py-[16px] px-[20px] md:px-[20px]">
                {buttonText1} 
              </Button>
            </Link>
          </div>
        </section>
        <section className="2xl:max-w-[1440px] mx-auto flex flex-col justify-between items-center gap-3 xl:flex-row-reverse">
          <div className="left h-fit pe-[25px] md:ps-0 ps-[25px] relative w-full xl:mb-0 mb-[10px] md:mb-[50px] md:w-[80%] xl:w-[60%] rounded-r-md flex gap-[10px] md:gap-[20px] min-h-[unset] md:min-h-[560px]">
            <div className="w-[50%] h-[300px] md:h-[500px]  overflow-hidden">
              <img
                src={img4}
                className="w-full h-full object-cover object-left"
                alt=""
              />
            </div>
            <div className="w-[50%] h-[300px] md:h-[500px] overflow-hidden">
              <img src={img5} className="w-full h-full object-cover zez" alt="" />
            </div>
          </div>
          <div className="right w-full md:w-[75%] xl:w-[45%] ps-[25px] pe-[25px] md:ps-[60px]">
            <h1 className=" font-fig font-bold text-black md:text-center xl:text-left text-[25px] md:text-[30px] mb-[6px] md:mb-[15px]">
              {heading2}
            </h1>
            <p className="font-syne opacity-[95%] text-left md:text-center xl:text-left text-[15px] md:text-[18px] leading-[1.6rem]">
              <p className="mb-[5px] md:mb-[10px]">
               {para3}
              </p>{" "}
              <p className="mb-[5px] md:mb-[10px]">
               {para4}
              </p>
            </p>
            <Link to={URL2} className="flex md:w-fit xl:mx-0 mx-auto mt-[20px] md:mt-[30px]">
              <Button className=" w-full bg-sec leading-8 text-white flex items-center justify-center gap-2 rounded-[64px] py-[11px] md:py-[16px] px-[20px] md:px-[20px]">
                {buttonText2} 
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Each;
