import { CiSearch } from "react-icons/ci";
import car1 from "@/assets/images/lambo1.webp";
import car2 from "@/assets/images/mc1.webp";
import car3 from "@/assets/images/bently1.webp";
import car4 from "@/assets/images/bently2.webp";
import car5 from "@/assets/images/lambo3.webp";
import { HiOutlineClipboardDocumentList } from "react-icons/hi2";
import { Link } from "react-router-dom";
import AdminModal from "./components/AdminModal";
import { RiDeleteBin6Line } from "react-icons/ri";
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
import useFetch from "@/hooks/useFetch";
import { deleteApi } from "@/services/api";
import toast from "react-hot-toast";
import { useState } from "react";

function BookingHistory() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { data, refetch } = useFetch("/api/admin/orders", "orders");
  const [deleteId, setDeleteId] = useState(null);
  async function handleDelete() {
    toast.promise(deleteApi(`/api/admin/order/${deleteId}`), {
      loading: "Deleting...",
      success: (data) => {
        refetch();
        return "deleted";
      },
      error: (error) => {
        return error.message;
      },
    });
  }
  return (
    <div className="overflow-hidden">
      <div className="flex justify-between items-center mb-4 md:mb-8">
        <h4 className=" text-lg font-semibold text-gray-300 font-syne">
          Booking History
        </h4>
      </div>
      <div className="w-full rounded-lg shadow-xs mt-[20px] md:mt-[40px]">
        <div className="w-full overflow-x-auto table-over scrollbar  scrollbar-thumb-slate-700 scrollbar-track-slate-300">
          <table className="w-full whitespace-nowrap ">
            <thead>
              <tr className="font-syne text-xs font-semibold tracking-wide text-left uppercase border-b border-gray-700 text-gray-400 bg-gray-800">
                <th className="px-4 py-4">#</th>
                <th className="px-4 py-4">Customer Name</th>
                <th className="px-4 py-4">CAR</th>
                <th className="px-4 py-4">Start Date</th>
                <th className="px-4 py-4">End Date</th>
                <th className="px-4 py-4">Payment</th>
                <th className="px-4 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className=" font-Cabin divide-y divide-gray-700/50 whitespace-nowrap">
              {data?.orders?.map((data, index) => {
                const { car, client, pickupDate, returnDate, status, _id } =
                  data;
                return (
                  <tr className="text-gray-400 even:bg-gray-800 odd:bg-[#121317]">
                    <td className="px-4 py-3" key={index}>
                      {index + 1}
                    </td>
                    <td className="px-4 py-3 text-sm md:text-[16px]">
                      {client?.firstname + " " + client?.lastname}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center text-sm">
                        <div className="relative w-[70px] md:w-[150px] h-[50px] md:h-[70px] border-2 mr-3 rounded-md  md:block">
                          <img
                            className="object-cover w-full h-full object-center"
                            src={car?.images[0].url}
                            alt=""
                            loading="lazy"
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-sm md:text-[16px] w-[150px] whitespace-nowrap text-ellipsis overflow-hidden">
                            {car?.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm md:text-[16px]">
                      {pickupDate}
                    </td>
                    <td className="px-4 py-3 text-sm md:text-[16px]">
                      {returnDate}
                    </td>
                    <td className="px-4 py-3 text-xs md:text-sm">
                      <span
                        className={`px-3 py-1 font-semibold leading-tight  rounded-full ${
                          data?.paymentStatus === "completed"
                            ? "bg-green-700 text-green-100"
                            : status === "canceled"
                            ? "text-red-100 bg-red-600"
                            : "text-red-100 bg-red-600"
                        }`}
                      >
                        {data?.paymentStatus}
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
                          <Link
                            to={`/dashboard/booking-history/history?id=${_id}`}
                          >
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
                          content="Delete"
                          closeDelay="200"
                        >
                          <Button
                            title="delete"
                            onPress={() => {
                              setDeleteId(_id);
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
                    Are you sure you want to delete this booking ?
                  </p>
                </ModalBody>
                <ModalFooter>
                  <Button color="success" variant="light" onPress={onClose}>
                    Close
                  </Button>
                  <Button
                    color="danger"
                    className=" text-white"
                    onPress={async () => {
                      await handleDelete();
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

export default BookingHistory;
