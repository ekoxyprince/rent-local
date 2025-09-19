import car from "@/assets/images/car.jpeg";
import SearchForm from "./SearchForm";
import { Images } from "@/assets/Images";


function Header() {
  return (
    <div className="bg-cover bg-center h-[571px] md:h-full  relative z-20">
      <img
        src={Images.headerBg}
        className="w-full h-[571px] md:h-full object-cover absolute"
        alt=""
      />
      <div className="xl:max-w-[1440px] mx-auto px-[25px] md:px-[60px] mb-[0px] pt-[117px] md:pt-[136px] w-full ">
        <section className="w-full flex flex-col h-fit  relative">
          <h1 className="text-white text-[28px] md:text-[48px] mb-[30px] md:mb-[45px] text-center mt-[70px] lg:mt-[100px] font-Pin uppercase font-normal max-w-full md:max-w-[700px] w-full mx-auto leading-[100%]">
            Drive Local. Rent Local.{" "}
            <span className="text-gold">Ride with Aloha.</span>
          </h1>
          <p className="font-Mont uppercase text-white xx:w-[95%] md:max-w-[350px] text-[15px] md:text-[16px] leading-[24px] md:leading-[40px] text-center mx-auto">
            Want to experience the real Hawaii? Rent from the people who live
            here.
          </p>
          <div className="w-full mx-auto mt-[50px] md:mt-[64px] md:mb-[63px]">
            <div className="car-rental-form-hold rounded-md md:rounded-[16px] h-fit md:max-w-[95%] xl:max-w-[90%] w-full mx-auto  py-[20px] px-[15px] md:px-[24px] md:py-[28px]">
              <SearchForm />
            </div>
          </div>
        </section>
        <div className="hidden lg:flex flex-col items-end justify-center gap-y-[30px] pb-[100px]">
          <h3 className=" text-white font-Pin text-[18px] uppercase !font-normal">
            Keep the Aloha Local.
          </h3>
          <div className="yellow-line border-[3px] border-[#FFE600] rounded-[8px] w-[500px]"></div>
        </div>
      </div>
    </div>
  );
}

export default Header;
