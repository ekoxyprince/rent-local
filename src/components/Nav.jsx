import { Link, NavLink } from "react-router-dom";
import logo from "@/assets/images/comp-logo.png";
import Button from "@/components/ui/Button";
import { IoMdArrowDropdown } from "react-icons/io";
import { VscClose } from "react-icons/vsc";
import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLocation } from "react-router-dom";
import { useRef } from "react";
import { IoIosCloseCircle } from "react-icons/io";
import { Images } from "@/assets/Images";
function Nav() {
  // const serv = document.getElementById('serv');
  // serv.addEventListener('click', (e) =>{

  // })
  const [sidemenu, setSidemenu] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isOpen2, setIsOpen2] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(
    scrollY,
    [0, 100],
    ["rgba(0, 0, 0, 1)", "rgba(0, 0, 0, 1)"]
  );
  const { pathname } = useLocation();
  // const height = useTransform(scrollY, [0, 100], [120, 60]);
  const dropDown = () => {
    setIsOpen(!isOpen);
  };
  const dropDown2 = () => {
    setIsOpen2(!isOpen2);
  };
  const handle = () => {
    setSidemenu(false);
  };

  const zeez = document.querySelectorAll("#zee a");
  zeez.forEach((link) => {
    link.addEventListener("click", handle);
  });

  return (
    <div className=" w-full h-auto relative">
      <div>
        <motion.nav
          id="navigation"
          style={
            {
              // background,
              // height
            }
          }
        >
          <div className=" 2xl:max-w-[1440px] 2xl:px-[60px] mx-auto px-[25px] md:px-[25px] flex justify-between items-center py-[15px] md:py-[30px] md:pt-[45px] lg:pt-[30px]">
            <Link to="/">
              <h1 className="text-white font-Sallomae text-[25px] lg:text-[38.35px]">
                RENT LOCAL
              </h1>
            </Link>
            <ul className="nav-list navvy hidden xl:flex gap-[76px] text-white font-Mont font-medium">
              <NavLink className=" text-[15px] hover:text-gold" to="/">
                HOME
              </NavLink>
              <NavLink
                className=" text-[15px] hover:text-gold"
                to="/car-rental"
              >
                CARS
              </NavLink>
              <li
                className={`cursor-pointer flex relative items-center text-[14px] hover:text-gold ${
                  pathname === "/services" ? "text-gold" : "text-white"
                }`}
                onClick={() => {
                  dropDown();
                }}
                // id="sevr"
              >
                OUR SERVICES{""}
                <span
                  className={
                    isOpen
                      ? "ms-1 text-[18px] rotate-180 mt-[-2px]"
                      : "ms-1 text-[18px] mt-[-2px]"
                  }
                >
                  <IoMdArrowDropdown />
                </span>
                {isOpen && (
                  <div className="absolute w-[240px] z-10 whitespace-nowrap bg-white h-fit py-[7px] rounded-md top-[25px] right-0">
                    <Link
                      to="/car-rental/bronco"
                      className="text-black block hover:text-white hover:bg-[#409D27] py-[8px] px-[15px]  text-[15px] font-Cabin "
                    >
                      Bronco Car Rentals
                    </Link>
                    <Link
                      to="/car-rental/jeep"
                      className="text-black block hover:text-white hover:bg-[#409D27] py-[8px] px-[15px]  text-[15px] font-Cabin "
                    >
                      Jeep Car Rentals
                    </Link>
                    <Link
                      to="/car-rental/convertable"
                      className="text-black block hover:text-white hover:bg-[#409D27] py-[8px] px-[15px]  text-[15px] font-Cabin "
                    >
                      Convertible Car Rentals
                    </Link>
                    <Link
                      to="/experience"
                      className="text-black block hover:text-white hover:bg-[#409D27] py-[8px] px-[15px]  text-[15px] font-Cabin "
                    >
                      Experiences
                    </Link>
                  </div>
                )}
              </li>
              <NavLink className=" text-[15px] hover:text-gold" to="/about">
                ABOUT US
              </NavLink>
              <NavLink className=" text-[14px] hover:text-gold" to="/contact">
                CONTACT US
              </NavLink>
              <NavLink
                className=" text-[14px] hover:text-gold"
                to="/host-with-us"
              >
                HOST WITH US
              </NavLink>
            </ul>
            <label htmlFor="" className="tog xl:hidden block">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill=""
                viewBox="0 0 24 24"
                className="text-white w-[26px] h-[26px] stroke-current cursor-pointer"
                onClick={() => setSidemenu(true)}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                ></path>
              </svg>
            </label>
          </div>
        </motion.nav>

        {/* Side Menu */}
        <div className="">
          {/* <input id="my-drawer" type="checkbox" className="drawer-toggle" /> */}
          <div className=" w-full">
            <label
              htmlFor=""
              aria-label=""
              onClick={() => setSidemenu(false)}
              className={`overlay bg-black/50 w-full h-full fixed top-0 left-0 z-[20] translate-x-[-100%] ${
                sidemenu ? "translate-x-[0%]" : "translate-x-[-100%]"
              }`}
            ></label>
            <ul
              className={`menu w-full bg-white overflow-hidden top-0 py-[50px] px-[30px] fixed z-[100] h-full text-base-content translate-x-[-100%] transition-all duration-300 ease-in-out ${
                sidemenu ? "translate-x-[0%]" : "translate-x-[-100%]"
              }`}
            >
              <img
                src={Images.faqYellowflower}
                className="absolute right-[-20px] top-[110px] w-[140px] transform scale-x-[-1]"
                alt=""
              />
              <img
                src={Images.faqGreenflower}
                className="absolute left-[-20px] bottom-[-10px] w-[140px] transform scale-x-[-1]"
                alt=""
              />
              <div className="logo mt-[10px] mb-[45px] flex justify-between items-center w-full">
                <div className="">
                  <h1 className="font-Sallomae text-[25.57px] text-[#409D27]">
                    RENT LOCAL
                  </h1>
                </div>

                <label
                  htmlFor="my-drawer"
                  aria-label="close sidebar"
                  className=""
                >
                  <IoIosCloseCircle
                    onClick={() => setSidemenu(false)}
                    className="text-[#409D27] text-[25px] cursor-pointer"
                  />
                </label>
              </div>
              <div
                id="zee"
                className="flex flex-col gap-[35px] font-Mont font-medium text-[#965A3E] items-start md:items-center text-[16px] tracking-wide"
              >
                <NavLink className="" to="/">
                  Home
                </NavLink>
                <NavLink className="" to="/car-rental">
                  Cars
                </NavLink>
                <li
                  className=" cursor-pointer flex-row flex items-center relative w-full justify-start md:justify-center"
                  onClick={dropDown2}
                >
                  Our Services{" "}
                  <span className="ms-1 text-[16px] p-0">
                    <IoMdArrowDropdown />
                  </span>
                  {isOpen2 && (
                    <div className="absolute memmy flex flex-col w-full hover:bg-white left-[48%] translate-x-[-50%] z-10 whitespace-nowrap bg-white h-fit py-[7px] px-[0] rounded-md top-[25px] right-0">
                      <Link
                        to="/car-rental/bronco"
                        className="text-black block hover:text-white hover:bg-[#409D27] w-full py-[8px] px-[15px]  text-[14px] font-Mont "
                      >
                        Bronco Car Rentals
                      </Link>
                      <Link
                        to="/car-rental/jeep"
                        className="text-black block hover:text-white hover:bg-[#409D27] w-full py-[8px] px-[15px]  text-[14px] font-Mont "
                      >
                        Jeep Car Rentals
                      </Link>
                      <Link
                        to="/car-rental/convertable"
                        className="text-black block hover:text-white hover:bg-[#409D27] w-full py-[8px] px-[15px]  text-[14px] font-Mont "
                      >
                        Convertible Car Rentals
                      </Link>
                      <Link
                        to="/experience"
                        className="text-black block hover:text-white hover:bg-[#409D27] w-full py-[8px] px-[15px]  text-[14px] font-Mont "
                      >
                        Experiences
                      </Link>
                    </div>
                  )}
                </li>
                <NavLink className="" to="/about">
                  About Us
                </NavLink>
                <NavLink className="" to="/contact">
                  Contact Us
                </NavLink>

                <Link to="/host-with-us" className="">
                  Host with Us
                </Link>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nav;
