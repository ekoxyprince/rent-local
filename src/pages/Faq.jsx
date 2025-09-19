import { Images } from "@/assets/Images";
import Button from "@/components/ui/Button";
import { Accordion, AccordionItem } from "@nextui-org/react";
import React from "react";
import { Link } from "react-router-dom";

function Faq() {
  const accData = [
    {
      title: "What is an exotic car rental?",
      para: "We ooh and ahh at them when we see them on the road, in a commercial, photo, or movie. Now’s your chance to get in an exotic car and make any occasion better. An exotic car rental is an opportunity to live a dream, arrive in style, be a big shot behind the wheel of a luxury, performance, or exotic car that most of us only dream of driving or owning.  When you need to make a statement with something exciting and flashy, get behind the wheel with our exotic car rentals from RentLocals. If you’re looking for something swanky, expensive, sleek, and extraordinary, we help you proudly enjoy the eye candy and drive in a loud, classy, luxury exotic car rental.  We have a wide selection of luxurious and exotic cars available to rent to make any occasion memorable. If it is a special occasion, you’ll be arriving as if the red carpet is rolled out for you as heads turn. Let the exotic car rental set the stage with attitude and style as you make an entrance—something classy awaits. So reach out today and experience the thrill of an exotic car rental.",
    },
    {
      title: "Why is RentLocals the best choice for exotic car rentals?",
      para: "RentLocals offers a superior car rental service with a wide variety of luxury, performance, and exotic cars. Our wide selection of breath-taking exotic car rentals offers you the top brands and models. We are passionate about each exotic car rental available as each one sets our clients up to win with an experience. But, it’s much more than a car rental service. You’re choosing to rent an exotic car for a special reason – you deserve the best, and we provide you with the best experience possible! We cater to our clients with unmatched customer service, a wide selection of luxury and exotic vehicles and accommodate your special request for various events where you may need the exotic car rental to perform. So whether the exotic car is sitting still in a photoshoot, stealing the show for a minute in a video, transporting the wedding party or bride and groom, spending a day on the town behind the wheel of your dream exotic car, you’ll enjoy the thrill of being behind the wheel. At the same time, you make memories with one of our amazing exotic car rentals. When dependability and reliability matter, choose RentLocals to deliver on time so you can make impressions and have fun driving an exotic rental car. Get in touch today to reserve your exotic car for your next event to stand out from the crowd!",
    },
    {
      title: "What types of vehicles does RentLocals Rental offer?",
      para: "RentLocals Rental offers a diverse fleet of vehicles, including exotic cars (Ferrari, Lamborghini, Porsche), luxury cars (Mercedes-Benz, BMW, Audi, Rolls-Royce), and high-performance sports cars. We also provide vehicles for special events and occasions.",
    },
    {
      title: "What are the rental requirements?",
      para: "Renters must be at least 25 years old and possess a valid driver’s license. You will also need to provide proof of insurance and a major credit card for the security deposit.",
    },
    {
      title: "Do you offer delivery and pickup services?",
      para: "Yes, we offer delivery and pickup services for an additional fee. Our team can deliver the vehicle to your preferred location and pick it up when your rental period is over.",
    },
    {
      title: "Can I extend my rental period?",
      para: "Yes, you can extend your rental period subject to vehicle availability. Please contact our customer service team as soon as possible to make arrangements for an extension.",
    },
    {
      title: "What happens if the car gets damaged during my rental period?",
      para: "In the event of damage, please contact us immediately. Your rental agreement includes specific instructions on how to handle accidents or damages. Depending on the extent of the damage and your insurance coverage, you may be responsible for repair costs.",
    },
  ];
  const itemClasses = {
    content: "leading-7 md:leading-8 px-2 pb-5 pt-0 md:pt-2 text-[#5C5C6E]",
    title: "font-normal !font-Mont md:font-semibold text-[14px] md:text-[16px]",
  };
  return (
    <div className="Faq mb-[100px]">
      <div
        className="top w-full bg-cover bg-center py-[30px] pb-[80px]"
        style={{ backgroundImage: `url(${Images.detailBG})` }}
      ></div>
      <div className="faq mt-[30px] md:mt-[100px] relative overflow-hidden">
        <img
          src={Images.faqYellowflower}
          className="absolute lg:block hidden w-[240px] top-[39px]"
          alt=""
        />
        <img
          src={Images.faqGreenflower}
          className="absolute lg:block hidden w-[240px] bottom-[39px] right-0"
          alt=""
        />
        <section className="pb-[0px]">
          <div className="mb-[20px] md:mb-[30px] px-[25px] lg:px-[100px]">
            <h1 className="uppercase heading font-Pin font-normal text-[26.34px] md:text-[40px] text-[#409D27] leading-[114.9%] ">
              Frequently Asked{" "}
              <span className="text-[#965A3E]">Questions </span>
            </h1>
          </div>
          <div className="mt-[30px] md:mt-[50px] w-full px-[25px] lg:px-[60px] max-w-full lg:max-w-[80%] mx-auto faq-hold">
            <Accordion
              defaultExpandedKeys={["0"]}
              variant="splitted"
              itemClasses={itemClasses}
            >
              {accData.map((data, index) => {
                return (
                  <AccordionItem
                    key={index}
                    aria-label={`Accordion ${index}`}
                    title={data.title}
                    className={`!font-Mont !font-normal text-[12px] !md:text-[16px] md:py-[10px]`}
                  >
                    {data.para}
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Faq;
