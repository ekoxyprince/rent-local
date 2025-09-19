import './slider.css'

function Slider() {
  return (
    <section aria-label="section" className=" overflow-x-hidden md:pt-[40px] md:pb-[40px] text-light bgcustom bg-black" data-bgcolor="#181818" style={{backgroundSize: '100%', backgroundRepeat: 'no-repeat'}}>
                <div className="wow fadeInRight d-flex animated" style={{backgroundSize: '100%', backgroundRepeat: 'no-repeat', visibility: 'visible', animationName: 'fadeInRight'}} >
                  <div className="de-marquee-list" style={{backgroundSize: '100%', backgroundRepeat: 'no-repeat'}} >
                    <div className="d-item" style={{backgroundSize: '100%', backgroundRepeat: 'no-repeat', display: 'block'}} >
                      <span className="d-item-txt">SUV</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Hatchback</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Crossover</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Convertible</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Sedan</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Sports Car</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Coupe</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Minivan</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Station Wagon</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Truck</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Minivans</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Exotic Cars</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                     </div>
                  </div>

                  <div className="de-marquee-list" style={{backgroundSize: '100%', backgroundRepeat: 'no-repeat'}} >
                    <div className="d-item" style={{backgroundSize: '100%', backgroundRepeat: 'no-repeat', display: 'block'}} >
                      <span className="d-item-txt">SUV</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Hatchback</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Crossover</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Convertible</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Sedan</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Sports Car</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Coupe</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Minivan</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Station Wagon</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Truck</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Minivans</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Exotic Cars</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                     </div>
                  </div>
                  {/* <div className="de-marquee-list" style="background-size: 100%; background-repeat: no-repeat;">
                    <div className="d-item" style="display: block; background-size: 100%; background-repeat: no-repeat;">
                      <span className="d-item-txt">SUV</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Hatchback</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Crossover</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Convertible</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Sedan</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Sports Car</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Coupe</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Minivan</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Station Wagon</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Truck</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Minivans</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                      <span className="d-item-txt">Exotic Cars</span>
                      <span className="d-item-display">
                        <i className="d-item-dot"></i>
                      </span>
                     </div>
                  </div> */}
                </div>
            </section>
  )
}

export default Slider