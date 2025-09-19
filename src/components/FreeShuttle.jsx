import train from '@/assets/images/train1.jpg'
import train2 from '@/assets/images/train2.jpg'
import train3 from '@/assets/images/train3.jpg'
import Button from './ui/Button'
import { Link } from 'react-router-dom'

function FreeShuttle({title}) {
  return (
    <div className="free-shuttle mt-[40px] md:mt-[100px] relative w-full min-h-[31vh] md:min-h-[60vh] lg:min-h-[80vh] bg-[url(./assets/images/train5.jpg)] bg-cover bg-left-top">
        <div className="content absolute gap-[15px] px-[25px] md:px-[60px] flex flex-col justify-center items-center w-full lg:w-[50%] h-full bg-[#000000d7] top-0 left-0">
            <h1 className=' font-Cabin text-white font-semibold text-[25px] md:text-[30px]'>FREE SHUTTLE</h1>
            <p className=' font-syne font-medium text-white text-center text-[17px] md:text-[25px]'>*Free Shuttle Available from Deer Park Train Station for {title} Rentals*</p>
            <Button className=" capitalize font-syne md:font-medium mt-[10px] md:mt-[15px] bg-sec text-white w-[85%] rounded-[15px] sm:w-[60%] md:py-[16px] md:rounded-[20px]">
                <Link>Contact us for more information</Link>
            </Button>
        </div>
    </div>
  )
}

export default FreeShuttle