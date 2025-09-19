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
import { Link } from "react-router-dom";
import { Images } from "@/assets/Images";
import useFetch from "@/hooks/useFetch";
import { deleteApi } from "@/services/api";
import { useState } from "react";
import toast from "react-hot-toast";
function Brands() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [brandId, setBrandId] = useState("");
  const { data, isFetching, refetch } = useFetch("/api/brand", "brands");
  if (isFetching) {
    return;
  }
  function deleteBrand() {
    toast.promise(deleteApi(`/api/brand/${brandId}`), {
      loading: "deleting...",
      success: (res) => {
        refetch();
        return res.message;
      },
      error: (res) => res.message || "Error occured",
    });
  }
  return (
    <div className="overflow-hidden">
      <div className="flex justify-between items-center mb-4 md:mb-8">
        <h4 className=" text-lg font-semibold text-gray-300 font-syne">
          All Brands
        </h4>
        <Link to="/dashboard/brands/add-brands">
          <Button className="bg-transparent border-2 border-gold text-white">
            Add Brand
          </Button>
        </Link>
      </div>
      <div className="w-full rounded-lg shadow-xs mt-[20px] md:mt-[40px]">
        <div className="w-full overflow-x-auto table-over scrollbar  scrollbar-thumb-slate-700 scrollbar-track-slate-300">
          <table className="w-full whitespace-nowrap ">
            <thead>
              <tr className="font-syne text-xs font-semibold tracking-wide text-left uppercase border-b border-gray-700 text-gray-400 bg-gray-800">
                <th className="px-4 py-4">#</th>
                <th className="px-4 py-4">image</th>
                <th className="px-4 py-4">Brand Name</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className=" font-Cabin divide-y divide-gray-700/50 whitespace-nowrap">
              {data?.map((dt, index) => {
                const { image: icon, name, _id } = dt;
                return (
                  <tr className="text-gray-400 even:bg-gray-800 odd:bg-[#121317]">
                    <td className="px-4 py-3" key={index}>
                      {index + 1}
                    </td>

                    <td className="px-4 py-3 cons">
                      <div className="relative w-[80px]">
                        <img src={icon} alt="logo" />
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm md:text-[16px]">{name}</td>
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
                          content="Edit"
                          closeDelay="200"
                        >
                          <Link to={`/dashboard/brands/edit-brands?id=${_id}`}>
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
                              setBrandId(_id);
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
                    Are you sure you want to delete this brand ?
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
                      deleteBrand();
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

export default Brands;
