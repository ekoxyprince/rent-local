import { Images } from "@/assets/Images";
import GalleryHoldEx from "@/components/GalleryHoldEx";
import React from "react";

function GalleryEx() {
  return (
    <div>
      <section className="2xl:px-[100px] px-[25px] md:px-[60px] pb-[100px] relative mb-[230px] mt-[100px] h-fit">
        <div className="flex flex-col justify-center items-center gap-[16px]">
          <img src={Images.treeIcon2} alt="" />
          <p className="text-center text-[#D90000] h-fit mx-auto font-Mont uppercase font-medium text-[13px] md:text-[16px]">
            GALLERY
          </p>
          <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full max-w-[600px] xs:w-[80%] md:text-[40px] text-[#409D27] leading-[114.9%] ">
            pictures from our
            <span className="text-[#965A3E]"> PAST EXPERIENCES</span>
          </h1>
        </div>
        <div className="relative z-10 [&>*]:rounded-[5px] [&>*]:overflow-hidden xl:hidden grid auto-rows-[126px] md:auto-rows-[300px] grid-cols-2 mt-[40px] w-full gap-[12px] h-fit">
          <div className="box col-span-1">
            <img
              src={Images.fit1}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-1">
            <img
              src={Images.frame2}
              className="w-full h-full object-bottom object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-2">
            <img
              src={Images.im1}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-1">
            <img
              src={Images.im6}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-1">
            <img
              src={Images.frame5}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-2">
            <img
              src={Images.frame7}
              className="w-full h-full object-top object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-1">
            <img
              src={Images.frame8}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-1">
            <img
              src={Images.frame4}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
        </div>
        <div className=" relative z-10 w-full h-fit bg-[#C2E2B9] px-[20px] py-[20px] font-Mont text-[13.5px] text-black leading-[188%] md:text-center">
          Feel the rush, see the aloha from above. Jump from 10,000 feet (or
          higher!) and take in stunning views of Oahu’s North Shore, where deep
          blue meets bright green. Whether it’s your first tandem jump or your
          tenth, skydiving in Hawaii is a once-in-a-lifetime thrill with epic
          bragging rights.
        </div>
        <GalleryHoldEx />
        <img
          src={Images.flowers2}
          className=" absolute left-[50%] translate-x-[-50%] md:bottom-[-20px] bottom-[20px] w-[600px]"
          alt=""
        />
      </section>
    </div>
  );
}

export default GalleryEx;
