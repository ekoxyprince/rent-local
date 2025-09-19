import { Link } from "react-router-dom";

function Banner({children, className}) {
  return (
    <section className={`${className} px-[25px] md:px-[60px] banner bg-fixed relative py-[40px] md:py-[100px] bg-center bg-cover mb-[50px] md:mb-[100px]`}>
        <div className="overlay w-full h-full absolute left-0 top-0 bg-black/45"></div>
      {children}
    </section>
  );
}

export default Banner;
