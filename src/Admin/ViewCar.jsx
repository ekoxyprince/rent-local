import Preview from "@/components/Preview";
import car from "@/assets/images/hd1-transformed.png";
import car2 from "@/assets/images/hd2-transformed.png";
import car3 from "@/assets/images/hd3-transformed.png";
import car4 from "@/assets/images/hd4-transformed.png";
import car5 from "@/assets/images/hd5-transformed.png";
import Button from "@/components/ui/Button";
import { Link, useSearchParams } from "react-router-dom";
import CarDescription from "@/components/CarDescription";
import CarDetailsHeading from "@/components/CarDetailsHeading";
import useFetch from "@/hooks/useFetch";

function ViewCar() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { data } = useFetch(`/api/car/${id}`, `car-${id}`);

  const content = {
    title: "Lamborghini Urus",
  };
  return (
    <div className="car-details view-car">
      <div className=" mx-auto">
        <CarDetailsHeading Data={{ title: data?.name }} hidden={"hidden"}>
          <div className="price flex flex-col items-center">
            <p className=" text-gold font-outfit font-bold text-[25px] md:text-[30px]">
              ${data?.price}
              <span className="text-gray-100 opacity-80 text-[13px]">/day</span>
            </p>
          </div>
        </CarDetailsHeading>
        <Preview>
          {data?.images.map((image, index) => {
            return (
              <div key={index}>
                <img src={image.url} />
              </div>
            );
          })}
        </Preview>
        {/* <section className="description mt-[30px] md:mt-[40px] text-headingFs md:text-[27px]">
          <h1 className="heading text-white font-outfit font-semibold pb-[10px] border-b-1 border-white/30">
            Description
          </h1>
          <CarDescription />
        </section> */}
      </div>
    </div>
  );
}

export default ViewCar;
