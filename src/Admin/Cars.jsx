import React from "react";
import car1 from "@/assets/images/lambo1.webp";
import car2 from "@/assets/images/mc1.webp";
import car3 from "@/assets/images/bently1.webp";
import car4 from "@/assets/images/bently2.webp";
import car5 from "@/assets/images/lambo3.webp";
import car6 from "@/assets/images/r&r.webp";
import { LiaMoneyBillWaveSolid } from "react-icons/lia";
import { MdOutlineEdit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { CiSearch } from "react-icons/ci";
import AdminModal from "./components/AdminModal";
import {
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Tooltip,
  Input,
} from "@nextui-org/react";
import Inputs from "@/components/Inputs";
import { Link } from "react-router-dom";
import useFetch from "@/hooks/useFetch";
import { useState } from "react";
import { deleteApi } from "@/services/api";
import toast from "react-hot-toast";

function Cars() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { data, isPending, refetch } = useFetch("/api/cars", "keys");
  const [id, setId] = useState("");
  const handleDelete = () => {
    toast.promise(deleteApi(`/api/car/${id}`), {
      loading: "deleting...",
      success: () => {
        refetch();
        return "Deleted!";
      },
      error: "error deleting car!",
    });
  };
  return (
    <div className="overflow-hidden">
      <div className="flex justify-between items-center mb-4 md:mb-8">
        <h4 className=" text-lg font-semibold text-gray-300 font-syne">
          All Cars
        </h4>
        <Link to="/dashboard/cars/add-cars">
          <Button className="bg-transparent border-2 border-gold text-white">
            Add Car
          </Button>
        </Link>
      </div>

      <div className="flex justify-between items-center gap-[20px] flex-wrap"></div>
      <div className="w-full rounded-lg shadow-xs mt-[20px] md:mt-[40px]">
        <div className="w-full overflow-x-auto table-over scrollbar  scrollbar-thumb-slate-700 scrollbar-track-slate-300">
          <table className="w-full whitespace-nowrap ">
            <thead>
              <tr className="font-syne text-xs font-semibold tracking-wide text-left uppercase border-b border-gray-700 text-gray-400 bg-gray-800">
                <th className="px-4 py-4">#</th>
                <th className="px-4 py-4">CAR</th>
                <th className="px-4 py-4">Brand</th>
                <th className="px-4 py-4">Fuel</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className=" font-Cabin divide-y divide-gray-700/50 whitespace-nowrap">
              {data?.map((dt, index) => {
                const { name, images, price, brand, fuel, status, _id } = dt;
                return (
                  <tr className="text-gray-400 even:bg-gray-800 odd:bg-[#121317]">
                    <td className="px-4 py-3" key={index}>
                      {index + 1}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center text-sm">
                        <div className="relative w-[70px] md:w-[150px] h-[50px] md:h-[70px] border-2 mr-3 rounded-md  md:block">
                          <img
                            className="object-cover w-full h-full object-center"
                            src={images[0]?.url}
                            alt=""
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-sm md:text-[16px] w-[150px] whitespace-nowrap text-ellipsis overflow-hidden">
                            {name}
                          </p>
                          <p className="flex items-center mt-[5px] gap-1 text-xs text-gray-400">
                            <LiaMoneyBillWaveSolid className="text-[18px] text-white" />
                            <span className="text-sm">${price}</span>
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm md:text-[16px]">
                      {brand.name}
                    </td>

                    <td className="px-4 py-3 text-sm md:text-[16px]">{fuel}</td>
                    <td className="px-4 py-3 text-xs md:text-sm">
                      <span
                        className={`px-3 py-1 font-semibold leading-tight  rounded-full ${
                          status === "active"
                            ? "bg-green-700 text-green-100"
                            : status === "Retired"
                            ? "bg-gray-700 text-gray-100"
                            : "text-white bg-orange-600"
                        }`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center space-x-4 text-sm">
                        <Tooltip
                          showArrow={true}
                          classNames={{
                            base: ["before:bg-[#374151]"],
                            content: [
                              "py-2 px-3 ",
                              "text-black bg-[#374151] text-white font-syne rounded-md",
                            ],
                          }}
                          content="View"
                          closeDelay="200"
                        >
                          <Link to={`/dashboard/cars/view-car?id=${_id}`}>
                            <Button
                              isIconOnly
                              size="sm"
                              className=" bg-white/70 rounded-md flex justify-center items-center"
                            >
                              <HiOutlineClipboardDocumentList className="text-black text-[18px]" />
                            </Button>
                          </Link>
                        </Tooltip>
                        <Tooltip
                          showArrow={true}
                          classNames={{
                            base: ["before:bg-[#374151]"],
                            content: [
                              "py-2 px-3 ",
                              "text-black bg-[#374151] text-white font-syne rounded-md",
                            ],
                          }}
                          content="Edit"
                          closeDelay="200"
                        >
                          <Link to={`/dashboard/cars/edit-car?id=${_id}`}>
                            <Button
                              isIconOnly
                              size="sm"
                              className=" bg-white/70 capitalize rounded-md flex justify-center items-center"
                            >
                              <MdOutlineEdit className="text-black text-[18px]" />
                            </Button>
                          </Link>
                        </Tooltip>
                        <Tooltip
                          showArrow={true}
                          classNames={{
                            base: ["before:bg-[#374151]"],
                            content: [
                              "py-2 px-3 ",
                              "text-black bg-[#374151] text-white font-syne rounded-md",
                            ],
                          }}
                          content="Delete"
                          closeDelay="200"
                        >
                          <Button
                            title="delete"
                            onPress={() => {
                              setId(_id);
                              onOpen();
                            }}
                            isIconOnly
                            size="sm"
                            className=" bg-white/70 rounded-md flex justify-center items-center"
                          >
                            <RiDeleteBin6Line className="text-black text-[15px]" />
                          </Button>
                        </Tooltip>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      <div className="mod">
        <AdminModal
          isOpen={isOpen}
          onOpenChange={onOpenChange}
          onOpen={onOpen}
          size="sm"
          placement="center"
        >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalBody>
                  <p className="font-Cabin text-[16px] md:text-[17px]">
                    Are you sure you want to delete this car ?
                  </p>
                </ModalBody>
                <ModalFooter>
                  <Button color="success" variant="light" onPress={onClose}>
                    Close
                  </Button>
                  <Button
                    color="danger"
                    className=" text-white"
                    onPress={() => {
                      handleDelete();
                      onClose();
                    }}
                  >
                    delete
                  </Button>
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </AdminModal>
      </div>
    </div>
  );
}

export default Cars;
