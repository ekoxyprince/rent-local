import React from "react";

function BookingHeader({title, children}) {
  return (
   <div className="mb-[20px] md:mb-[30px]">
     <h1 className=" font-Cabin text-sec text-[14px] md:text-[17px] pb-[5px] md:pb-[7px] border-b border-black/30">
      {title}
    </h1>
    <div className="mt-[13px] md:mt-[20px] px-[0px] md:px-[25px]">
        {children}
    </div>
   </div>
  );
}

export default BookingHeader;
