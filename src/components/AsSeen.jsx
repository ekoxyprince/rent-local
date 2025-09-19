import img1 from '@/assets/images/wedding.png';
import img2 from '@/assets/images/knot.png';
import { Link } from 'react-router-dom';

function AsSeen() {
  return (
    <section className=" flex flex-col justify-center mx-auto 2xl:max-w-[1440px] mt-[70px] px-[25px] md:px-[60px] 2xl:p-0">
      <h1 className="font-Cabin text-center font-semibold text-headingFs md:text-[42px] text-[#020202]">
        As Seen On
      </h1>
      <div className=" pe-[80px] w-fit mx-auto flex items-center  justify-center gap-[30px] md:gap-[50px] mt-[20px] md:mt-[40px]">
        <Link><img className='w-[160px] md:w-[210px]' src={img1} alt="" /></Link>
        <p className="line h-[40px] md:h-[160px] bg-black w-[1.5px] opacity-[20%]"></p>
        <Link><img className='w-[70px] md:w-[130px]' src={img2} alt="" /></Link>
      </div>
    </section>
  );
}

export default AsSeen;
