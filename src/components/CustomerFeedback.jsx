import "./FeedBack.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-coverflow";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { EffectCoverflow, Pagination, Navigation } from "swiper/modules";

function CustomerFeedback() {
  return (
    <div className="2xl:max-w-[1440px] mx-auto mt-[40px] md:mt-[100px]">
      <section className="2xl:p-0 px-[25px] lg:px-[60px]">
        <h1 className="heading font-Cabin text-center font-bold text-headingFs mx-auto md:w-full xs:w-[80%] md:text-[42px] text-[#020202]">
          CUSTOMER FEEDBACK
        </h1>
        <p className="text-center text-black opacity-[80%] w-full max-w-[600px] mx-auto font-syne mt-[5px] text-paragraphfs md:text-[17px]">
          What our customers say about their exotic car rental experience
        </p>
        <div className="caro">
          <Swiper
            data-aos="fade-up"
            data-aos-delay="200"
            effect={"coverflow"}
            centeredSlides={true}
            loop={true}
            autoplay={true}
            navigation={{
              nextEl: ".swiper-button-next",
              prevEl: ".swiper-button-prev",
              clickable: true,
            }}
            slidesPerView={"auto"}
            coverflowEffect={{
              rotate: 0,
              stretch: 0,
              depth: 100,
              modifier: 1.5,
              slideShadows: true,
            }}
            modules={[EffectCoverflow, Pagination, Navigation]}
            className="mySwiper"
          >
            <SwiperSlide>
              <div className="single pt-[23px] pb-[32px] px-[21px]">
                <p className=" font-generalSans font-medium md:text-[15px] leading-6 text-[13px] text-[#3F404A99]">
                  I recently rented a Lamborghini Huracan from RentLocals Rental
                  for my birthday, and it was an unforgettable experience! The
                  staff was incredibly helpful and made the entire process
                  smooth and easy. The car was in perfect condition and
                  performed beyond my expectations.
                </p>
                <div className="person flex gap-[10px] mt-[10px] md:mt-[22px] items-center">
                  <div className="im w-[52px] h-[52px] md:w-[64px] md:h-[64px] rounded-[50%] bg-[#D9D9D9] flex justify-center items-center font-generalSans font-bold text-black text-[15px] md:text-[25px]">
                    SM
                  </div>
                  <div>
                    <p className=" font-Cabin text-[14px] md:text-[18px] font-medium text-black">
                      Sarah M.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="single pt-[23px] pb-[32px] px-[21px]">
                <p className=" font-generalSans font-medium md:text-[15px] leading-6 text-[13px] text-[#3F404A99]">
                  RentLocals Rental made my wedding day extra special with their
                  amazing fleet of luxury cars. We chose a Rolls-Royce Phantom
                  for our big day, and it was absolutely stunning. The chauffeur
                  service was impeccable, and the car was spotless. Thank you,
                  RentLocals, for making our day even more memorable!
                </p>
                <div className="person flex gap-[10px] mt-[10px] md:mt-[22px] items-center">
                  <div className="im w-[52px] h-[52px] md:w-[64px] md:h-[64px] rounded-[50%] bg-[#D9D9D9] flex justify-center items-center font-generalSans font-bold text-black text-[15px] md:text-[25px]">
                    JM
                  </div>
                  <div>
                    <p className=" font-Cabin text-[14px] md:text-[18px] font-medium text-black">
                      James Emily.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="single pt-[23px] pb-[32px] px-[21px]">
                <p className=" font-generalSans font-medium md:text-[15px] leading-6 text-[13px] text-[#3F404A99]">
                  As a car enthusiast, I’ve always wanted to drive a Ferrari.
                  RentLocals Rental made that dream come true! Their selection
                  of exotic cars is fantastic, and the rental process was
                  straightforward. The Ferrari was in pristine condition, and
                  the driving experience was phenomenal. I’ll definitely be
                  renting from them again!
                </p>
                <div className="person flex gap-[10px] mt-[10px] md:mt-[22px] items-center">
                  <div className="im w-[52px] h-[52px] md:w-[64px] md:h-[64px] rounded-[50%] bg-[#D9D9D9] flex justify-center items-center font-generalSans font-bold text-black text-[15px] md:text-[25px]">
                    ML
                  </div>
                  <div>
                    <p className=" font-Cabin text-[14px] md:text-[18px] font-medium text-black">
                      Mark L.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <SwiperSlide>
              <div className="single pt-[23px] pb-[32px] px-[21px]">
                <p className=" font-generalSans font-medium md:text-[15px] leading-6 text-[13px] text-[#3F404A99]">
                  I rented a Porsche 911 from RentLocals Rental for a weekend
                  getaway, and it was worth every penny. The car was in perfect
                  condition, and the customer service was outstanding. The team
                  was professional and ensured that I had all the information I
                  needed for a smooth experience. I highly recommend them for
                  anyone looking to rent a luxury or exotic car.
                </p>
                <div className="person flex gap-[10px] mt-[10px] md:mt-[22px] items-center">
                  <div className="im w-[52px] h-[52px] md:w-[64px] md:h-[64px] rounded-[50%] bg-[#D9D9D9] flex justify-center items-center font-generalSans font-bold text-black text-[15px] md:text-[25px]">
                    LP
                  </div>
                  <div>
                    <p className=" font-Cabin text-[14px] md:text-[18px] font-medium text-black">
                      Laura P.
                    </p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
            <div className="slider-controller">
              <div className="but">
                <div className="swiper-button-prev"></div>
                <div className="swiper-button-next"></div>
              </div>
            </div>
          </Swiper>
        </div>
      </section>
    </div>
  );
}

export default CustomerFeedback;
