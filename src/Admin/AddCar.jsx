import { Button } from "@nextui-org/react";
import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { RadioGroup, Radio } from "@nextui-org/react";
import Buttons from "@/components/ui/Button";
import { MdAddPhotoAlternate } from "react-icons/md";
import { IoIosCloseCircle } from "react-icons/io";
import Files from "react-files";
import { postApi } from "@/services/api";
import toast from "react-hot-toast";
import useFetch from "@/hooks/useFetch";
import { useForm } from "react-hook-form";

function AddCar() {
  const [front, setFront] = useState("");
  const [files, setFiles] = useState([]);
  const { register, handleSubmit } = useForm();
  const handleChange = (newFiles) => {
    // setFiles((prevFiles) => [...prevFiles, ...newFiles]);
    setFiles(newFiles);
  };
  const handleFrontImage = (e) => {
    const res = e.target.files[0];
    setFront(res);
  };
  const { data } = useFetch("/api/brand", "brands");
  const onSubmit = (dt) => {
    const keys = Object.keys(dt);
    const formData = new FormData();
    for (let i = 0; i < keys.length; i++) {
      formData.append(keys[i], dt[keys[i]]);
    }
    files.forEach((file) => {
      formData.append("image", file);
    });
    toast.promise(
      postApi("/api/cars", formData, {
        headers: {
          "Content-Type": "multipart-formdata",
        },
      }),
      {
        loading: "Adding...",
        success: (resp) => {
          return `Added`;
        },
        error: (error) => {
          return error.message;
        },
      }
    );
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-4 md:mb-8">
        <h4 className=" text-lg font-semibold text-gray-300 font-syne">
          Add Car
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
                {files.map((file) => {
                  return (
                    <div
                      key={file.id}
                      className="each border border-white/70 overflow-hidden flex justify-center items-center front-image bg-[#2B3440] rounded-md relative"
                    >
                      <div className="w-full h-full">
                        <img
                          className="w-full h-full object-cover"
                          src={file.preview.url}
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
                  <span className="label-text text-[15px] text-white">
                    Upload car images
                  </span>
                </div>
                <Files
                  className="files-dropzone-list bbg-transparent border-gold border-2 focus:border-gold text-white w-full rounded-md"
                  dragActiveClassName="files-dropzone-active"
                  onChange={handleChange}
                  multiple
                  maxFiles={4}
                  maxFileSize={10000000}
                  minFileSize={0}
                  clickable
                >
                  click to upload max(4 images)
                </Files>
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text  text-[15px] text-white">
                    Car Name
                  </span>
                </div>
                <input
                  {...register("name")}
                  type="text"
                  defaultValue={""}
                  className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
                />
              </div>

              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-white">Select Brand</span>
                </div>
                <select
                  {...register("brand")}
                  className="select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
                  required
                >
                  <option disabled className="text-black text-[16px]">
                    Select Brand
                  </option>
                  {data?.map((d, i) => {
                    return (
                      <option
                        value={d._id}
                        key={i}
                        className="text-black text-[16px]"
                      >
                        {d.name}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="form-control w-full">
                <div className="label">
                  <span className="label-text text-white">Select Category</span>
                </div>
                <select
                  {...register("category")}
                  className="uppercase select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
                >
                  <option className="text-black text-[16px]">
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
                  {...register("tripMile")}
                  type="text"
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
                  {...register("price")}
                  type="text"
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
              Add Car
            </Buttons>
          </form>
        </div>
      </div>
    </div>
  );
}

export default AddCar;
