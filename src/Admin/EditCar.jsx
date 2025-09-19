import { Button } from "@nextui-org/react";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { RadioGroup, Radio } from "@nextui-org/react";
import Buttons from "@/components/ui/Button";
import { MdAddPhotoAlternate } from "react-icons/md";
import { IoIosCloseCircle } from "react-icons/io";
import car1 from "@/assets/images/lambo1.webp";
import car2 from "@/assets/images/mc1.webp";
import car3 from "@/assets/images/bently1.webp";
import car4 from "@/assets/images/bently2.webp";
import car5 from "@/assets/images/lambo3.webp";
import Files from "react-files";
import { useSearchParams } from "react-router-dom";
import useFetch from "@/hooks/useFetch";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { patchApi } from "@/services/api";
function EditCar() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [carId, setCarId] = useState("");
  const { data: car } = useFetch(`/api/car/${id}`, `car-${id}`);
  const { data: brands } = useFetch(`/api/brand`, `brands`);
  const { register, handleSubmit, reset } = useForm({ defaultValues: {} });
  const [front, setFront] = useState("");
  const [files, setFiles] = useState([]);
  const handleChange = (newFiles) => {
    // setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    setFiles(newFiles);
  };
  useEffect(() => {
    reset(car);
    setFiles(car?.images);
    setFiles;
  }, [car]);
  const handleFrontImage = (e) => {
    const res = e.target.files[0];
    setFront(res);
    console.log();
  };
  const onSubmit = (data) => {
    delete data.images;
    toast.promise(patchApi(`/api/car/${id}`, data), {
      loading: "updating...",
      success: "Updated!",
      error: "error updating car!",
    });
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-4 md:mb-8">
        <h4 className=" text-lg font-semibold text-gray-300 font-syne">
          Edit Car
        </h4>
        <Link to="/dashboard/cars">
          <Button className="bg-transparent font-syne border-2 border-red-600 text-white">
            back
          </Button>
        </Link>
      </div>
      <div>
        <div className="px-4 py-3 mb-8 rounded-lg shadow-md bg-gray-800">
          <form
            onSubmit={handleSubmit(onSubmit)}
            action=""
            className="font-syne"
          >
            <div className="form-control w-full  mb-[30px]">
              <div className="label mb-[3px] md:mb-[7px]">
                <span className="label-text text-[15px] text-white">
                  Images Preview{" "}
                </span>
              </div>
              <div className="grid gap-[10px] lg:gap-[20px] grid-cols-2 md:grid-cols-4 w-[100%] grid-flow-dense auto-rows-[100px] lg:auto-rows-[200px] md:auto-rows-[100px]">
                {files?.map((file) => {
                  return (
                    <div
                      key={file.id}
                      className="each border border-white/70 overflow-hidden flex justify-center items-center front-image bg-[#2B3440] rounded-md relative"
                    >
                      <div className="w-full h-full">
                        <img
                          className="w-full h-full object-cover"
                          src={file.url}
                          alt=""
                        />{" "}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text  text-[15px] text-white">
                    Car Name
                  </span>
                </div>
                <input
                  type="text"
                  {...register("name")}
                  className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
                />
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-white">Select Category</span>
                </div>
                <select
                  {...register("category")}
                  className="uppercase select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
                >
                  <option disabled className="text-black text-[16px]">
                    Select Category
                  </option>
                  <option value="jeep" className="text-black text-[16px]">
                    Jeep
                  </option>
                  <option value="bronco" className="text-black text-[16px]">
                    Bronco
                  </option>
                  <option
                    value="convertible"
                    className="text-black text-[16px]"
                  >
                    Convertible
                  </option>
                </select>
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-white">Transmission</span>
                </div>
                <select
                  {...register("transmision")}
                  className="select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
                >
                  <option className="text-black text-[16px]">
                    Select Transmission
                  </option>
                  <option value="automatic" className="text-black text-[16px]">
                    Automatic
                  </option>
                  <option value="manual" className="text-black text-[16px]">
                    Manual
                  </option>
                </select>
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-white">Fuel</span>
                </div>
                <select
                  {...register("fuel")}
                  className="select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
                >
                  <option className="text-black text-[16px]">
                    Select Fuel
                  </option>
                  <option value="gasoline" className="text-black text-[16px]">
                    gasoline
                  </option>
                  <option value="deisel" className="text-black text-[16px]">
                    deisel
                  </option>
                  <option value="kerosene" className="text-black text-[16px]">
                    kerosene
                  </option>
                  <option value="battery" className="text-black text-[16px]">
                    battery
                  </option>
                </select>
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-white">Status</span>
                </div>
                <select
                  {...register("status")}
                  className="select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
                >
                  <option className="text-black text-[16px]">
                    Select Status
                  </option>
                  <option value="active" className="text-black text-[16px]">
                    active
                  </option>
                  <option value="rentend" className="text-black text-[16px]">
                    rentend
                  </option>
                </select>
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-[15px] text-white">
                    Trip Mile
                  </span>
                </div>
                <input
                  type="text"
                  {...register("tripMile")}
                  className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
                />
              </div>

              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-[15px] text-white">
                    Price
                  </span>
                </div>
                <input
                  type="text"
                  {...register("price")}
                  className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
                />
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-[15px] text-white">
                    Person
                  </span>
                </div>
                <input
                  {...register("person")}
                  type="text"
                  className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
                />
              </div>
            </div>
            <Buttons className="bg-gold text-pri rounded-md py-[7px] w-full md:w-auto justify-center mb-[10px] md:font-medium md:rounded-md md:py-[8px] mt-[30px] mx-auto flex">
              Update
            </Buttons>
          </form>
        </div>
      </div>
    </div>
  );
}

export default EditCar;
