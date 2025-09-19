import { IoMdStar } from "react-icons/io";
import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";
import CarDescription from "@/components/CarDescription";
import CarDetailsHeading from "@/components/CarDetailsHeading";
import CarCustomerFeedback from "@/components/CarCustomerFeedback";
import FreeShuttle from "@/components/FreeShuttle";
import CarDetailsFaq from "@/components/CarDetailsFaq";
import MoreFleet from "@/components/MoreFleet";
import Preview from "@/components/Preview";
import car from "@/assets/images/hd1-transformed.png";
import car2 from "@/assets/images/hd2-transformed.png";
import car3 from "@/assets/images/hd3-transformed.png";
import car4 from "@/assets/images/hd4-transformed.png";
import car5 from "@/assets/images/hd5-transformed.png";
import RequireHold from "@/components/RequireHold";
import RetiredCarDescription from "@/components/RetiredCarDescription";

function RetiredCarDetails() {
  const Carimages = [
    {
      IMG: car,
    },
    {
      IMG: car2,
    },
    {
      IMG: car3,
    },
    {
      IMG: car4,
    },
    {
      IMG: car5,
    },
  ];
  const content = {
    title: "Corvette C8 T Top Convertible",
    make: "MSRP $102,000",
    cylinder: "6.2L V-8",
    speed: "500hp",
    rating: "169",
  };
  const head = "CUSTOMER FEEDBACK";
  const paras =
    "What our customers say about their exotic car rental experience";
  const Review = [
    {
      name: "Sarah M.",
      initial: "SM",
      rev: "I liked the look of the Corvette C8 3LT, and it was a dream to drive. It was easy to maneuver around the city, and parking was never a problem. The RentLocal staff made everything so simple. I would rent from them again!",
    },
    {
      name: "James Emily.",
      initial: "JM",
      rev: " We rented a brand new Corvette C8 3LT for the weekend and had an amazing time. The staff was very friendly, and they made the entire process seamless. In addition, the exotic rental car was in perfect condition and looked like it had just come off the showroom floor. We were very satisfied with the experience at RentLocal and would definitely rent from them again!",
    },
    {
      name: "Mark L.",
      initial: "ML",
      rev: "This was the first time I gave RentLocal a go for a car rental, and I have to say that it was great. The staff was excellent, and the exotic car rental was clean and looked exactly like the pictures online. I usually rent from others, but from now on, I’ll be renting from RentLocal every time I’m in Huston.",
    },
    {
      name: "Laura P.",
      initial: "LP",
      rev: " I rented a Porsche 911 from RentLocals Rental for a weekend getaway, and it was worth every penny. The car was in perfect condition, and the customer service was outstanding. The team was professional and ensured that I had all the information I needed for a smooth experience. I highly recommend them for anyone looking to rent a luxury or exotic car.",
    },
  ];
  const accData = [
    {
      title: "Where can I rent a Corvette C8 3LT?",
      para: "Renting a Corvette C8 3lt from RentLocals is as simple and convenient as it gets. Our luxury rentals offer you comfort, convenience, and peace of mind every time you drive one—guaranteed! At RentLocal, we do everything possible to ensure that our customers have a safe and enjoyable drive in one of our luxury rental cars. The Corvette C8 3lt, rented from RentLocals, is an enticing drive. Finding a ride that feels as smooth and seductive anywhere else would be impossible—which is why you should book your own today! We know that you will enjoy showing off your new rental car, and we want to ensure that it is comfortable for you.",
    },
    {
      title: "What are the requirements to rent a Corvette C8 3LT in NY?",
      para: "At RentLocal, we strive to deliver the highest standards of excellence in our rental experience by only providing luxury rental vehicles. To rent our Corvette C8 3LT, you must be at least 21 years old, hold a valid driver’s license, and possess a credit card. We make it our mission to ensure that the Corvette C8 3LT exotic car you rent from us is delivered on time and in pristine condition. RentLocals wants you to be satisfied with your experience—it’s important! So whether your reason for renting this beautiful beast is to turn heads at an event or just enjoy a NY weekend getaway, we’ve got you covered. Contact us at RentLocal today, and let the thrill of driving our Corvette C8 3LT rental car be a taste of things to come as you explore Huston.",
    },
    {
      title: "What if I get a ticket while driving the rental car?",
      para: "We are committed to providing our customers with safe and efficient transportation services. Follow all traffic laws when driving so you don’t get a ticket or have your rental car towed, which could ruin your trip. Please note that the rental fee does not cover any tickets, penalties, or other charges incurred due to misbehavior during your rental. The driver is responsible for paying all tickets and fines caused by aggressive driving behavior.",
    },
    {
      title: "Why are we the best choice to rent a Corvette C8 3LT?",
      para: "For those searching for luxury, a first-class transportation option that’s both comfortable and exciting—Corvette C8 3lt car rentals by RentLocal are a perfect choice. At RentLocals, we offer premium rental cars to our clients—ensuring that every customer enjoys the best experience when renting from us. RentLocal has a vast range of exotic rental cars in our fleet: luxury vehicles such as the Corvette C8 3lt will allow you to enjoy your trip while staying true to your personal style.",
    },
  ];
  const title = "Frequently Asked Questions For Renting a Lamborghini Urus";
  const para =
    "Get answers to questions from other exotic car rental customers";
  return (
    <div className="car-details mt-[85px] md:mt-[150px] ">
      <div className="px-[25px] md:px-[60px] mx-auto 2xl:px-0 2xl:max-w-[1440px]">
        <CarDetailsHeading Data={content}>
          <Button className=" md:px-[30px] font-Jost md:font-bold  bg-[gray] rounded-lg text-white hover:bg-[#454545]">
            <Link className="flex flex-col" to={URL}>
              <span className="font-Jost font-normal text-[15px]">
                Retired Car
              </span>
              Book Similar Car Online
            </Link>
          </Button>
        </CarDetailsHeading>
        <Preview>
          {Carimages.map((data, index) => {
            return (
              <div key={index}>
                <img src={data.IMG} />
              </div>
            );
          })}
        </Preview>
        <section className="description mt-[30px] md:mt-[40px] text-headingFs md:text-[27px]">
          <h1 className="heading font-outfit font-semibold pb-[10px] border-b-1 border-black/30">
            Description
          </h1>
          <RetiredCarDescription />
        </section>
      </div>
      <RequireHold ItemName={"Corvette C8 T"} />
      <CarCustomerFeedback Data={Review} heading={head} para={paras} />
      <FreeShuttle title={"Corvette C8 T Top"} />
      <CarDetailsFaq title={title} para={para} accData={accData} />
      <MoreFleet />
    </div>
  );
}

export default RetiredCarDetails;
