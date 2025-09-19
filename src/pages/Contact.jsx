import { Images } from "@/assets/Images";
import Button from "@/components/ui/Button";
import WhyUs from "@/components/WhyUs";
import { Link } from "react-router-dom";
import Gallery from "./Gallery";
import Inputs from "@/components/Inputs";
import TextArea from "@/components/TextArea";
import { Textarea } from "@nextui-org/react";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaEnvelope } from "react-icons/fa";
import { FaPhoneAlt } from "react-icons/fa";
import CarRentalHuston from "@/components/CarRentalMiami";
import { useState } from "react";
import { postApi } from "@/services/api";
import toast from "react-hot-toast";

function Contact() {
  const styling = {
    inputWrapper: `border-black/70 rounded-md border-1 hover:border-black/70 font-Mont h-[125px] w-full]`,
    label: "font-Mont text-[14px] font-medium text-black",
  };
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  function handleChange(name, value) {
    setForm((prev) => {
      return {
        ...prev,
        [name]: value,
      };
    });
  }
  async function handleSubmit(e) {
    e.preventDefault();
    const values = Object.values(form);
    if (values.includes("")) {
      return toast.error("All fields are required");
    }
    await toast.promise(postApi("/api/message", form), {
      loading: "sending message...",
      success: (data) => {
        return "Message Sent";
      },
      error: "An error occured",
    });
    form({
      name: "",
      email: "",
      phone: "",
      message: "",
    });
  }
  return (
    <div className="car-rental !bg-white">
      <section
        style={{ backgroundImage: `url(${Images.contactBG})` }}
        className="flex flex-col items-center banner pt-[200px] md:pt-[206.68px] bg-bottom md:bg-center bg-cover pb-[150px]"
      >
        <h1 className="mx-auto mb-[20px] md:max-w-[674px] w-full text-center font-normal font-Pin text-[30px] md:mt-[45px] leading-[100%] uppercase text-white">
          Contact <span className="text-[#FFE600]">US</span>
        </h1>
      </section>
      <div>
        <div className="car-make w-full px-[25px] lg:px-[60px] py-[50px] md:py-[76px] relative overflow-hidden">
          <img
            src={Images.yellowFlower}
            className="absolute left-[-10px] lg:block hidden top-[-95px] w-[350px]"
            alt=""
          />
          <img
            src={Images.greenFlower}
            className="absolute right-[-10px] lg:block hidden top-[-95px] w-[350px]"
            alt=""
          />
          <div className="mx-auto mt-[20px] md:mt-[20px]">
            <section className="">
              <div className="flex flex-col justify-center items-center gap-[16px]">
                <img src={Images.treeIcon} alt="" />

                <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full max-w-[312px] xs:w-[80%] md:text-[40px] text-[#409D27] leading-[114.9%] ">
                  Get In <span className="text-[#965A3E]">Touch</span>
                </h1>
              </div>
              <div className="mt-[30px] bord lg:max-w-[90%] mx-auto w-full gap-[32px] md:gap-[35px] h-fit lg:h-[667px] flex lg:flex-row flex-col justify-between bg-white py-[10px] px-[12px] rounded-[10px]">
                <div className="left flex flex-col justify-between lg:w-[45%] overflow-hidden md:p-[40px] p-[20px] rounded-[10px] lg:h-full relative bg-[#C2E2B9]">
                  <div className="top">
                    <h1 className="font-Sallomae text-[26.36px] mg:text-left text-center md:text-[40px] text-[#409D27] tracking-[12%] mb-[20px] md:mb-[17px]">
                      Contact Information
                    </h1>
                    <p className="font-Mont text-[13px] md:text-[14px] text-black">
                      Feel free to contact us.
                    </p>
                    <div className="contact mt-[20px] md:mt-[40px] md:ps-[12px] flex flex-col gap-[24px] md:gap-[49px]">
                      <span className="flex gap-[12px] md:gap-[17px] items-center">
                        <FaPhoneAlt className="text-[20px] md:text-[30px] text-black" />
                        <p className="font-Mont text-[14px] md:text-[15.65px] text-black">
                          713-000-0000
                        </p>
                      </span>
                      <span className="flex gap-[12px] md:gap-[17px] items-center">
                        <FaEnvelope className="text-[20px] md:text-[30px] text-black" />
                        <p className="font-Mont text-[14px] md:text-[15.65px] text-black">
                          info@rentlocal.com
                        </p>
                      </span>
                    </div>
                  </div>
                  <div className="bottom relative z-10 md:mt-auto mt-[70px]">
                    <div className="ic relative z-10 flex text-[#965A3E] gap-[20px] text-[17px] md:text-[20px]">
                      <Link>
                        <FaFacebookF />
                      </Link>
                      <Link>
                        <FaTwitter />
                      </Link>
                      <Link>
                        <FaInstagram />
                      </Link>
                    </div>
                  </div>
                  <span className="lg:block hidden ellipse w-[269px] before:w-[138px] before:h-[138px] before:absolute before:left-[-28px] before:top-[-26px] before:rounded-[50%] before:bg-[#FFFFFF1F] h-[269px] rounded-[50%] bg-[#FFFFFF1F] absolute right-[60px] bottom-[-86px]"></span>
                </div>
                <form
                  onSubmit={handleSubmit}
                  action=""
                  className="lg:w-[55%] md:p-[40px]  p-[12px] bg-white"
                >
                  <div className="flex flex-col gap-[26px]">
                    <Inputs
                      defaultValue={""}
                      onValueChange={handleChange.bind(this, "name")}
                      label={"Name"}
                      type={"text"}
                      placeholder={"Enter name"}
                      labelPlacement={"outside"}
                      className={"!border-[#0000001A]"}
                      width="100%"
                    />
                    <Inputs
                      defaultValue={""}
                      onValueChange={handleChange.bind(this, "email")}
                      label={"Email"}
                      type={"email"}
                      placeholder={"Enter email"}
                      labelPlacement={"outside"}
                      className={"!border-[#0000001A]"}
                      width="100%"
                    />
                    <Inputs
                      defaultValue={""}
                      onValueChange={handleChange.bind(this, "phone")}
                      className={"!border-[#0000001A]"}
                      label={"Phone Number"}
                      type={"text"}
                      placeholder={"Enter phone number"}
                      labelPlacement={"outside"}
                      width="100%"
                    />
                    <div className="flex flex-col gap-[8px]">
                      <label
                        htmlFor=""
                        className="font-Mont text-[14px] font-medium text-black"
                      >
                        Message
                      </label>
                      <textarea
                        style={{ resize: "none" }}
                        placeholder="Enter your message"
                        className="border-[#0000001A] text-[14px] text-black rounded-md border-1 hover:border-black/70 font-Mont h-[125px] w-full] p-[10px] outline-none"
                        onChange={(e) =>
                          setForm((prev) => ({
                            ...prev,
                            message: e.target.value,
                          }))
                        }
                      />
                    </div>
                  </div>
                  <Button className="bg-[#409D27] text-white w-[150px] mt-[40px] justify-center px-[30px] py-[px] rounded-[30px] text-[16px] font-Mont flex md:py-[10px] font-normal md:font-semibold">
                    Submit
                  </Button>
                </form>
              </div>
            </section>
          </div>
        </div>
        <CarRentalHuston />
      </div>
    </div>
  );
}

export default Contact;
