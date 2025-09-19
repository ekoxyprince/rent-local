import React from 'react'

function Ban({title}) {
  return (
    <div className="ban px-[25px] md:px-[60px] bg-[#333333] h-fit py-[40px] md:py-[100px] mb-[50px] md:mb-[60px]">
    <h1 className=" font-Cabin md:font-extrabold text-center text-white text-[25px] font-semibold md:text-[40px]">
      {title}
    </h1>
    <div className="line w-[70px] md:w-[200px] mx-auto h-[2px] bg-white mt-2"></div>
    <div className="line w-[50px] md:w-[150px] mx-auto h-[2px] bg-white mt-2"></div>
  </div>
  )
}

export default Ban