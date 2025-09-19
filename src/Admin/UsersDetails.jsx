import React from "react";
import { Link } from "react-router-dom";
import LightGallery from "lightgallery/react";
import "lightgallery/css/lightgallery.css";
import im from "@/assets/images/DL.jpg";
import lgZoom from "lightgallery/plugins/zoom";
import "lightgallery/css/lg-zoom.css";
import Buttons from "@/components/ui/Button";
import useFetch from "@/hooks/useFetch";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { patchApi } from "@/services/api";
import toast from "react-hot-toast";

function UsersDetails() {
  const onInit = () => {
    console.log("lightGallery has been initialized");
  };
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { data, refetch } = useFetch(`/api/find_client/${id}`);
  const { register, reset } = useForm({ defaultValues: {} });
  useEffect(() => {
    reset(data);
  }, [data]);
  const updateStatus = async () => {
    toast.promise(patchApi(`/api/admin/client/${id}`), {
      loading: "updating status..",
      success: () => {
        refetch();
        return "status updated!";
      },
      error: (err) => err.message,
    });
  };
  return (
    <div>
      <div className="px-4 py-3 mb-8 rounded-lg shadow-md bg-gray-800 document pb-[20px] md:pb-[30px]">
        <h2 className="font-Cabin text-white text-[17px] md:text-[20px] tracking-wide pb-[7px] md:pb-[13px] border-b-1 border-white/40 mb-[10px] md:mb-[20px]">
          Documents
        </h2>
        <form action="" className="font-Cabin">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text  text-[15px] text-white">
                  Driving License Number
                </span>
              </div>
              <input
                type="text"
                {...register("driverLicenseNumber")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Date Of Birth
                </span>
              </div>
              <input
                type="text"
                {...register("dateOfBirth")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Insurance Company
                </span>
              </div>
              <input
                type="text"
                {...register("insuranceCompany")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Policy Number
                </span>
              </div>
              <input
                type="text"
                {...register("insurancePolicyNumber")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Name Of Policy Holder
                </span>
              </div>
              <input
                type="text"
                value={data?.firstname + " " + data?.lastname}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
          </div>
          <div className="images grid grid-cols-1 md:grid-cols-2 gap-5 mt-[20px] md:mt-[30px]">
            <div className="form-control">
              <div className="label">
                <span className="label-text text-[15px] text-white mb-1">
                  Driving License Front Image
                </span>
              </div>
              <LightGallery
                onInit={onInit}
                speed={500}
                plugins={[lgZoom]}
                elementClassNames="bg-red-500 w-full max-h-[300px] rounded-md overflow-hidden"
              >
                <Link to={data?.licenseFrontImage} className="img-hold">
                  <img
                    className="w-full h-full object-cover"
                    src={data?.licenseFrontImage}
                    alt=""
                  />
                </Link>
              </LightGallery>
            </div>
            <div className="form-control">
              <div className="label">
                <span className="label-text text-[15px] text-white mb-1">
                  Driving License Back Image
                </span>
              </div>
              <LightGallery
                onInit={onInit}
                speed={500}
                plugins={[lgZoom]}
                elementClassNames="bg-red-500 w-full max-h-[300px] rounded-md overflow-hidden"
              >
                <Link to={data?.licenseBackImage} className="img-hold">
                  <img
                    className="w-full h-full object-cover"
                    src={data?.licenseBackImage}
                    alt=""
                  />
                </Link>
              </LightGallery>
            </div>
          </div>
          <div className="images grid grid-cols-1 md:grid-cols-2 gap-5 mt-[20px] md:mt-[30px]">
            <div className="form-control">
              <div className="label">
                <span className="label-text text-[15px] text-white mb-1">
                  Insurance Policy Image
                </span>
              </div>
              <LightGallery
                onInit={onInit}
                speed={500}
                plugins={[lgZoom]}
                elementClassNames="bg-red-500 w-full max-h-[300px] rounded-md overflow-hidden"
              >
                <Link to={data?.insuranceImage} className="img-hold">
                  <img
                    className="w-full h-full object-cover"
                    src={data?.insuranceImage}
                    alt=""
                  />
                </Link>
              </LightGallery>
            </div>
          </div>

          {data?.status != "verified" ? (
            <div className=" flex flex-wrap justify-between items-center mt-2 md:mt-6">
              <label className="label cursor-pointer flex-col items-start">
                <span className="label-text text-white font-syne mb-1 text-[14px] md:text-[17px]">
                  Check if user documents is verified
                </span>
                <input
                  type="checkbox"
                  onChange={updateStatus}
                  className="checkbox checkbox-sm checkbox-primary"
                />
              </label>
            </div>
          ) : null}
        </form>
      </div>

      <div className="px-4 py-3 mb-8 rounded-lg shadow-md bg-gray-800 user-details pb-[20px] md:pb-[30px]">
        <h2 className="font-Cabin text-white text-[17px] md:text-[20px] tracking-wide pb-[7px] md:pb-[13px] border-b-1 border-white/40 mb-[10px] md:mb-[20px]">
          User Details
        </h2>
        <form action="" className="font-Cabin">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text  text-[15px] text-white">
                  FullName
                </span>
              </div>
              <input
                type="text"
                value={data?.firstname + " " + data?.lastname}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">Email</span>
              </div>
              <input
                type="email"
                {...register("email")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Phone Number
                </span>
              </div>
              <input
                type="text"
                {...register("phone")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Country
                </span>
              </div>
              <input
                type="text"
                {...register("country")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">State</span>
              </div>
              <input
                type="text"
                {...register("state")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">City</span>
              </div>
              <input
                type="text"
                {...register("city")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
            <div className="form-control w-full">
              <div className="label">
                <span className="label-text text-[15px] text-white">
                  Zip Code
                </span>
              </div>
              <input
                type="text"
                {...register("zipcode")}
                className="input input-bordered w-full bg-transparent border-gold border-2 focus:border-gold text-white"
              />
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UsersDetails;
