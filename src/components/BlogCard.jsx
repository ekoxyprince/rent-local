import { Images } from '@/assets/Images';
import { Avatar } from '@heroui/react';
import React from 'react'
import { Link } from 'react-router-dom';

function BlogCard({post}) {
    const { title, date, author, image, category } = post;
  return (
    <div className="blog h-[484px] md:h-[492px] lg:max-w-[400px] w-full rounded-[12px] p-[16px] border bg-white border-[#E8E8EA]">
      <div className="img-holder overflow-hidden rounded-[6px] h-[240px] w-full mb-[16px]">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="tag py-[4px] px-[10px] flex items-center justify-center w-fit h-[28px] rounded-[6px] bg-[#03D44A0D] mb-[16px] text-[#409D27] font-Mont text-[12px] md:text-[14px] leading-[20px] font-medium">
        {category}
      </div>
      <Link to={`/blog/${title}`} className="font-Pin text-[21px] md:text-[24px] hover:underline line-clamp-3 leading-[30px] text-[#965A3E] font-normal mb-[20px] h-[90px]">
        {title}
      </Link>
      <div className="info mt-auto flex gap-[20px] items-center">
        <div className="flex gap-[12px] items-center">
          <Avatar
            className="w-[32px] md:w-[36px] h-[32px] md:h-[36px]"
            src="https://i.pravatar.cc/150?u=a04258a2462d826712d"
          />
          <span className="font-Mont text-[13px] md:text-[16px] text-[#97989F]">
            {author}
          </span>
        </div>
        <p className="font-Mont text-[13px] md:text-[16px] text-[#97989F]">{date}</p>
      </div>
    </div>
  );
}

export default BlogCard