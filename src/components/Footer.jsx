import logo from "@/assets/images/comp-logo.png";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { Images } from "@/assets/Images";
import { IoMailOutline } from "react-icons/io5";

function Footer() {
  return (
    <footer
      style={{ backgroundImage: `url(${Images.footerBg})` }}
      className="px-[25px] md:px-[100px] py-[35px] md:py-[50px]  bg-cover bg-center"
    >
      <section className="2xl:max-w-[1440px] mx-auto">
        <footer className="footer text-base-content flex justify-between">
          <aside>
            <div className="logo">
              <h1 className="text-white font-Sallomae tracking-[4%] leading-[120%] w-[53px] text-[38.35px]">
                RENT LOCAL
              </h1>
              <p className="font-Mont text-[16.5px] font-medium leading-[100%] uppercase text-white mt-[13px] mb-[10px]">
                fOLLOW US ON
              </p>
            </div>
            <nav className="">
              <div className="grid grid-flow-col gap-[14.9px]">
                <Link>
                  <img className="w-[32.11px]" src={Images.footerIc1} alt="" />
                </Link>
                <Link>
                  <img className="w-[32.11px]" src={Images.footerIc2} alt="" />
                </Link>
                <Link>
                  <img className="w-[25px]" src={Images.footerIc3} alt="" />
                </Link>
              </div>
            </nav>
          </aside>
          <nav className="text-white font-syne text-[15px] gap-[29px]">
            <h6 className=" font-Mont font-semibold text-[14px] text-[#FFE600] uppercase">
              Links
            </h6>
            <Link to="/" className="link link-hover">
              HOME
            </Link>
            <Link to="/car-rental" className="link link-hover">
              CARS
            </Link>
            <Link to="/about" className="link link-hover">
              ABOUT US
            </Link>
            <Link to="/contact" className="link link-hover">
              CONTACT US
            </Link>
          </nav>
          <nav className="text-white font-syne text-[15px] gap-[29px]">
            <h6 className=" font-Mont font-semibold text-[14px] text-[#FFE600] uppercase">
              Support
            </h6>
            <Link to="/faq" className="link link-hover">
              FAQ’s
            </Link>
            <Link to="/blogs" className="link link-hover">
              blogs
            </Link>
          </nav>
          <nav className="text-white font-syne text-[15px] gap-[29px]">
            <h6 className=" font-Mont font-semibold text-[14px] text-[#FFE600] uppercase">
              LEGAL
            </h6>
            <Link to="/" className="link link-hover">
              privACY policy
            </Link>
          </nav>
        </footer>
        <footer className="footer flex justify-between items-end text-base-content mt-[20px] md:mt-[50px] pt-4 font-syne w-full">
          <div className="relative w-[326px]">
            <h3 className="font-Mont text-white font-medium text-[16px] mb-[10px]">
              NEWS LETTER
            </h3>
            <form action="" className="w-full relative">
              <input
                className="border-b-[1px] w-full border-white bg-transparent py-[10px] text-[14px] text-white font-normal font-Mont outline-none"
                type="email"
                placeholder="Email address"
              />
              <IoMailOutline className="text-[23px] text-white absolute right-0 top-[50%] translate-y-[-50%]" />
            </form>
          </div>
          <p className="font-Mont font-medium text-white ">
            RENT LOCAL. ALL RIGHTS RESERVED
          </p>
        </footer>
      </section>
    </footer>
  );
}

export default Footer;
