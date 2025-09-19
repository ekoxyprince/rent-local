import DateInput from "@/components/DateInput";
import InputTime from "@/components/InputTime";
import Inputs from "./Inputs";
import { useState } from "react";
import { Time } from "@internationalized/date";
import { parseDate } from "@internationalized/date";
import { Select, SelectItem } from "@nextui-org/react";
import Sel from "./Sel";
import Interval from "./Interval";
import Button from "./ui/Button";
import { Link } from "react-router-dom";
import { Country, State, City } from "country-state-city";
import { useMemo } from "react";
import toast from "react-hot-toast";

function Dates({ data, setData }) {
  const [firstname, setFirstName] = useState("");
  const [lastname, setLastName] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [pickupLoc, setPickupLoc] = useState("");
  const [dropOff, setDropOff] = useState("");
  const [dropOffDate, setDropOffDate] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("");
  const [selectedState, setSelectedState] = useState("");
  const [selectedCity, setSelectedCity] = useState("");
  function handlePickupDateChange(e) {
    const timeDifference =
      new Date(data.returnDate.toString()).getTime() / 1000 -
      new Date(e.toString()).getTime() / 1000;
    const interval = timeDifference / (60 * 60 * 24);
    if (interval < 0) return toast.error("Negative days are not allowed");
    setData((prev) => {
      return {
        ...prev,
        interval: interval,
        pickupDate: e,
      };
    });
  }
  function handleReturnDateChange(e) {
    const timeDifference =
      new Date(e.toString()).getTime() / 1000 -
      new Date(data.pickupDate.toString()).getTime() / 1000;
    const interval = timeDifference / (60 * 60 * 24);
    if (interval < 0) return toast.error("Negative days are not allowed");
    setData((prev) => {
      return {
        ...prev,
        interval: interval,
        returnDate: e,
      };
    });
  }
  // Prepare countries once
  const countryOptions = useMemo(() => {
    return Country.getAllCountries().map((country) => ({
      label: country.name,
      value: country.isoCode,
    }));
  }, []);

  // Prepare states when country changes
  const stateOptions = useMemo(() => {
    if (!data.country) return [];
    return State.getStatesOfCountry(data.country).map((state) => ({
      label: state.name,
      value: state.isoCode,
    }));
  }, [data.country]);

  // Prepare cities when state changes
  const cityOptions = useMemo(() => {
    if (!data.country || !data.state) return [];
    return City.getCitiesOfState(data.country, data.state).map((city) => ({
      label: city.name,
      value: city.name, // City has no isoCode, so use name
    }));
  }, [data.country, data.state]);

  return (
    <div className="">
      <h2 className="font-normal mb-[15px] text-[20px] text-[#965A3E] font-Pin pb-[3px] md:pb-[10px] border-b border-[#965A3E]">
        Customer Information
      </h2>
      <form action="" className="w-full ">
        <div className=" flex flex-col gap-[22px] md:gap-[26px]">
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
            <Inputs
              value={data.firstname}
              onValueChange={(e) => {
                setData((prev) => {
                  return { ...prev, firstname: e };
                });
              }}
              label={"First Name"}
              type={"text"}
              placeholder={"First Name"}
              labelPlacement={"outside"}
              width="100%"
              name="firstname"
            />
            <Inputs
              value={data.lastname}
              onValueChange={(e) => {
                setData((prev) => {
                  return { ...prev, lastname: e };
                });
              }}
              label={"Last Name"}
              type={"text"}
              placeholder={"Enter Last Name"}
              labelPlacement={"outside"}
              width="100%"
            />
          </div>
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
            <Inputs
              value={data.email}
              onValueChange={(e) => {
                setData((prev) => {
                  return { ...prev, email: e };
                });
              }}
              label={"Email"}
              type={"email"}
              placeholder={"Enter Email"}
              labelPlacement={"outside"}
              width="100%"
            />
            <Inputs
              value={data.number}
              onValueChange={(e) => {
                setData((prev) => {
                  return { ...prev, phone: e };
                });
              }}
              label={"Phone Number"}
              type={"text"}
              placeholder={"Enter number"}
              labelPlacement={"outside"}
              width="100%"
            />
          </div>
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
            <div className="lg:w-[50%] w-full flex flex-col gap-[20px]">
              {/* Country Select */}
              <Sel
                label="Country"
                placeholder="Select"
                selectedKeys={[data.country]}
                onChange={(e) => {
                  setSelectedCountry(e.target.value);
                  setSelectedState("");
                  setSelectedCity("");
                  setData((prev) => {
                    return {
                      ...prev,
                      country: e.target.value,
                      city: "",
                      state: "",
                    };
                  });
                }}
              >
                {countryOptions.map(({ label, value }) => (
                  <SelectItem
                    key={value}
                    value={value}
                    classNames={{ title: "font-Mont text-[14px] text-black" }}
                  >
                    {label}
                  </SelectItem>
                ))}
              </Sel>
            </div>
            <div className="lg:w-[50%] w-full flex flex-col gap-[20px]">
              {/* State Select */}
              <Sel
                label="State"
                placeholder="Select"
                selectedKeys={[data.state]}
                onChange={(e) => {
                  setSelectedState(e.target.value);
                  setSelectedCity("");
                  setData((prev) => {
                    return { ...prev, state: e.target.value, city: "" };
                  });
                }}
                isDisabled={!selectedCountry}
              >
                {stateOptions.map(({ label, value }) => (
                  <SelectItem
                    key={value}
                    value={value}
                    classNames={{ title: "font-Mont text-[14px] text-black" }}
                  >
                    {label}
                  </SelectItem>
                ))}
              </Sel>
            </div>
          </div>
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
            <div className="lg:w-[50%] w-full flex flex-col gap-[20px]">
              {/* City Select */}
              <Sel
                label="City"
                placeholder="Select"
                selectedKeys={[data.city]}
                onChange={(e) =>
                  setData((prev) => {
                    return { ...prev, city: e.target.value };
                  })
                }
                isDisabled={!selectedState}
              >
                {cityOptions.map(({ label, value }) => (
                  <SelectItem
                    key={value}
                    value={value}
                    classNames={{ title: "font-Mont text-[14px] text-black" }}
                  >
                    {label}
                  </SelectItem>
                ))}
              </Sel>
            </div>
            <div className="lg:w-[50%] w-full flex flex-col gap-[20px]">
              <Inputs
                value={data.zipCode}
                onValueChange={(e) => {
                  setData((prev) => {
                    return { ...prev, zipcode: e };
                  });
                }}
                label={"Zip Code"}
                type={"text"}
                placeholder={"Enter Zip Code"}
                labelPlacement={"outside"}
                width="100%"
              />
            </div>
          </div>
        </div>
        <h2 className="font-normal mb-[15px] mt-[40px] text-[20px] text-[#965A3E] font-Pin pb-[3px] md:pb-[10px] border-b border-[#965A3E]">
          Rent Details
        </h2>
        <div className=" flex flex-col gap-[12px] md:gap-[26px] relative">
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px]">
            <Inputs
              value={data.pickupLocation}
              onValueChange={(e) => {
                setData((prev) => {
                  return { ...prev, pickupLocation: e };
                });
              }}
              label={"Pick-up Location"}
              type={"text"}
              placeholder={"Enter Location"}
              labelPlacement={"outside"}
              width="100%"
            />
            <DateInput
              label={"Pick-up Date"}
              defaultValue={data.pickupDate}
              onChange={handlePickupDateChange}
            />
          </div>
          <div className="w-full flex md:flex-row flex-col justify-between gap-[22px] md:gap-[30px] mt-[10px] lg:mt-0">
            <Inputs
              value={data.returnLocation}
              onValueChange={(e) => {
                setData((prev) => {
                  return { ...prev, returnLocation: e };
                });
              }}
              label={"Drop-off Location"}
              type={"text"}
              placeholder={"Enter Location"}
              labelPlacement={"outside"}
              width="100%"
            />
            <DateInput
              label={"Drop-off Date"}
              defaultValue={data.returnDate}
              onChange={handleReturnDateChange}
            />
          </div>
        </div>
      </form>
    </div>
  );
}

export default Dates;
