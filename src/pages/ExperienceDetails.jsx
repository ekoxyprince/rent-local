
import { Images } from '@/assets/Images'
import Button from '@/components/ui/Button';
import React from 'react'
import { Link } from 'react-router-dom';
import Gallery from './Gallery';
import GalleryEx from './GalleryEx';

function ExperienceDetails() {
  return (
    <div className="car-rental !bg-white">
      <section
        style={{ backgroundImage: `url(${Images.fit2})` }}
        className="flex flex-col items-center banner pt-[200px] px-[25px] md:pt-[206.68px] relative bg-center bg-cover pb-[50px] md:pb-[150px]"
      >
        <div className="overlay w-full h-full bg-black/40 absolute top-0 left-0"></div>
        <div className="relative mb-[50px] md:mb-[70px]">
          <h1 className="mx-auto mb-[20px] max-w-[889px] w-full text-center font-normal font-Pin text-[30px] md:text-[45px]  leading-[37px] md:leading-[100%] uppercase text-white">
            <span className="text-[#FFE600]">
              Skydiving Over Hawaii’s North Shore – Take the Leap!
            </span>
          </h1>
          <p className="text-center font-Mont md:font-semibold text-[13px] md:text-[16px] text-white">
            Limited spots daily. Tandem jumps with certified instructors.
          </p>
        </div>
      </section>
      <div className="faq mb-[50px] md:mb-[100px] relative overflow-hidden">
        <img
          src={Images.faqYellowflower}
          className="absolute w-[200px] lg:block hidden top-[39px]"
          alt=""
        />
        <img
          src={Images.faqGreenflower}
          className="absolute w-[200px] lg:block hidden bottom-[39px] right-0"
          alt=""
        />
        <section className="pb-[50px] md:pb-[100px] px-[25px]">
          <div className="mt-[30px] md:mt-[80px] font-Mont text-[14px] md:text-[16px] w-full whitespace-pre-line md:px-[60px] max-w-full lg:max-w-[75%] mx-auto faq-hold">
            <p className="leading-[180%]">
              Feel the ultimate rush as you jump from up to 14,000 feet above
              one of the most beautiful places on Earth. Skydiving in Hawaii
              isn’t just about the adrenaline — it’s about the view. As you
              freefall at 120mph, you’ll take in the unmatched beauty of Oahu’s
              North Shore: sparkling blue ocean, lush green mountains, and
              golden beaches stretching for miles. Your jump includes a tandem
              skydive with a professional, certified instructor. You’ll be
              safely harnessed together as you exit the plane, experience an
              unforgettable freefall, and then glide gently back to Earth under
              a parachute — with plenty time to soak in the view. Whether it’s
              your first jump or your bucket list dream, skydiving in Hawaii is
              an adventure you'll never forget.
            </p>
            <Link className="flex mt-[30px] md:mt-[24px] mx-auto w-fit">
              <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] !py-[12px] px-[37px] w-[164px] md:w-[150px] justify-center !font-Mont font-semibold text-[16px]">
                Book Now
              </Button>
            </Link>
          </div>
        </section>
        <div className="w-full overflow-hidden">
          <div className="w-[1739px] lg:w-full">
            <img className=" " src={Images.patternYellow} alt="" />
          </div>
        </div>
      </div>
      <div>
        <GalleryEx />
      </div>
    </div>
  );
}

export default ExperienceDetails