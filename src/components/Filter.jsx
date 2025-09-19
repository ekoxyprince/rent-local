import React from "react";
import { DatePicker } from "@nextui-org/react";
import Button from "./ui/Button";
import { IoIosArrowRoundForward } from "react-icons/io";
import { Input } from "@heroui/react";
import { LuMapPin } from "react-icons/lu";
import useFetch from "@/hooks/useFetch";

function Filter({ filterFn, defaultBrand }) {
  const { data: brands } = useFetch("/api/brand", "brands");
  const types = ["convertible", "jeep", "bronco"];
  const prices = [
    {
      name: "highest",
      value: "gt",
    },
    {
      name: "lowest",
      value: "lt",
    },
  ];

  return (
    <form className="search-form">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2">
          <div className="flex justify-between w-full flex-wrap items-end md:flex-nowrap md:mb-0 gap-[20px]">
            <div className="lg:w-[205px] w-full">
              <label className="font-Mont font-normal text-[14px]">Type</label>
              <select
                onChange={(e) => filterFn("category", e.target.value)}
                className="select select-bordered w-full font-Mont text-[14px] mt-[10px] capitalize"
              >
                <option disabled selected>
                  All
                </option>
                {types?.map((t, index) => {
                  return (
                    <option key={index} className="text-[16px]" value={t}>
                      {t}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="lg:w-[205px] w-full">
              <label className=" font-Mont font-normal text-[14px]">
                Brand
              </label>
              <select
                onChange={(e) => filterFn("brand", e.target.value)}
                className="select select-bordered w-full font-Mont text-[14px] mt-[10px] capitalize"
              >
                <option disabled selected>
                  {"All"}
                </option>
                {brands?.map((brand, index) => {
                  return (
                    <option
                      key={index}
                      className="text-[16px]"
                      value={brand._id}
                    >
                      {brand.name}
                    </option>
                  );
                })}
              </select>
            </div>
            <div className="lg:w-[205px] w-full">
              <label className=" font-Mont font-normal text-[14px] text-black">
                Prices
              </label>
              <select
                onChange={(e) => filterFn("prices", e.target.value)}
                className="select select-bordered w-full font-Mont text-[14px] mt-[10px] capitalize"
              >
                <option disabled selected>
                  All
                </option>
                {prices.map((price, index) => {
                  return (
                    <option
                      key={index}
                      className="text-[16px]"
                      value={price.value}
                    >
                      {price.name}
                    </option>
                  );
                })}
              </select>
            </div>
            <Button className="buts mx-auto md:mx-0 flex items-center gap-2 bg-[#409D27] rounded-[27px] md:rounded-[30px] !font-Mont text-white w-[164px]  justify-center md:w-[118px]">
              Filter
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}

export default Filter;
