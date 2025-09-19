import { Images } from '@/assets/Images';
import React from 'react'

function GalleryHold() {
  return (
    <div className="px-4 bg-white xl:flex  relative z-20 pb-0 py-8 mt-[40px] h-[663px] hidden gap-[24px] mx-auto md:w-[95%]">
      <div className="left w-[80%] flex flex-col gap-y-[24px] h-full">
        <div className="top h-[60%] flex gap-[24px]">
          <div className="left w-[30%] flex flex-col gap-[24px] h-full">
            <div className="top overflow-hidden rounded-[16px]">
              <img
                src={Images.gal1}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
            <div className="bottom overflow-hidden rounded-[16px]">
              <img
                src={Images.gal3}
                className="w-full h-full object-cover"
                alt=""
              />
            </div>
          </div>
          <div className="right w-[70%] h-full flex flex-col gap-[24px] ">
            <div className="top w-full h-[50%] flex gap-[24px]">
              <div className="top w-[50%] overflow-hidden rounded-[16px]">
                <img
                  src={Images.car1}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
              <div className="bottom w-[50%] overflow-hidden rounded-[16px]">
                <img
                  src={Images.car2}
                  className="w-full h-full object-cover"
                  alt=""
                />
              </div>
            </div>
            <div className="top w-full h-[50%] bg-[#C2E2B9] px-[15px] py-[20px] rounded-[16px] font-Mont text-[13.5px] text-black leading-[170%] text-center">
              When you rent with Rent Local, you’re doing more than booking a
              car — you’re helping Hawaiʻi’s hardworking families, side
              hustlers, and small business owners thrive. Our cars come from
              real locals, not faceless companies. Whether you’re visiting or
              kamaʻāina, we’ve got clean, reliable rides and insider island tips
              to help you explore like a local — not a tourist. Let your next
              trip support someone’s dream.
            </div>
          </div>
        </div>
        <div className="bottom h-[40%] flex gap-[24px] overflow-hidden">
          <div className="w-[60%] overflow-hidden rounded-[16px]">
            <img
              src={Images.car3}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="w-[40%] h-full overflow-hidden rounded-[16px]">
            <img
              src={Images.gal4}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className="right w-[20%]  h-full flex flex-col gap-[24px]">
        <div className="top h-[58%]  overflow-hidden rounded-[16px]">
          <img
            src={Images.gal2}
            className="w-full h-full object-cover "
            alt=""
          />
        </div>
        <div className="bottom h-[42%]  overflow-hidden rounded-[16px]">
          <img
            src={Images.gal5}
            className="w-full h-full object-cover"
            alt=""
          />
        </div>
      </div>
    </div>
  );
}

export default GalleryHold