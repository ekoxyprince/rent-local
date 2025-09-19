import { Link } from "react-router-dom"
import Banner from "@/components/Banner"
import RentalServices from "@/components/RentalServices"
function Services() {
  return (
    <div className="pt-[50px] md:pt-[80px] lg:pt-[100px] cop cop8">
        <Banner>
        <div className="content pt-[40px] z-[5] flex relative flex-col items-center">
          <h1 className=" font-Cabin md:font-extrabold text-center text-white text-[25px] font-semibold md:text-[40px]">
          EXOTIC CAR RENTAL SERVICES
          </h1>
          <div className="line w-[70px] md:w-[200px] h-[2px] bg-white mt-2"></div>
          <div className="line w-[50px] md:w-[150px] h-[2px] bg-white mt-2"></div>
          <div className="breadcrumbs font-syne mt-[10px]">
            <ul className=" text-white">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className=""> Exotic Car Rentals Services</li>
            </ul>
          </div>
        </div>
      </Banner>
      <RentalServices
      />
    </div>
  )
}

export default Services