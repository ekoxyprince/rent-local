import Buttons from "@/components/ui/Button";
import { useEffect, useState } from "react";
import car3 from "@/assets/images/bently1.webp";
import useFetch from "@/hooks/useFetch";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { patchApi } from "@/services/api";

function SingleBooking() {
  const [bookStatus, setBookStatus] = useState("Upcoming");
  const handleBooking = (e) => {
    setBookStatus(e.target.value);
  };
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { data, refetch } = useFetch(`/api/admin/order/${id}`, `order-${id}`);
  const { register, reset, handleSubmit } = useForm({ defaultValues: {} });
  useEffect(() => {});
  const onSubmit = (dt) => {
    toast.promise(patchApi(`/api/admin/order/${id}`, dt), {
      loading: "updating",
      success: () => {
        refetch();
        return "updated";
      },
      error: (err) => err.message,
    });
  };

  return (
    <div>
      <div className="px-4 py-3 mb-8 rounded-lg shadow-md bg-gray-800 pb-[20px] md:pb-[30px] h-fit">
        <h2 className="font-Cabin text-white text-[17px] md:text-[20px] tracking-wide pb-[7px] md:pb-[13px] border-b-1 border-white/40 mb-[10px] md:mb-[20px]">
          Booking Details
        </h2>
        <div className="car-im mb-[10px] md:mb-[15px]">
          <img
            className="w-[100px] h-[70px] md:w-[150px] md:h-[100px] rounded-md object-cover"
            src={data?.car.images[0].url}
            alt=""
          />
          <p className="mt-2 text-white text-[15px] md:text-[18px] font-Cabin font-semibold">
            {data?.car.name}
          </p>
        </div>
        <div className="infos grid grid-cols-2 gap-[20px] md:gap-[40px]">
          <div className="font-syne flex flex-col gap-2 ">
            <p className="text-white">
              Name:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {" "}
                {data?.client.firstname + " " + data?.client.lastname}
              </span>
            </p>
            <p className="text-white">
              Booking Date:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {" "}
                {data ? new Date(data.createdAt).toLocaleString() : null}
              </span>
            </p>
            <p className="text-white">
              Start Date:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.pickupDate}
              </span>
            </p>
            <p className="text-white">
              Pickup Location:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.pickupLocation}
              </span>
            </p>
            <p className="text-white">
              Payment Status: <br />
              <span className="block w-fit font-Cabin text-[15px] mt-1 px-3 py-1 font-semibold leading-tight  rounded-full bg-green-700 text-green-100">
                {data?.paymentStatus}
              </span>
            </p>
          </div>
          <div className="font-syne flex flex-col gap-2 ">
            <p className="text-white">
              Email{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {" "}
                {data?.email}
              </span>
            </p>

            <p className="text-white">
              End Date:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.returnDate}
              </span>
            </p>

            <p className="text-white">
              Return Location:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.returnLocation}
              </span>
            </p>
            <p className="text-white">
              Order Status:
              <span className="block w-fit font-Cabin text-[15px] mt-1 px-3 py-1 font-semibold leading-tight  rounded-full bg-green-700 text-green-100">
                {data?.orderStatus}
              </span>
            </p>
          </div>
        </div>
        <p className="text-white font-syne pt-[7px] md:pt-[13px] border-t-1 border-white/40 mt-[10px] md:mt-[30px]">
          Total Price:{" "}
          <span className="font-Cabin text-[17px] opacity-80">
            ${data?.totalAmount}
          </span>
        </p>
      </div>

      <div className="px-4 py-3 mb-8 rounded-lg shadow-md bg-gray-800 pb-[20px] md:pb-[30px] h-fit">
        <h2 className="font-Cabin text-white text-[17px] md:text-[20px] tracking-wide pb-[7px] md:pb-[13px] border-b-1 border-white/40 mb-[10px] md:mb-[20px]">
          Update Status
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} action="" className="font-syne">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-white">Select the Status</span>
              </div>
              <select
                {...register("orderStatus")}
                className="select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
              >
                <option value="live" className="text-black text-[16px]">
                  Live
                </option>
                <option value="booked" className="text-black text-[16px]">
                  Booked
                </option>
                <option value="cancelled" className="text-black text-[16px]">
                  Cancelled
                </option>
                <option value="completed" className="text-black text-[16px]">
                  Completed
                </option>
              </select>
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-white">
                  Select Payment Status
                </span>
              </div>
              <select
                {...register("paymentStatus")}
                className="select select-bordered bg-transparent border-gold border-2 focus:border-gold text-white"
              >
                <option value={"refunded"} className="text-black text-[16px]">
                  Refunded
                </option>
                <option value={"completed"} className="text-black text-[16px]">
                  completed
                </option>
                <option value={"failed"} className="text-black text-[16px]">
                  Failed
                </option>
                <option value={"pending"} className="text-black text-[16px]">
                  Pending
                </option>
              </select>
            </div>
          </div>

          <Buttons className="bg-gold text-pri rounded-md py-[7px] w-full md:w-auto justify-center mb-[10px] md:font-medium md:rounded-md md:py-[8px] mt-[30px] ms-auto flex">
            Submit
          </Buttons>
        </form>
      </div>
    </div>
  );
}

export default SingleBooking;
