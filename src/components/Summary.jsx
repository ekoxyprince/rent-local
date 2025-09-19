import React from "react";

function Summary({ data, car }) {
  return (
    <div className="sticky top-[120px] w-full">
      <section>
        <h2 className="font-normal text-[20px] text-[#965A3E] font-Pin pb-[3px] md:pb-[10px] border-b border-[#965A3E]">
          Summary
        </h2>
        <div className="mt-[10px]">
          <div className="pickup mb-[10px]">
            <h5 className=" font-bold text-[15px] font-Cabin mb-[2px]">
              Pickup{" "}
            </h5>
            <p className=" font-Mont text-[15px] font-normal mb-[2px]">
              {new Date(data?.pickupDate.toString()).toDateString()} @{" "}
              {new Date(data?.pickupDate.toString()).toTimeString()}
            </p>
            <p className=" font-Mont text-[14px] font-semibold text-black">
              Location: {data?.pickupLocation}
            </p>
          </div>
          <div className="Return mb-[10px]">
            <h5 className=" font-bold text-[15px] font-Cabin mb-[2px]">
              Return{" "}
            </h5>
            <p className=" font-Mont text-[15px] font-normal mb-[2px]">
              {new Date(data?.returnDate.toString()).toDateString()} @{" "}
              {new Date(data?.returnDate.toString()).toTimeString()}
            </p>
            <p className=" font-Mont text-[14px] font-semibold text-black">
              Location: {data?.returnLocation}
            </p>
          </div>
          <div className="name pb-[10px] border-b-1 mt-[10px]">
            <p className=" font-Mont uppercase text-[15.44px] mb-[5px] font-medium">
              {car?.name}
            </p>
            <p className="font-Mont text-[15px] text-black flex justify-between items-center">
              {data?.interval}x Days:{" "}
              <span>${car?.price * data?.interval}</span>
            </p>
          </div>
          <div className="mill flex flex-col gap-1 mt-[10px]">
            <p className="font-Cabin text-[15px] font-bold">Miscellaneous</p>
            <p className="font-Mont text-[15px] flex justify-between items-center">
              Sales Tax (12.88%):{" "}
              <span>${car?.price * data?.interval * 0.1288}</span>
            </p>
            <p className="font-Mont text-[15px] flex justify-between items-center">
              Security Deposit: <span>$1,000</span>
            </p>
            <p className="font-Mont text-[15px]">Included Distance</p>
            <p className="font-Mont text-[15px]">{car?.tripMile} miles</p>
            <p className="font-Mont uppercase text-[17.5px] font-medium flex justify-between items-center">
              Total{" "}
              <span className="text-[23.9px] font-bold">
                $
                {Number(
                  car?.price * data?.interval +
                    Number(car?.price * data?.interval * 0.1288)
                ) + 1000}
              </span>
            </p>
            <p className="text-[13.89px] font-Jost">
              <span className="font-generalSans font-bold text-[14.56px] text-[#EF4444]">
                N/B:
              </span>{" "}
              Additional $8 charge per every extra mile.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Summary;
