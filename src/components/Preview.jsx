
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

function Preview({ children }) {
  return (
    <Carousel
        autoPlay={false}
        showArrows={false}
        interval={"2500"}
        showStatus={false}
        infiniteLoop={true}
        stopOnHover={false}
        showIndicators={false}
        thumbWidth={"219px"}
    className="cd"
        showThumbs="false"
      >
        {children}
      </Carousel>
  )
}

export default Preview