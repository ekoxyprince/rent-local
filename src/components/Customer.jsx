import React from "react";
import BookingHeader from "./BookingHeader";
import AvaliabilityCard from "./AvaliabilityCard";
import img from "@/assets/images/bently1.webp";
import Checkout from "./Checkout";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";
import Buttons from "@/components/ui/Button";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@nextui-org/react";
import { Link } from "react-router-dom";
function Customer() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const Data = [
    {
      title: "Pickup Date",
      info: "07/07/2024",
    },
    {
      title: "Pickup Time",
      info: "1:16 PM",
    },
    {
      title: "Return Date",
      info: "07/08/2024",
    },
    {
      title: "Return Time",
      info: "1:16 PM",
    },
    {
      title: "Pickup Location",
      info: "Team Exotic",
    },
    {
      title: "Return Location",
      info: "Team Exotic",
    },
  ];
  const Datas = [
    {
      title: "First Name",
      info: "Danny",
    },
    {
      title: "Middle Name",
      info: "Cyber",
    },
    {
      title: "Last Name",
      info: "Ibekwe",
    },
    {
      title: "Email Address",
      info: "example@gmail.com",
    },
    {
      title: "Phone Number",
      info: "(802) 243-3849",
    },
    {
      title: "City",
      info: "Southfield",
    },
    {
      title: "State",
      info: "Michigan",
    },
    {
      title: "Zip",
      info: "48086",
    },
    {
      title: "Country",
      info: "United States",
    },
  ];

  const stripePromise = loadStripe("pk_test_6pRNASCoBOKtIshFeQd4XMUh");

  const options = {
    mode: "payment",
    amount: 1099,
    currency: "usd",
    // Fully customizable with appearance API.
    appearance: {
      /*...*/
    },
  };
  return (
    <div className="">
      <BookingHeader title="Date & Time">
        <div className="ziddy gap-y-[20px]  md:gap-y-[40px] gap-[20px]">
          {Data.map((data, index) => {
            const { title, info } = data;
            return (
              <div key={index}>
                <h4 className="font-semibold font-Jost text-[15px]">{title}</h4>
                <p className="font-Cabin text-[14px] font-normal mt-[3px]">
                  {info}
                </p>
              </div>
            );
          })}
        </div>
      </BookingHeader>
      <BookingHeader title="Selected Vehicle Class">
        <AvaliabilityCard className="bg-transparent">
          <div className="left flex xl:flex-row flex-col gap-[10px] md:gap-[20px] w-[100%] xl:w-[70%] h-full">
          <div className="img-hold overflow-hidden h-[200px] w-full md:h-full xl:max-w-[280px]">
              <img
                src={img}
                alt=""
                className="w-full md:max-w-full h-full object-cover"
              />
            </div>
            <div className="texts flex flex-col justify-center w-full md:pt-[8px] md:pb-[20px] md:px-[10px] xl:px-0">
              <h2 className="text-[20px] md:text-[30px] font-Jost text-black md:mb-[10px]">
                Bentley Bentayga
              </h2>
            </div>
          </div>
          <div className="right flex flex-col md:items-center w-full md:w-[40%] xl:w-[20%] md:px-[10px] xl:px-0">
            <h5 className=" font-medium font-Jost text-black text-[20px] md:text-[27px]">
              $1,128.75 <span className="text-[14px] text-black/70">/ day</span>
            </h5>
            <div className=" font-Cabin text-[14px] text-black/90">
              $1,128.75 total for 1 Day
            </div>
            <div className=" font-Cabin text-[16px] text-black">
              Excl. taxes & insurance(s)
            </div>
          </div>
        </AvaliabilityCard>
      </BookingHeader>
      <BookingHeader title="Driver's License">
        <div className="ziddy gap-y-[20px]  md:gap-y-[40px] gap-[20px]">
          <div>
            <h4 className="font-semibold font-Jost text-[15px]">DL Number</h4>
            <p className="font-Cabin text-[14px] font-normal mt-[3px]">
              2344d23e23123
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-Jost text-[15px]">
              Expiration Date
            </h4>
            <p className="font-Cabin text-[14px] font-normal mt-[3px]">
              01/02/2025
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-Jost text-[15px]">File Upload</h4>

            <div className=" mt-[3px] w-[75px] h-[65px] overflow-hidden">
              <img className=" w-full h-full object-cover" src={img} alt="" />
            </div>
          </div>
        </div>
      </BookingHeader>
      <BookingHeader title="Customer Information">
        <div className="ziddy gap-y-[20px]  md:gap-y-[40px] gap-[20px]">
          {Datas.map((data, index) => {
            const { title, info } = data;
            return (
              <div key={index}>
                <h4 className="font-semibold font-Jost text-[15px]">{title}</h4>
                <p className="font-Cabin text-[14px] font-normal mt-[3px]">
                  {info}
                </p>
              </div>
            );
          })}
        </div>
      </BookingHeader>
      <BookingHeader title="Insurance Information">
        <div className="ziddy gap-y-[20px]  md:gap-y-[40px] gap-[20px]">
          <div>
            <h4 className="font-semibold font-Jost text-[15px]">
              Insurance Company
            </h4>
            <p className="font-Cabin text-[14px] font-normal mt-[3px]">
              qeweqwe
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-Jost text-[15px]">
              Policy Number
            </h4>
            <p className="font-Cabin text-[14px] font-normal mt-[3px]">
              234132424234324
            </p>
          </div>
          <div>
            <h4 className="font-semibold font-Jost text-[15px]">File Upload</h4>

            <div className=" mt-[3px] w-[75px] h-[65px] overflow-hidden">
              <img className=" w-full h-full object-cover" src={img} alt="" />
            </div>
          </div>
        </div>
      </BookingHeader>
      <Button
        className="bg-sec rounded-md text-white w-full px-[10px] text-[15px] md:mt-[20px] md:text-[16px] md:h-[50px] whitespace-nowrap md:px-[25px] md:w-[160px] font-outfit font-semibold hover:bg-sec"
        onPress={onOpen}
      >
        Checkout
      </Button>
      <Modal placement="center" size="1xl" isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Checkout
              </ModalHeader>
              <ModalBody>
                <Elements stripe={stripePromise} options={options}>
                  <Checkout onPress={onClose}/>
                </Elements>
              </ModalBody>
            </>
          )}
        </ModalContent>
      </Modal>

      <Link to="/booking/personal-information" className="w-fit flex me-auto">
        <Button className="bg-[gray] rounded-md text-white h-[30px] md:h-auto px-[10px] text-[15px] font-Cabin mt-[30px] flex md:py-[7px] font-normal md:font-normal">
          Prev
        </Button>
      </Link>
    </div>
  );
}

export default Customer;
