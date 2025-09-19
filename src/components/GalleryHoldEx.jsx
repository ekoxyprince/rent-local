import React from "react";
import { Images } from "@/assets/Images";
function GalleryHoldEx() {
 
  return (
    <div className="px-4 bg-white relative z-20 pb-0 py-8 mt-[40px] h-[663px] xl:flex hidden gap-[24px] mx-auto md:w-[95%]">
      <div className="left w-[80%] flex flex-col gap-y-[24px] h-full">
        <div className="top h-[60%] flex gap-[24px]">
          <div className="left w-[30%] flex flex-col gap-[24px] h-full">
            <div className="top overflow-hidden rounded-[16px]">
              <img
                src={Images.frame1}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
            <div className="bottom overflow-hidden rounded-[16px]">
              <img
                src={Images.frame4}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>
          <div className="right w-[70%] h-full flex flex-col gap-[24px] ">
            <div className="top w-full h-[50%] flex gap-[24px]">
              <div className="top w-[50%] overflow-hidden rounded-[16px]">
                <img
                  src={Images.frame2}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
              <div className="bottom w-[50%] overflow-hidden rounded-[16px]">
                <img
                  src={Images.frame3}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
            </div>
            <div className="top w-full h-[50%] flex items-center bg-[#C2E2B9] px-[15px] py-[20px] rounded-[16px] font-Mont text-[13.5px] text-black leading-[170%] text-center">
              Feel the rush, see the aloha from above. Jump from 10,000 feet (or
              higher!) and take in stunning views of Oahu’s North Shore, where
              deep blue meets bright green. Whether it’s your first tandem jump
              or your tenth, skydiving in Hawaii is a once-in-a-lifetime thrill
              with epic bragging rights.
            </div>
          </div>
        </div>
        <div className="bottom h-[40%] flex gap-[24px] overflow-hidden">
          <div className="w-[60%] overflow-hidden rounded-[16px]">
            <img
              src={Images.frame6}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="w-[40%] h-full overflow-hidden rounded-[16px]">
            <img
              src={Images.frame7}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="right w-[20%]  h-full flex flex-col gap-[24px]">
        <div className="top h-[58%]  overflow-hidden rounded-[16px]">
          <img
            src={Images.frame5}
            className="w-full h-full object-cover "
            alt=""
          />
        </div>
        <div className="bottom h-[42%]  overflow-hidden rounded-[16px]">
          <img
            src={Images.frame8}
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default GalleryHoldEx;
