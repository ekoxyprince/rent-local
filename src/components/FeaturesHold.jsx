import React from 'react'

function FeaturesHold({Data}) {
const {heading, para1, para2, para3} = Data;
  return (
    <section className='2xl:max-w-[1440px] mx-auto 2xl:px-0 features-hold mb-[70px] md:mb-[100px] px-[25px] md:px-[60px]'>
        <h1 className='font-Cabin font-semibold md:font-extrabold text-black text-headingFs md:text-[45px] text-center max-w-[90%] mb-[10px] md:mb-[20px] mx-auto w-full'>{heading}</h1>
        <p className='font-Jost text-black/80 leading-6 md:leading-8 mb-[6px] md:mb-[10px] text-paragraphfs md:text-[18px] font-medium text-center md:max-w-[80%] mx-auto w-full'>{para1}</p>
        <p className='font-Jost text-black/80 leading-6 md:leading-8 mb-[6px] md:mb-[10px] text-paragraphfs md:text-[18px] font-medium text-center md:max-w-[80%] mx-auto w-full'>{para2}</p>
        <p className='font-Jost text-black/80 leading-6 md:leading-8 mb-[6px] md:mb-[10px] text-paragraphfs md:text-[18px] font-medium text-center md:max-w-[80%] mx-auto w-full'>{para3}</p>
    </section>
  )
}

export default FeaturesHold