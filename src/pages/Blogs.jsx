import { Images } from "@/assets/Images";
import BlogCard from "@/components/BlogCard";
import { blogPosts } from "@/Blog";
import React from "react";

function Blogs() {
  return (
    <div className="car-rental ">
      <section
        style={{ backgroundImage: `url(${Images.blogBG})` }}
        className="flex flex-col items-center banner pt-[200px] md:pt-[206.68px] bg-center bg-cover pb-[150px]"
      >
        <h1 className="mx-auto mb-[20px] max-w-[674px] w-full text-center font-normal font-Pin text-[30px] md:text-[45px] leading-[100%] uppercase text-white">
          <span className="text-[#FFE600]">BLOGS & </span>
          ARTICLES
        </h1>
      </section>
      <div>
        <div className="car-make w-full px-[25px] md:px-[60px] py-[50px] md:py-[76px] relative overflow-hidden">
          <img
            src={Images.yellowFlower}
            className="absolute left-[-10px] lg:block hidden top-[-95px] w-[350px]"
            alt=""
          />
          <img
            src={Images.greenFlower}
            className="absolute right-[-10px] lg:block hidden top-[-95px] w-[350px]"
            alt=""
          />
          <div className="mx-auto mt-[20px] md:mt-[20px]">
            <section className="">
              <div className="flex flex-col justify-center items-center gap-[5px] md:gap-[16px] mb-[30px]">
                <img src={Images.treeIcon} alt="" />
                <h1 className="uppercase heading font-Pin text-center font-normal text-headingFs mx-auto md:w-full  md:text-[40px] text-[#409D27] leading-[114.9%] ">
                  Latest Blogs{" "}
                  <span className="text-[#965A3E]">& Resources</span>
                </h1>
              </div>
              <div className="blog-hold flex justify-between flex-wrap gap-y-[20px] md:gap-y-[50px]">
                {blogPosts.map((post, index) => {
                  return <BlogCard post={post} key={index} />;
                })}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Blogs;
