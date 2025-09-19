function RequirementCard({ icon, heading, para }) {
  return (
    <div className="p-[12px] shadow-md cursor-pointer md:p-[20px] bg-white border rounded-[10px] nd-rounded-[24px] flex items-center gap-[10px] md:gap-[20px]">
      <div className="icon flex justify-center items-center bg-white md:shadow-md py-[8px] md:py-[15px] px-[8px] md:px-[15px] rounded-[8px] md:rounded-[16px]">
        <img className="w-[30px] md:w-[35px]" src={icon} alt="" />
      </div>
      <div className="text">
        <h1 className="text-[15px] md:text-[20px] text-[#020202] md:mb-[3px] font-fig font-bold">
          {heading}
        </h1>
        <p className="text-[14px] md:text-[15px] text-black opacity-[80%] font-syne">
          {para}
        </p>
      </div>
    </div>
  );
}

export default RequirementCard;
