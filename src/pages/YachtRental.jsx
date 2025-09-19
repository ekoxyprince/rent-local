import { Link } from "react-router-dom";
import { IoMdStar } from "react-icons/io";
import Button from "@/components/ui/Button";
import Preview from "@/components/Preview";
import yacht from "@/assets/images/single-yacht4.jpg";
import yacht2 from "@/assets/images/single-yacht2.jpg";
import yacht3 from "@/assets/images/single-yacht5.jpg";
import yacht4 from "@/assets/images/single-yacht7.jpg";
import yacht5 from "@/assets/images/single-yacht6.jpg";
import YachtDescription from "@/components/YachtDescription";
import RequireHold from "@/components/RequireHold";
import YatchCustomerFeedback from "@/components/YatchCustomerFeedback";
import FreeShuttle from "@/components/FreeShuttle";
import YatchDetailsFaq from "@/components/YatchDetailsFaq";
import MoreFleet from "@/components/MoreFleet";
function YachtRental() {
   
    const yachtImages = [
        {
            image: yacht,
        },
        {
            image: yacht2,
        },
        {
            image: yacht3,
        },
        {
            image: yacht4,
        },
        {
            image: yacht5,
        }
    ]
    
  return (
    <div className="yacht-rental mt-[85px] md:mt-[150px]">
      <div className="px-[25px] md:px-[60px] mx-auto 2xl:px-0 2xl:max-w-[1440px]">
        <div className="details mb-[25px] md:flex-row flex-col flex gap-[15px] md:gap-3 justify-between md:items-center">
          <div>
            <h1 className=" font-outfit text-[25px] md:text-[30px] font-semibold mb-[5px] ">
              Private Yacht <span className="text-[#727272]">Rental</span>
            </h1>
            <div className="font-Cabin text-black text-[13px] md:text-[16px] flex gap-[15px] md:gap-[17px] items-center">
              <p>MSRP $218,000</p>

              <div className="line w-[2px] h-[16px] bg-black/50"></div>
              <p className="text-[#727272] text-[11px] md:text-[13px] flex items-center gap-1">
                {" "}
                <div className="flex">
                  <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
                  <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
                  <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
                  <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
                  <IoMdStar className="text-[15px] md:text-[20px] text-[#FFD700]" />
                </div>{" "}
                <span>(94 REVIEWS)</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-5">
            <Button className="uppercase bg-sec px-[10px] md:px-[30px] hover:bg-[#00366F] text-white rounded-lg md:font-normal">
              <Link>Rent Yacht</Link>
            </Button>
          </div>
        </div>
        <Preview>
        {yachtImages.map((data, index) =>{
          return <div key={index}>
          <img className="" src={data.image} />
        </div>
        })}
        </Preview>
        <section className="description mt-[30px] md:mt-[40px] text-headingFs md:text-[27px]">
          <h1 className="heading font-outfit font-semibold pb-[10px] border-b-1 border-black/30">
            Description
          </h1>
          <YachtDescription />
        </section>
      </div>
      <RequireHold ItemName={'Private Yacht'} />
      <YatchCustomerFeedback />
      <FreeShuttle title={'Private Yacht'} />
      <YatchDetailsFaq />
      <MoreFleet />
    </div>
  );
}

export default YachtRental;
