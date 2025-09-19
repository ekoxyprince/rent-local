import { Images } from "@/assets/Images";
import Button from "@/components/ui/Button";
import React from "react";
import { Link } from "react-router-dom";

function HostSucces() {
  return (
    <div className="succesful">
      <div
        className="top w-full bg-cover bg-center py-[20px] md:py-[30px] pb-[50px] md:pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>

      <div className="px-[25px] md:px-[60px] flex flex-col items-center mb-[200px]">
        <img src={Images.mail} alt="" className="w-[180px] md:w-[250px]" />
        <div className="flex flex-col justify-center items-center gap-[10px]">
          <img src={Images.treeIcon} alt="" />
          <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full xs:w-[80%] mb-[10px] md:text-[40px] text-[#409D27]">
            <span className="text-[#965A3E]">Mahalo!</span>
          </h1>
        </div>
        <p className="font-Mont text-[13px] md:text-[15px] md:max-w-[426px] w-full text-center md:leading-[30px] mb-[20px]">
          We have received your request. <br className="" />
          Our team will be in touch with you as quickly as possible.
        </p>
        <Link to="/">
          <Button className="bg-[#409D27] text-white w-[143px] justify-center px-[30px] py-[9px] rounded-[30px] text-[16px] font-Mont flex md:py-[15px] font-normal md:font-semibold">
            Home
          </Button>
        </Link>
      </div>
    </div>
  );
}

export default HostSucces