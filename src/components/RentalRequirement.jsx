import RequirementCard from "./RequirementCard";
import "./rental.css";
import logo1 from "@/assets/images/license-icon.png";
import logo2 from "@/assets/images/insurance-icon.png";
import logo3 from "@/assets/images/credit-card-icon.png";
import logo4 from "@/assets/images/pick-up-icon.png";
import car from "@/assets/images/car-big.png";

function RentalRequirement() {
  const cardData = [
    {
      icon: logo1,
      heading: "DRIVERS LICENSE",
      para: "Renters must be 21+ and a valid Drivers License",
    },
    {
      icon: logo2,
      heading: "INSURANCE",
      para: "All renters must have valid Matching Insurance",
    },
    {
      icon: logo3,
      heading: "CREDIT CARD",
      para: "Valid credit card matching the drivers license",
    },
    {
      icon: logo4,
      heading: "DROP OFF | PICK UP",
      para: "Schedule Drop off & Pick Up date and times",
    },
  ];
  return (
    <div className="mt-[40px] md:mt-[50px] px-[25px] md:px-[60px] 2xl:p-0">
      <section className="2xl:max-w-[1440px] mx-auto">
        <h1 className="font-Cabin text-center font-semibold text-headingFs md:text-[42px] text-[#020202]">
          Rental Requirements
        </h1>
        <div className="relative mt-[15px] md:mt-[40px] gap-y-[20px] md:gap-y-[40px] flex justify-center items-center">
          <div className="left left-0 lg:left-[110px] bottom-[-20px] md:bottom-[unset] absolute w-[100%] sm:w-[45%] lg:w-[39%] flex flex-col gap-[10px] md:gap-[20px]">
            {cardData.map((data, index) => {
              return (
                <RequirementCard
                  icon={data.icon}
                  heading={data.heading}
                  para={data.para}
                  key={index}
                />
              );
            })}
          </div>
          <div className="right w-[95%] sm:w-[90%] md:w-[80%] lg:max-w-[740px] ms-auto rounded-[8px] md:rounded-[24px] min-h-[450px] sm:min-h-[500px] lg:min-h-[636px] lg:ps-[111px] md:pe-[44px] bg-[#F5F5F5] flex justify-end items-start sm:items-center">
            <img className="w-[360px] sm:w-[350px] md:w-[600px] lg:w-[770px]" src={car} alt="" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default RentalRequirement;
