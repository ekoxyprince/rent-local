import React, { useState } from "react";
import { Images } from "@/assets/Images";
import Inputs from "@/components/Inputs";
import Sel from "@/components/Sel";
import { SelectItem } from "@nextui-org/react";
import { Link } from "react-router-dom";
import Button from "@/components/ui/Button";
import { postApi } from "@/services/api";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

function ApplyForm() {
  const navigate = useNavigate();
  const [fullname, setFullname] = useState("");
  const [link, setLink] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [selectedFleetNumber, setSelectedFleetNumber] = useState("");
  const [yearOfHosting, setYearOfHosting] = useState("");
  const [selectedFrustration, setSelectedFrustration] = useState("");
  const [note, setNote] = useState("");

  const frustrationOptions = [
    { label: "Poor user experience", value: "poor_user_experience" },
    { label: "Limited features", value: "limited_features" },
    { label: "Unreliable performance", value: "unreliable_performance" },
    { label: "Lack of customer support", value: "lack_support" },
    { label: "High costs", value: "high_costs" },
    { label: "Data inaccuracies", value: "data_inaccuracies" },
  ];
  async function submitForm(e) {
    e.preventDefault();
    const data = {
      fullname,
      email,
      link,
      phone: number,
      experience: yearOfHosting,
      noOfVehicles: selectedFleetNumber,
      challenge: selectedFrustration,
      note,
    };
    const values = Object.values(data);
    if (values.includes("")) {
      return toast.error("All fields are required");
    }
    await toast.promise(postApi("/api/host/apply", data), {
      loading: "sending your application...",
      success: (data) => {
        return "Sent";
      },
      error: "An error occured",
    });
    navigate("/host-with-us/success");
  }
  return (
    <div className="mb-[100px]">
      <div
        className="top w-full  bg-cover bg-center py-[20px] md:py-[30px] pb-[50px] md:pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>
      <div className="flex gap-[40px] lg:flex-row flex-col h-fit px-[60px] items-start mt-[50px] mb-[150px]">
        <div className="left w-full lg:w-[70%] h-full">
          <div className="">
            <h2 className="font-normal mb-[20px] text-[17px] md:text-[20px] text-[#965A3E] font-Pin pb-[3px] md:pb-[10px] border-b border-[#965A3E]">
              Application Information
            </h2>
            <form action="" className="w-full ">
              <div className=" flex flex-col gap-[12px] md:gap-[26px]">
                <div className="w-full flex justify-between gap-[30px]">
                  <Inputs
                    defaultValue={fullname}
                    onValueChange={setFullname}
                    label={"Enter full name"}
                    type={"text"}
                    placeholder={"First Name"}
                    labelPlacement={"outside"}
                    width="100%"
                    required
                  />
                  <Inputs
                    defaultValue={email}
                    onValueChange={setEmail}
                    label={"Email"}
                    type={"email"}
                    placeholder={"Enter Last Name"}
                    labelPlacement={"outside"}
                    width="100%"
                    required
                  />
                </div>
                <div className="w-full flex justify-between gap-[30px]">
                  <Inputs
                    defaultValue={number}
                    onValueChange={setNumber}
                    label={"Phone Number"}
                    type={"text"}
                    placeholder={"Enter number"}
                    labelPlacement={"outside"}
                    width="100%"
                    required
                  />
                  <Inputs
                    defaultValue={link}
                    onValueChange={setLink}
                    label={"Link to Current Listings (Turo or other)"}
                    type={"text"}
                    placeholder={"Enter link"}
                    labelPlacement={"outside"}
                    width="100%"
                    required
                  />
                </div>
                <div className="w-full flex justify-between items-start gap-[30px]">
                  <Sel
                    label="Number of Vehicles in Fleet"
                    placeholder="Select"
                    selectedKeys={[selectedFleetNumber]}
                    onChange={(e) => setSelectedFleetNumber(e.target.value)}
                    required
                  >
                    {[...Array(10)].map((_, index) => {
                      const value = (index + 1).toString();
                      return (
                        <SelectItem
                          key={value}
                          value={value}
                          classNames={{
                            title:
                              "font-Mont text-[9px] md:text-[14px] text-black",
                          }}
                        >
                          {value}
                        </SelectItem>
                      );
                    })}
                  </Sel>
                  <Inputs
                    defaultValue={yearOfHosting}
                    onValueChange={setYearOfHosting}
                    label={"Years of Hosting Experience"}
                    type={"text"}
                    placeholder={"Enter number of years"}
                    labelPlacement={"outside"}
                    width="100%"
                    required
                  />
                </div>
                <div className="w-full flex justify-between items-start gap-[30px]">
                  <Sel
                    label="Biggest Frustration with Current Platform"
                    placeholder="Select"
                    selectedKeys={[selectedFrustration]}
                    onChange={(e) => setSelectedFrustration(e.target.value)}
                    required
                  >
                    {frustrationOptions.map(({ label, value }) => (
                      <SelectItem
                        key={value}
                        value={value}
                        classNames={{
                          title:
                            "font-Mont text-[9px] md:text-[14px] text-black",
                        }}
                      >
                        {label}
                      </SelectItem>
                    ))}
                  </Sel>
                  <div className="flex flex-col w-full gap-[8px]">
                    <label
                      htmlFor=""
                      className="font-Mont text-[9px] md:text-[14px] font-medium text-black"
                    >
                      Why are you interested in Rent Local?
                    </label>
                    <textarea
                      style={{ resize: "none" }}
                      placeholder="Type a short answer"
                      className="border-[#0000001A] text-[9px] md:text-[14px] text-black rounded-md border-1 hover:border-black/70 font-Mont h-[125px] w-full] p-[10px] outline-none"
                      onChange={(e) => setNote(e.target.value)}
                      required
                    />
                  </div>
                </div>
              </div>
              <div className="mt-[40px] w-fit flex mx-auto lg:ms-auto">
                <Button
                  onClick={submitForm}
                  className="bg-[#409D27] text-white w-[215px] justify-center px-[30px] py-[10px] rounded-[30px] text-[16px] !font-Mont flex md:py-[15px] font-normal md:font-semibold"
                >
                  Submit & Continue
                </Button>
              </div>
            </form>
          </div>
        </div>
        <div className="right lg:flex hidden w-[30%] h-[618px] flex-col gap-[24px]">
          <div className=" w-full h-[60%] overflow-hidden border-[5px] border-[#F4F4F4] rounded-[16px]">
            <img
              src={Images.topBg}
              className="w-full h-full object-cover object-bottom"
              alt=""
            />
          </div>
          <div className=" w-full h-[40%] overflow-hidden border-[5px] border-[#F4F4F4] rounded-[16px]">
            <img
              src={Images.bottomBg}
              className="w-full h-full object-cover object-bottom"
              alt=""
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplyForm;
