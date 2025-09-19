import React from "react";
import { DatePicker } from "@nextui-org/react";
import Button from "./ui/Button";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Input } from "@heroui/react";
import { LuMapPin } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

function SearchForm() {
  const navigate = useNavigate();
  return (
    <form className="search-form">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between w-full flex-wrap items-end lg:flex-nowrap lg:mb-0 gap-[20px]">
            <Input
              label="Pick-up Location"
              labelPlacement="outside"
              className="w-full lg:max-w-[200px] font-Mont uppercase datty"
              placeholder="Search a location"
              startContent={<LuMapPin className="text-[15px] text-[#222222]" />}
              type="text"
            />
            <DatePicker
              label={"Pick-up date"}
              className="w-full lg:max-w-[165px] font-Mont uppercase datty"
              labelPlacement="outside"
            />

            <Input
              label="Drop-off Location"
              labelPlacement="outside"
              className="w-full lg:max-w-[200px] font-Mont uppercase datty"
              placeholder="Search a location"
              startContent={<LuMapPin className="text-[15px] text-[#222222]" />}
              type="text"
            />
            <DatePicker
              label={"Drop-off date"}
              className="w-full lg:max-w-[165px] font-Mont uppercase datty"
              labelPlacement="outside"
            />
            <Button
              onClick={(e) => {
                e.preventDefault();
                navigate("/car-rental");
              }}
              className="buts flex items-center gap-2 bg-[#409D27] rounded-md md:rounded-[30px] !font-Mont text-white w-full justify-center lg:w-fit"
            >
              Check Availability
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default SearchForm;
