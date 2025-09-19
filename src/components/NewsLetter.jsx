import sky from "@/assets/images/about-sky.png";
import limo from "@/assets/images/limo.png";
import { Input } from "@nextui-org/react";
import { MdEmail } from "react-icons/md";
import Button from "./ui/Button";

function NewsLetter() {
  return (
    <div className="relative">
      <div className="top min-h-[290px] sm:min-h-[350px] lg:min-h-[520px] px-[25px]  overflow-hidden bg-[url(./assets/images/about-sky.png)]">
        <div className="content w-full mt-[30px] md:mt-[40px]">
          <p className=" font-syne text-[18px] w-[68%] mb-[0px] mx-auto text-center">
            NEWSLETTER
          </p>
          <h1 className=" font-Cabin font-bold text-[20px] md:text-[35px] lg:text-[45px] w-full text-center mx-auto">
            Subscribe To Our Newsletter For New Updates
          </h1>
          <form className="max-w-[600px] w-full mx-auto mt-[15px] md:mt-[30px] relative" action="">
            <label className="input input-bordered flex items-center gap-2 border-[#192026] border-2 h-[45px] md:h-[55px]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 16 16"
                fill="currentColor"
                className="h-5 w-5 opacity-70"
              >
                <path d="M2.5 3A1.5 1.5 0 0 0 1 4.5v.793c.026.009.051.02.076.032L7.674 8.51c.206.1.446.1.652 0l6.598-3.185A.755.755 0 0 1 15 5.293V4.5A1.5 1.5 0 0 0 13.5 3h-11Z" />
                <path d="M15 6.954 8.978 9.86a2.25 2.25 0 0 1-1.956 0L1 6.954V11.5A1.5 1.5 0 0 0 2.5 13h11a1.5 1.5 0 0 0 1.5-1.5V6.954Z" />
              </svg>
              <input type="text" className="grow" placeholder="Email" />
              <Button className='bg-[#192026] text-white rounded-md leading-[12px] md:leading-[1rem] right-[7px] md:right-[10px] absolute'>
                SEND
              </Button>
            </label>
          </form>
        </div>
      </div>
      <section className="px-[25px] min-h-[80px] sm:min-h-[80px] lg:min-h-[160px] bg-[#192026] relative">
        <img
          src={limo}
          alt=""
          className="w-[95%] sm:w-[85%] md:w-[73%] absolute top-[-80px] sm:top-[-110px] md:top-[-150px] lg:top-[-210px] left-[50%] translate-x-[-50%]"
        />
      </section>
    </div>
  );
}

export default NewsLetter;
