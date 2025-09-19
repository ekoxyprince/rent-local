import { Images } from '@/assets/Images';
import { blogPosts } from '@/Blog';
import React from 'react'
import { useParams } from 'react-router-dom'
import CarRentalHuston from './CarRentalMiami';

function BlogDetails() {
    const {title: tit} = useParams();
    const blogPost = blogPosts.find((post) => post.title === tit)
     const { title, date, author, image, content } = blogPost;
  return (
    <div className="car-rental !bg-white">
      <section
        style={{ backgroundImage: `url(${image})` }}
        className="flex flex-col items-center banner pt-[200px] md:pt-[206.68px] relative bg-center bg-cover pb-[150px]"
      >
        <div className="overlay w-full h-full bg-black/40 absolute top-0 left-0"></div>
        <div className="relative mb-[50px] md:mb-[70px]">
          <h1 className="mx-auto mb-[20px] max-w-[994px] w-full text-center font-normal font-Pin text-[25px] md:text-[45px] leading-[37px] md:leading-[100%] uppercase text-white">
            <span className="text-[#FFE600]">{title}</span>
          </h1>
          <p className="text-center font-Mont md:font-semibold text-[13px] md:text-[16px] text-white">
            Written by {author} • Published on {date}.
          </p>
        </div>
      </section>
      <div className="faq mb-[50px] md:mb-[100px] relative overflow-hidden">
        <img
          src={Images.faqYellowflower}
          className="absolute w-[240px] lg:block hidden top-[39px]"
          alt=""
        />
        <img
          src={Images.faqGreenflower}
          className="absolute w-[240px] lg:block hidden bottom-[39px] right-0"
          alt=""
        />
        <section className="pb-[0px] px-[25px] lg:px-0">
          <div className="mt-[30px] text-[14px] md:text-[16px] md:mt-[80px] w-full whitespace-pre-line md:px-[60px] max-w-full lg:max-w-[75%] mx-auto font-Mont">
            <p className="leading-[180%]">{content}</p>
          </div>
        </section>
      </div>
      <CarRentalHuston />
    </div>
  );
}

export default BlogDetails