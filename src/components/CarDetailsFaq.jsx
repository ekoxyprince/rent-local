import { Accordion, AccordionItem } from "@nextui-org/react";

function CarDetailsFaq({accData, title, para}) {
    
      const itemClasses = {
        content: "leading-7 md:leading-8 px-2 pb-5 pt-0 md:pt-2",
        title: 'font-bold md:font-semibold text-[14px] md:text-[16px]'
      }
  return (
    <div className="faq 2xl:max-w-[1440px] mx-auto mt-[80px] md:mt-[100px] mb-[50px] md:mb-[100px]">
      <section className="2xl:p-0 px-[25px] md:px-[60px]">
        <h1 className="heading font-Cabin text-center font-normal text-headingFs mx-auto md:w-full xs:w-[80%] md:text-[35px] text-[#020202]">
        {title}
        </h1>
        <p className="text-center text-black opacity-[80%] w-full max-w-[600px] mx-auto font-syne md:mt-[5px] text-paragraphfs md:text-[17px]">
          {para}
        </p>
        <div className="mt-[30px] md:mt-[50px] w-full max-w-full lg:max-w-[80%] mx-auto faq-hold">
          <Accordion defaultExpandedKeys={["0"]} variant="splitted" itemClasses={itemClasses}>
           {accData.map((data, index) =>{
                return  <AccordionItem
                key={index}
                aria-label={`Accordion ${index}`}
                title={data.title}
                className={`font-syne md:py-[10px]`}
              >
                {data.para}
              </AccordionItem>
           })}
          </Accordion>
        </div>
      </section>
    </div>
  )
}

export default CarDetailsFaq