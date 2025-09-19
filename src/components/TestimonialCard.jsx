import React from 'react'
import { Images } from "@/assets/Images";
function TestimonialCard() {
  return (
    <div className="py-[35px] md:py-[40px] flex-shrink-0 relative z-20 px-[20px] md:px-[30px] flex flex-col items-center border-[0.5px] border-[#FFE600] rounded-[10px] bg-white w-[400px]">
      <div className="img-hold w-[70px] h-[70px] md:w-[80px] md:h-[80px] rounded-full overflow-hidden mb-[20px]">
        <img src={Images.woman} alt="" className="w-full h-full" />
      </div>
      <p className="text-[#12141D] text-center font-Mont text-[14px] md:text-[16px] leading-[30px] mb-[30px] md:mb-[40px] font-normal">
        “Pixel Anchor gives you the ability to be persistent. I learned exactly
        what I needed to know in the real world”
      </p>
      <div className="flex flex-col items-center">
        <p className="name font-Mont font-semibold text-[15px] md:text-[17px] leading-[30px] text-center text-[#12141D]">
          Jenny Wilson
        </p>
        <div className="role font-Mont font-normal text-[15px] md:text-[17px] leading-[28px] text-center text-[#6D737A]">
          Immigrant
        </div>
      </div>
    </div>
  );
}

export default TestimonialCard