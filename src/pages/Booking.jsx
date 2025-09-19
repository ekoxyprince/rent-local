import Customer from "@/components/Customer";
import Dates from "@/components/Dates";
import PersonalInfo from "@/components/PersonalInfo";
import Summary from "@/components/Summary";
import Vehicles from "@/components/Vehicles";
import { Outlet } from "react-router-dom";
import { Images } from "@/assets/Images";
import Submit from "@/components/Submit";
import Overlay from "@/components/Overlay";
import { useSearchParams } from "react-router-dom";
import { fetchApi } from "@/services/api";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { parseDate } from "@internationalized/date";
import { postApi } from "@/services/api";

function Booking() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const [isCar, setIsCar] = useState(false);
  const [car, setCar] = useState(null);
  const navigate = useNavigate();
  const [data, setData] = useState({
    firstname: "",
    lastname: "",
    city: "",
    country: "",
    state: "",
    email: "",
    phone: "",
    zipcode: "",
    pickupLocation: "",
    interval: 0,
    pickupDate: parseDate(new Date().toISOString().slice(0, 10)),
    returnLocation: "",
    returnDate: parseDate(new Date().toISOString().slice(0, 10)),
    insurancePolicyNumber: "",
    driverLicenseNumber: "",
    licenseCompany: "",
    dateOfBirth: "",
  });
  const [images, setImages] = useState({
    licenseImageFront: null,
    licenseImageBack: null,
    insuranceImage: null,
  });
  useEffect(() => {
    fetchApi(`/api/car/${id}`)
      .then((resp) => {
        setIsCar(true);
        setCar(resp.data);
      })
      .catch((err) => {
        navigate("/car-rental");
        toast.error("The selected car is unavailable");
      });
  }, []);
  const handleSubmit = () => {
    const formData = new FormData();
    const filteredKey = Object.keys(data);
    const filteredValue = Object.values(data);
    const imageArr = Object.values(images);
    formData.append("id", id);
    filteredKey.forEach((d, i) => {
      formData.append(`${filteredKey[i]}`, `${filteredValue[i]}`);
    });
    for (let i = 0; i < imageArr.length; i++) {
      if (imageArr[i]) {
        formData.append("image", imageArr[i]);
      }
    }
    toast.promise(
      postApi("/api/checkout", formData, {
        headers: {
          "Content-Type": "multipart-formdata",
        },
      }),
      {
        loading: "Placing Order...",
        success: (resp) => {
          window.location.href = resp.data.authorization_url;
          return resp.message;
        },
        error: (err) => err.message,
      }
    );
  };
  return (
    <div>
      {!isCar ? <Overlay /> : null}
      <div
        className="top w-full bg-cover bg-center py-[20px] md:py-[30px] pb-[50px] md:pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>
      <div className="relative items-start h-fit pt-[30px] md:pt-[50px] pb-[35px] md:pb-[40px] px-[25px] md:px-[60px] mx-auto  2xl:max-w-[1440px] lg:flex w-full gap-[50px]">
        <div className="pb-[30px] md:pb-[0px] lg:w-[65%]">
          <Dates data={data} setData={setData} />
        </div>
        <div className="w-[35%] lg:block hidden">
          <Summary data={data} car={car} />
        </div>
      </div>
      <div className="w-full overflow-hidden">
        <div className="w-[1539px] lg:w-full">
          <img src={Images.patternGreen} alt="" />
        </div>
      </div>
      <div className="w-full mt-[40px] px-[0px] lg:px-[60px]">
        <div className="pb-[20px] md:pb-[70px] lg:w-[65%] px-[25px]">
          <PersonalInfo
            data={data}
            setData={setData}
            images={images}
            setImages={setImages}
            onSubmit={handleSubmit}
          />
        </div>
      </div>
      <div className="w-full px-[25px] md:px-[60px] mt-[30px]  lg:hidden block">
        <Summary data={data} car={car} />
      </div>
      <div className="my-[50px] w-fit mx-auto lg:hidden flex">
        <Submit onPress={handleSubmit} />
      </div>
    </div>
  );
}

export default Booking;
