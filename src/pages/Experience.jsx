import { Images } from "@/assets/Images";
import CarRentalHuston from "@/components/CarRentalMiami";
import Button from "@/components/ui/Button";
import { image } from "@nextui-org/react";
import React from "react";
import { Link } from "react-router-dom";

function Experience() {
  return (
    <div className="mb-[100px]">
      <div
        className="top w-full bg-cover bg-center py-[20px] md:py-[30px] pb-[50px] md:pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>
      <div className="mt-[50px]">
        <div className="top px-[25px] md:px-[60px]">
          <h1 className="font-Pin md:max-w-[426px] w-full text-center mx-auto text-[30px] md:text-[40px] font-normal md:mb-[20px] text-[#965A3E] uppercase">
            Unleash Your Island{" "}
            <span className="text-[#409D27]">Adventure</span>
          </h1>
          <p className="text-center w-full max-w-[900px] mx-auto font-Mont text-[14.5px] md:text-[16px] capitalize">
            There’s more to Hawaii than just beautiful beaches. Whether you're
            looking to soar above the islands, climb ancient cliffs, or zip
            through lush rainforests, we’ve got heart-pounding adventures
            waiting for you. These experiences are offered through our trusted
            local partners.
          </p>
        </div>
        <div className="relative z-10 [&>*]:rounded-[5px] px-[25px] [&>*]:overflow-hidden lg:hidden grid auto-rows-[210px] md:auto-rows-[300px] grid-cols-2 mt-[40px] w-full mb-[50px] gap-[12px] h-fit">
          <img
            src={Images.faqYellowflower}
            className="absolute w-[130px] xs:block hidden top-[48%] translate-y-[-50%]"
            alt=""
          />
          <img
            src={Images.faqGreenflower}
            className="absolute w-[130px] xs:block hidden top-[48%] translate-y-[-50%] right-0"
            alt=""
          />
          <div className="box col-span-1">
            <img
              src={Images.fit1}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="box col-span-1">
            <img
              src={Images.im5}
              className="w-full h-full object-cover"
              alt=""
            />
          </div>
          <div className="bo bg-transparent col-span-2  place-items-center relative">
            <div className="col-span-1 w-full xs:w-[50%] h-full rounded-[5px] overflow-hidden">
              <img
                src={Images.im3}
                className="w-full h-full object-cover scale-x-[-1]"
                alt=""
              />
            </div>
          </div>
          <div className="box col-span-1">
            <img
              src={Images.im2}
              className="w-full h-full object-cover scale-x-[-1]"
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
        </div>
        <div className="gallery-container lg:flex hidden overflow-hidden mb-[100px] justify-center items-center gap-[10px] mt-[30px]">
          <div className="w-[251px] h-[360px] overflow-hidden border-[5px] rounded-[20px] border-[#F4F4F4]">
            <img
              src={Images.im1}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[251px] ff h-[320px] block">
            <img
              src={Images.im2}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[251px] h-[265px] block">
            <img
              src={Images.im3}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[251px] h-[250px] block">
            <img
              src={Images.im4}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[251px] h-[265px] block">
            <img
              src={Images.im5}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[251px] h-[320px] block">
            <img
              src={Images.im6}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
          <div className="w-[251px] h-[360px] block">
            <img
              src={Images.im7}
              alt=""
              className="w-full h-full object-cover"
            />
          </div>
        </div>
        <div className="relative overflow-hidden">
          <img
            src={Images.faqYellowflower}
            className="absolute w-[150px] hidden md:block top-[20px]"
            alt=""
          />
          <img
            src={Images.faqGreenflower}
            className="absolute w-[150px] hidden md:block bottom-[70px] right-0"
            alt=""
          />
          <section className="pb-[0px] px-[25px] lg:px-[60px] lg:max-w-[80%] mx-auto flex flex-col gap-[50px] md:gap-[100px]">
            <div className="flex items-center gap-[15px]  md:flex-row flex-col justify-between">
              <div className="left md:order-2 order-1 md:w-[45%] flex flex-col gap-[15px] md:gap-[20px]">
                <h1 className="font-Pin text-[27px] md:text-[30px] text-[#965A3E] md:max-w-[178px] w-full leading-[114.99999999999999%]">
                  Skydiving in Paradise
                </h1>
                <p className="font-Mont text-[14px] text-black leading-[30px] md:leading-[28px]">
                  Feel the rush, see the aloha from above. Jump from 10,000 feet
                  (or higher!) and take in stunning views of Oahu’s North Shore,
                  where deep blue meets bright green. Whether it’s your first
                  tandem jump or your tenth, skydiving in Hawaii is a
                  once-in-a-lifetime thrill with epic bragging rights.
                  <Link
                    to="/experience/details"
                    className="flex mt-[15px] md:mt-[24px] md:mx-0 mx-auto md:w-auto w-fit"
                  >
                    <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] !py-[12px] px-[37px] w-[164px] md:w-[150px] justify-center !font-Mont font-semibold text-[16px]">
                      Read More
                    </Button>
                  </Link>
                </p>
              </div>
              <div className="right rr w-full md:w-[47%] h-[219px] md:h-[305px] border-[3px] md:border-[5.55px] border-[#F4F4F4] rounded-[22.18px] overflow-hidden">
                <img
                  src={Images.fit1}
                  alt=""
                  className="w-full h-full object-cover  "
                />
              </div>
            </div>
            {/* another */}
            <div className="flex items-center gap-[15px]  md:flex-row flex-col justify-between">
              <div className="left w-full md:w-[45%] order-last flex flex-col gap-[15px] md:gap-[20px]">
                <h1 className="font-Pin text-[27px] md:text-[30px] text-[#965A3E] md:max-w-[279px] w-full leading-[114.99999999999999%]">
                  Rock Climbing the Hawaiian Way
                </h1>
                <p className="font-Mont text-[14px] text-black leading-[30px] md:leading-[28px]">
                  Climb volcanic cliffs with a view. From bouldering to guided
                  rope climbs, Hawaii offers unique terrain for all skill
                  levels. Climb seaside crags on Oahu, explore jungle walls on
                  Kauai, or get vertical on Big Island lava rock. Gear provided
                  — just bring your stoke.
                  <Link
                    to="/experience/details"
                    className="flex mt-[15px] md:mt-[24px] md:mx-0 mx-auto md:w-auto w-fit"
                  >
                    <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] !py-[12px] px-[37px] w-[164px] md:w-[150px] justify-center !font-Mont font-semibold text-[16px]">
                      Read More
                    </Button>
                  </Link>
                </p>
              </div>
              <div className="right rr w-full md:w-[47%] h-[219px] md:h-[305px] border-[3px] md:border-[5.55px] border-[#F4F4F4] rounded-[22.18px] overflow-hidden">
                <img
                  src={Images.fit2}
                  alt=""
                  className="w-full h-full object-cover  "
                />
              </div>
            </div>
            {/* another */}
            <div className="flex items-center gap-[15px]  md:flex-row flex-col justify-between">
              <div className="left w-full md:w-[45%] order-last flex flex-col gap-[15px] md:gap-[20px]">
                <h1 className="font-Pin text-[27px] md:text-[30px] text-[#965A3E] md:max-w-[272px] w-full leading-[114.99999999999999%]">
                  Ziplining Through the Jungle
                </h1>
                <p className="font-Mont text-[14px] text-black leading-[30px] md:leading-[28px]">
                  Fly through the treetops, island style. Zoom across valleys,
                  waterfalls, and rainforest canopies on zipline courses built
                  into Hawaii’s stunning landscapes. Safe, scenic, and wildly
                  fun — ziplining is perfect for families, couples, or anyone
                  who wants a bird’s-eye view of paradise.
                  <Link
                    to="/experience/details"
                    className="flex mt-[15px] md:mt-[24px] md:mx-0 mx-auto md:w-auto w-fit"
                  >
                    <Button className=" bg-[#409D27] text-white flex items-center gap-2 rounded-[30px] !py-[12px] px-[37px] w-[164px] md:w-[150px] justify-center !font-Mont font-semibold text-[16px]">
                      Read More
                    </Button>
                  </Link>
                </p>
              </div>
              <div className="right rr w-full md:w-[47%] h-[219px] md:h-[305px] border-[3px] md:border-[5.55px] border-[#F4F4F4] rounded-[22.18px] overflow-hidden">
                <img
                  src={Images.fit3}
                  alt=""
                  className="w-full h-full object-cover  "
                />
              </div>
            </div>
          </section>
        </div>
        <CarRentalHuston />
      </div>
    </div>
  );
}

export default Experience;
