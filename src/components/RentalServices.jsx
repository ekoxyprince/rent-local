import image1 from "@/assets/images/serv1.webp";
import image2 from "@/assets/images/serv2.webp";
import image3 from "@/assets/images/serv3.webp";
import image4 from "@/assets/images/serv4.webp";
import image5 from "@/assets/images/serv5.webp";
import image6 from "@/assets/images/serv6.webp";
import ServicesCard from "./ServicesCard";
import { FaArrowRight } from "react-icons/fa6";
import { Link } from "react-router-dom";
import Button from "./ui/Button";

function RentalServices({ para, title }) {
  const serivcesData = [
    {
      icon: image1,
      title: "Corporate Exotic Car Rental",
      details:
        "Make reservations for our exotic cars and luxury cars for your professional business and corporate events. We allow businesses to put decals on our exotic cars",
      ButtonText: "CORPORATE CAR RENTAL",
      URL: "/services/corporate-car-rental",
    },
    {
      icon: image2,
      title: "Event Exotic Car Rental",
      details:
        "We are the top supplier for exotic car rallies and events. If you are interested in showing up to see our exotic cars feel free to contact us for our favorites",
      ButtonText: "EVENT CAR RENTAL",
      URL: "/services/event-car-rental",
    },
    {
      icon: image3,
      title: "Music Video Exotic Car Rental",
      details:
        "Exotic car rental or luxury car rental for your next music video. Our exotic cars are perfect for media and filming purposes",
      ButtonText: "MUSIC VIDEO CAR RENTAL",
      URL: "",
    },
    {
      icon: image4,
      title: "Photoshoot Exotic Car Rental",
      details:
        "Hire RentLocal for your next exotic car photoshoot. We have over 15 years of experience in the entertainment and filming industry",
      ButtonText: "PHOTOSHOOT CAR RENTAL ",
      URL: "",
    },
    {
      icon: image5,
      title: "Self Drive Exotic Car Rental",
      details:
        "Exotic car rental for a weekend or even longer for a superior self drive rental experience, to drive around Huston, New Jersey or anywhere in the US",
      ButtonText: "SELF DRIVE CAR RENTAL",
      URL: "/services/self-drive-car-rental",
    },
    {
      icon: image6,
      title: "Wedding Exotic Car Rental",
      details:
        "We have provided over 15,000 successful weddings in the past 10 years for Huston wedding luxury car rentals which makes us the most experienced company in the space",
      ButtonText: "WEDDING CAR RENTAL",
      URL: "",
    },
  ];
  return (
    <div className="2xl:max-w-[1440px] mx-auto rental-services">
      <section className="2xl:p-0 px-[25px] md:px-[60px]">
        <h1 className="heading font-Cabin text-center font-bold text-headingFs mx-auto md:w-full xs:w-[80%] md:text-[42px] text-[#020202]">
          {title}
        </h1>
        <p className="text-center text-black opacity-[80%] w-full max-w-[600px] mx-auto font-syne mt-[5px] text-paragraphfs md:text-[17px]">
          {para}
        </p>
        <div className="serv mt-[30px] md:mt-[35px] h-fit mb-[50px]">
          {serivcesData.map((data, index) => {
            return (
              <ServicesCard
                icon={data.icon}
                title={data.title}
                details={data.details}
                ButtonText={data.ButtonText}
                key={index}
                URL={data.URL}
              />
            );
          })}
        </div>
        <Link className="mx-auto flex w-full md:w-fit mb-[60px] bts">
          <Button className=" bg-sec w-full md:leading-8 text-white flex items-center justify-center gap-2 rounded-[64px] py-[16px] px-[20px] md:px-[70px]">
            RentLocals Car Rental Services
            <FaArrowRight />
          </Button>
        </Link>
      </section>
    </div>
  );
}

export default RentalServices;
