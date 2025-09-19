import carShowRoom from "@/assets/images/car-show-room.mp4";
import image1 from "@/assets/images/age.webp";
import image2 from "@/assets/images/id.webp";
import image3 from "@/assets/images/secure.webp";
function RequireHold({ItemName}) {
    const Data = [
        {
          icon: image1,
          para: "Renter must be 21 and older",
        },
        {
          icon: image2,
          para: "Must Have a Valid Drivers License",
        },
        {
          icon: image3,
          para: "Must Have Valid matching Insurance",
        },
      ];
  return (
    <section className="w-full min-h-[200vh] xs:min-h-[75vh] md:min-h-[80vh] relative">
    <div className="overlay bg-black/50 w-full h-full absolute top-0 left-0 z-[2]"></div>
    <video
      loop
      autoPlay={true}
      muted
      playsInline
      className=" absolute top-0 left-0 w-full h-full object-cover object-bottom"
    >
      <source src={carShowRoom} />
    </video>
    <div className="  content absolute left-0 top-0 w-full z-[5] h-full flex flex-col justify-center items-center gap-[30px]">
      <h1 className="2xl:max-w-[1440px] mx-auto md:px-[60px] px-[25px] text-center text-headingFs md:text-[35px] font-semibold md:font-semibold text-white font-Cabin">
        {ItemName} Rental Requirements
      </h1>
      <div className=" 2xl:max-w-[1440px] holdZ md:max-w-[95%] w-full px-[25px] mx-auto md:px-[60px]">
        {Data.map((data, index) => {
          return (
            <div
              className="each border-2 border-white py-[20px] md:py-[30px] md:px-[15px] px-[10px] flex flex-col items-center justify-center gap-[10px] md:gap-[20px]"
              key={index}
            >
              <img className="md:w-auto w-[50px]" src={data.icon} alt="" />
              <p className=" font-Jost text-[20px] md:text-[27px] text-white text-center">
                {data.para}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  </section>
  )
}

export default RequireHold