import React from "react";
import {
  Card,
  CardHeader,
  CardBody,
  CardFooter,
  Image,
  Button,
} from "@nextui-org/react";
import Buttons from "@/components/ui/Button";
import { Link } from "react-router-dom";
import { FaArrowRight } from "react-icons/fa6";

import blog1 from "@/assets/images/blog1.jpg";
import blog2 from "@/assets/images/blog2.jpg";
import blog3 from "@/assets/images/h1-img-3.jpg";

function RentalBlog() {
  const blogData = [
    {
      image: blog1,
      title: "How to Find the Best Exotic Car Rentals Near You",
      date: "June 21, 2024",
    },
    {
      image: blog2,
      title: "Ultimate Guide to Exotic Sports Cars in New Jersey",
      date: "June 20, 2024",
    },
    {
      image: blog3,
      title: "What Does Luxury Car Rental Include in The Hamptons",
      date: "June 19, 2024",
    },
  ];
  return (
    <div className="2xl:max-w-[1440px] mx-auto mt-[50px] md:mt-[80px] mb-[40px] md:mb-[100px]">
      <section className="2xl:p-0 px-[25px] md:px-[60px]">
        <h1 className="heading font-Cabin text-center font-bold text-headingFs mx-auto md:w-full xs:w-[80%] md:text-[42px] text-[#020202]">
          Exotic Car Rental Blog
        </h1>
        <p className="text-center text-black opacity-[80%] w-full max-w-[600px] mx-auto font-syne mt-[5px] text-paragraphfs md:text-[17px]">
          Read news and updates about RentLocal Car Rentals
        </p>
        <div className="mt-[30px] md:mt-[50px] blo">
          {blogData.map((data, index) => {
            return (
              <Card
                isFooterBlurred
                className="caa w-full h-[300px] col-span-12 sm:col-span-5"
                key={index}
              >
                <CardHeader className="absolute z-10 top-1 flex-col items-start">
                  <p className="text-[12px] uppercase font-bold font-Cabin bg-white p-[5px] px-[7px] text-black rounded-md">
                    {data.date}
                  </p>
                </CardHeader>
                <Image
                  removeWrapper
                  alt="Card example background"
                  className="z-0 w-full h-full scale-125 -translate-y-6 object-cover"
                  src={data.image}
                />
                <CardFooter className="absolute bg-white/30 bottom-0 border-t-1 border-zinc-100/50 z-10 justify-between">
                  <div>
                    <p className="text-black font-bold font-syne text-[15px]">
                      {data.title}
                    </p>
                  </div>
                  <Button
                    className="uppercase text-[13px] font-semibold bg-sec text-white"
                    color="primary"
                    radius="full"
                    size="lg"
                  >
                    <Link>Read More</Link>
                  </Button>
                </CardFooter>
              </Card>
            );
          })}
        </div>
        <Link className="flex mx-auto w-full md:w-fit mt-[30px] md:mt-[40px]">
          <Buttons className="w-full bg-sec text-white flex items-center justify-center gap-2 rounded-[64px] py-[16px] px-[70px]">
            Exotic Car Rental Blog <FaArrowRight />
          </Buttons>
        </Link>
      </section>
    </div>
  );
}

export default RentalBlog;
