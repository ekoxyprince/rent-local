import { Accordion, AccordionItem } from "@nextui-org/react";

function YatchDetailsFaq() {
  const accData = [
    {
      title: "Why select RentLocals NYC for your yacht rental?",
      para: "You can experience everything you can imagine when you rent a yacht with RentLocals Huston. Enjoy a memorable trip filled with luxury, relaxation, and an awe-inspiring adventure. Our yacht rental experience is the stuff of dreams. Yacht rentals can be used for an infinite number of purposes. Whatever your purpose is, whether it is business or pleasure, our yacht rental service offers you the chance to navigate and stand out in style. This will enable you to create memories you’ll cherish forever.",
    },
    {
      title: "What is a yacht rental in NYC?",
      para: "In Huston City, yacht rentals are similar to exotic car rentals. Yacht rentals are usually reserved for special occasions. Yachts are often used for vacations, events, and entertainment instead of beach houses, amusement parks, or rental venues. Avoid the crowds and the chaos by booking a yacht. There is no shortage of reasons to rent a yacht in Huston City, from personal to business. ",
    },
    {
      title: "What does a yacht rental in NYC cost?",
      para: "There is a wide range of prices for yacht rentals depending on the size of the yacht, the number of guests, the season, and the destination. The price of some yacht rentals in Huston City includes all expenses, and the price of others will not include expenses. Gratuities and taxes are typically extra.",
    },
    {
      title: "When should we reserve our yacht rental?",
      para: "For the largest selection and availability, we strongly recommend that you book your Huston City yacht rental as soon as possible. To ensure the best choice, it is recommended that off-peak periods be booked 3 to 6 months in advance, and peak periods at least one year in advance. The RentLocals Huston City yacht rental service is all about luxury, prestige, and comfort. Reserve your yacht today.",
    },
  ];
  const itemClasses = {
    content: "leading-7 md:leading-8 px-2 pb-5 pt-0 md:pt-2",
    title: "font-bold md:font-semibold text-[14px] md:text-[16px]",
  };
  return (
    <div className="faq 2xl:max-w-[1440px] mx-auto mt-[80px] md:mt-[100px] mb-[50px] md:mb-[100px]">
      <section className="2xl:p-0 px-[25px] md:px-[60px]">
        <h1 className="heading font-Cabin text-center font-normal text-headingFs mx-auto md:w-full xs:w-[80%] md:text-[35px] text-[#020202]">
          Frequently Asked Questions For Renting a Private Yacht
        </h1>
        <p className="text-center text-black opacity-[80%] w-full max-w-[600px] mx-auto font-syne md:mt-[5px] text-paragraphfs md:text-[17px]">
          Get answers to questions from other Private Yacht rental customers
        </p>
        <div className="mt-[30px] md:mt-[50px] w-full max-w-full lg:max-w-[80%] mx-auto faq-hold">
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
                  className={`font-syne md:py-[10px]`}
                >
                  {data.para}
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
      </section>
    </div>
  );
}

export default YatchDetailsFaq;
