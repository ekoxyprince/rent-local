

function FeatureCard({ className, heading, paragraph, icon}) {
  return (
    <div
      className={`feature-card flex gap-3 md:gap-5 items-start ${className}`}
    >
      <div className="ic-hold flex justify-center items-center clip-path-polygon bg-[#409D27] p-[10px]">
        {icon}
      </div>
      <div className="">
        <h4 className="text-[15px] md:text-[16px] text-[#000000] mb-[12px] font-Mont uppercase font-medium">
          {heading}
        </h4>
        <p className="text-[14px] leading-[153%] text-black font-normal font-Mont">
          {paragraph}
        </p>
      </div>
    </div>
  );
}

export default FeatureCard