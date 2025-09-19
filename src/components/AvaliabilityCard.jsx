import Button from "@/components/ui/Button";
import { Link } from "react-router-dom";

function AvaliabilityCard({children, className }) {
  
  return (
    <div className={`each bg-[#F5F5F5] w-full flex xl:flex-row flex-col justify-between items-center xl:pe-[20px] ${className}`}>
      {children}
    </div>
  );
}

export default AvaliabilityCard;
