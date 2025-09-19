import React, { useState } from "react";
import BookingHeader from "./BookingHeader";
import Button from "./ui/Button";
import Inputs from "./Inputs";
import DateInput from "@/components/DateInput";
import Files from "react-files";
import { FaCircleMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import FileUploaded from "./FileUploaded";
import { Link } from "react-router-dom";
import DriverLicenseUpload from "./Uploader";
import Uploader from "./Uploader";
import Submit from "./Submit";

function PersonalInfo({ data, images, setData, setImages, onSubmit }) {
  const [Dob, setDob] = useState("");
  // const [isCustomer, setIsCustomer] = useState(true);
  const handleSubmit = (e) => {
    e.preventDefault();
  };
  const setFrontLicense = (e) => {
    console.log(e);
    setImages((prev) => {
      return { ...prev, licenseFrontImage: e };
    });
  };
  const setBackLicense = (e) => {
    console.log(e);
    setImages((prev) => {
      return { ...prev, licenseBackImage: e };
    });
  };
  const setInsuraceImage = (e) => {
    console.log(e);
    setImages((prev) => {
      return { ...prev, insuranceImage: e };
    });
  };
  return (
    <div className="">
      <form onSubmit={handleSubmit}>
        {/* DL */}
        <h2 className="font-normal mb-[15px] text-[20px] text-[#965A3E] font-Pin pb-[3px] md:pb-[10px] border-b border-[#965A3E]">
          Driver License Information
        </h2>
        <div className="flex flex-col gap-[12px] md:gap-[26px]">
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
            <Inputs
              defaultValue={data.driverLicenseNumber}
              onValueChange={(e) =>
                setData((prev) => {
                  return { ...prev, driverLicenseNumber: e };
                })
              }
              label={"License Number"}
              type={"text"}
              placeholder={"Enter driver license number"}
              labelPlacement={"outside"}
              width="100%"
            />
            <DateInput
              label={"Date of Birth"}
              labelPlacement="outside"
              onChange={(e) => {
                setDob(e);
                setData((prev) => {
                  return { ...prev, dateOfBirth: new Date(e.toString()) };
                });
              }}
              defaultValue={Dob}
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-[20px] md:mt-0">
            <Uploader
              file={images.licenseFrontImage}
              setFile={setFrontLicense}
              label="Front View of Driver License"
            />
            <Uploader
              file={images.licenseBackImage}
              setFile={setBackLicense}
              label="Back View of Driver License"
            />
          </div>
        </div>
        {/* II */}
        <div className="mt-[40px]">
          <h2 className="font-normal mb-[15px] text-[20px] text-[#965A3E] font-Pin pb-[3px] md:pb-[10px] border-b border-[#965A3E]">
            Insurance Information
          </h2>
          <div className="flex flex-col gap-[12px] md:gap-[26px]">
            <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
              <Inputs
                defaultValue={data.insuranceCompany}
                onValueChange={(e) =>
                  setData((prev) => {
                    return { ...prev, insuranceCompany: e };
                  })
                }
                label={"Insurance Company"}
                type={"text"}
                placeholder={"Enter name of insurance company"}
                labelPlacement={"outside"}
                width="100%"
              />
              <Inputs
                defaultValue={data.insurancePolicyNumber}
                onValueChange={(e) =>
                  setData((prev) => {
                    return { ...prev, insurancePolicyNumber: e };
                  })
                }
                label={"Policy Number"}
                type={"text"}
                placeholder={"Enter your policy number"}
                labelPlacement={"outside"}
                width="100%"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-[10px]">
              <Uploader
                file={images.insuranceImage}
                setFile={setInsuraceImage}
                label="Insurance Documentation"
              />
            </div>
          </div>
        </div>
      </form>
      <div className="mt-[30px] w-fit ms-auto lg:flex hidden">
        <Submit onPress={onSubmit} />
      </div>
    </div>
  );
}

export default PersonalInfo;
