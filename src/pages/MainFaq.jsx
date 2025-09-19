import Ban from '@/components/Ban'
import { Accordion, AccordionItem } from "@nextui-org/react";

function MainFaq() {
    const accData = [
        {
          title: "What do I need to rent?",
          para: "To rent a vehicle you will need the following: must be 21 years or older, must have a valid driver’s license, must have valid matching insurance, must have a credit card on file. If license and insurance do not match proof of address will be needed. Renters under 21 with the above criteria will be subject to an inexperienced driver rate increase specific to each vehicle.",
        },
        {
          title: "Why is the price per day so high?",
          para: "The rental market varies state to state. Being in the densely populated tristate area the accident rate is higher than most states, in addition to the lackluster road conditions.",
        },
        {
          title: 'Why is the Deposit so high?',
          para: 'Normally damages go beyond what you physically see on the surface, and most of the time the deposit still doesn’t cover that cost for repairs.'
        },
        {
          title: 'Do I need Insurance? Do you sell insurance?',
          para: 'Yes, to rent our cars you need a personal insurance policy. No, Huston does not allow companies to sell insurance on cars valued above 60k.'
        },
        {
          title: 'What kind of coverage is needed to rent with you?',
          para: 'Liability coverage: 100,000/300,000 for Bodily Injury, and 100,000 for property damage. As well as full coverage: comprehensive and collision coverages.'
        },
        {
          title: 'Can I extend my rental period?',
          para: 'Yes, you can extend your rental period subject to vehicle availability. Please contact our customer service team as soon as possible to make arrangements for an extension.'
        },
        {
          title: 'What happens if the car gets damaged during my rental period?',
          para: 'In the event of damage, please contact us immediately. Your rental agreement includes specific instructions on how to handle accidents or damages. Depending on the extent of the damage and your insurance coverage, you may be responsible for repair costs.'
        },
        {
          title: 'Can I use commercial insurance?',
          para: 'Commercial insurance does not cover rental cars, and therefore is not accepted as valid insurance.'
        },
        {
          title: 'Is there a fee for smoking?',
          para: 'No, its not a smoking fee it is an odor evidence fee, it includes: smoke odor from weed/cigarettes/cigars/etc, smoking residue, crumbs, papers, remnants, particles, etc, as well as petodors.'
        },
        {
          title: 'How do extensions work?',
          para: 'Payment for extensions must be sent before the set return time. There is a grace period of 1-hour after closing for payment to be received. At 10:01PM, if no payment is recorded the system will trigger a shutdown of the vehicle until the next business day begins at 9:00AM.'
        },
        {
          title: 'What type of payments do you accept?',
          para: 'We accept the following forms of payment: cash, debit card, credit card, cash app, and zelle.'
        },
        {
          title: 'Why do I need to leave a card on file if I have a cash Deposit?',
          para: 'Leaving a card on file ensures that you receive your Deposit back in FULL. If you do not leave a card on file $300 will be held for and released after 15 business days for incidentals, including but not limited to tickets and/or violations that may have occurred during the duration of the rental period.'
        },
        {
          title: 'Can I take the car out of the state that I rented it from?',
          para: 'All out of state traveling needs to be signed off and approved by management. Prior consent will include a customized milage package to avoid the additional mile overage fees. Management has the ability to approve or deny any out of state travel requests as they see fit.'
        },
        {
          title: 'Do you have unlimited miles on your cars?',
          para: 'All our vehicles have an allotted milage limit per day. You can pre-purchase miles when making your reservation at a discounted rate per mile.'
        },
      ];
      const itemClasses = {
        content: "leading-7 md:leading-8 px-2 pb-5 pt-0 md:pt-2",
        title: 'font-bold md:font-semibold text-[14px] md:text-[16px]',
      }
  return (
    <div className="pt-[50px] md:pt-[80px] lg:pt-[100px]">
        <Ban title={'FREQUENTLY ASKED QUESTIONS (FAQ)'} />
        <div className="px-[25px] md:px-[60px] mb-[30px] md:mb-[60px]">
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
        </div>
    </div>
  )
}

export default MainFaq