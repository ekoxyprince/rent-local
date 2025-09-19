import { useEffect, useState } from "react";
import useFetch from "@/hooks/useFetch";
import { useSearchParams } from "react-router-dom";

function ApplicationDetails() {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const { data, refetch } = useFetch(
    `/api/admin/applications/${id}`,
    `apply-${id}`
  );
  useEffect(() => {});
  return (
    <div>
      <div className="px-4 py-3 mb-8 rounded-lg shadow-md bg-gray-800 pb-[20px] md:pb-[30px] h-fit">
        <h2 className="font-Cabin text-white text-[17px] md:text-[20px] tracking-wide pb-[7px] md:pb-[13px] border-b-1 border-white/40 mb-[10px] md:mb-[20px]">
          Application Details
        </h2>
        <div className="infos grid grid-cols-2 gap-[20px] md:gap-[40px]">
          <div className="font-syne flex flex-col gap-2 ">
            <p className="text-white">
              Fullname:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {" "}
                {data?.fullname}
              </span>
            </p>
            <p className="text-white">
              Application Date:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {" "}
                {data ? new Date(data.createdAt).toLocaleString() : null}
              </span>
            </p>
            <p className="text-white">
              Years of Experience:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.experience}
              </span>
            </p>
            <p className="text-white">
              Challenges Faced:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.challenge}
              </span>
            </p>
            <p className="text-white">
              Why choose us: <br />
              <span className="block w-fit font-Cabin text-[15px] mt-1 px-3 py-1 font-semibold leading-tight  rounded-sm bg-gray-700 text-green-100">
                {data?.note}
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
              Phone:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.phone}
              </span>
            </p>

            <p className="text-white">
              No of Vehicle:{" "}
              <span className="font-Cabin text-[15px] opacity-80">
                {data?.noOfVehicles}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ApplicationDetails;
