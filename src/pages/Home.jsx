import Ads from "@/components/Ads";
import AsSeen from "@/components/AsSeen";
import CarMake from "@/components/CarMake";
import CarRentalMiami from "@/components/CarRentalMiami";
import CarYatch from "@/components/CarYatch";
import CustomerFeedback from "@/components/CustomerFeedback";
import FAQ from "@/components/FAQ";
import Fleets from "@/components/Fleets";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import NewsLetter from "@/components/NewsLetter";
import OurCars from "@/components/OurCars";
import RentalBlog from "@/components/RentalBlog";
import RentalRequirement from "@/components/RentalRequirement";
import RentalServices from "@/components/RentalServices";
import Slider from "@/components/Slider";
import Testimonial from "@/components/Testimonial";

import Vip from "@/components/Vip";
import WhyUs from "@/components/WhyUs";

function Home() {
  return (
    <div className="Home">
      <div className="w-full h-fit bg-black">
        <Header />
      </div>
      <CarMake />
      <WhyUs />
      <OurCars />
      <Testimonial />
      <FAQ />
      <CarRentalMiami />
    </div>
  );
}

export default Home;
