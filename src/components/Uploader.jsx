import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import dayjs from "dayjs";
import { Images } from "@/assets/Images";
import { MdDeleteOutline } from "react-icons/md";

export default function Uploader({ label, file, setFile }) {
  //   const [file, setFile] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "image/jpeg": [],
      "image/png": [],
    },
    maxSize: 10 * 1024 * 1024, // 10 MB
    multiple: false,
  });

  const handleRemove = () => setFile(null);

  return (
    <div className="flex flex-col gap-2 w-full">
      <h3 className="font-Mont text-[14px] font-medium text-black">{label}</h3>

      {file ? (
        <div className="border border-[#0000001A] rounded-lg p-4 flex items-center justify-between bg-white">
          <div className="flex items-center gap-3">
            <img src={Images.imagePrev} alt="File Icon" />
            <div>
              <p className="text-[13px] line-clamp-1 font-Mont">{file.name}</p>
              <p className="text-[13px] line-clamp-1 font-Mont text-[#6D737A]">
                {(file.size / 1024).toFixed(1)} KB,{" "}
                {dayjs(file.lastModifiedDate || new Date()).format(
                  "D MMM, YYYY"
                )}
              </p>
              <div
                {...getRootProps()}
                className="text-[#409D27] text-[13.5px] font-Mont font-medium cursor-pointer mt-[10px]"
              >
                <input {...getInputProps()} />
                Replace Document
              </div>
            </div>
          </div>

          <div className="flex flex-col items-end gap-2">
            <button
              onClick={handleRemove}
              className="bg-[#E3444412] rounded-[7px] px-[15px] py-[5px] text-[13px] text-[#E34444] font-Mont flex items-center gap-[1.5px]"
            >
              <MdDeleteOutline className="text-[14px] text-[#E34444]" />
              Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          {...getRootProps()}
          className={`border-dashed border-2 border-[#DCE2EE] rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer ${
            isDragActive ? "border-blue-500" : ""
          }`}
        >
          <input {...getInputProps()} />
          <p className="font-Mont font-medium text-[#1D2026] text-[13px] mb-1">
            Attach File
          </p>
          <p className="font-Mont font-normal text-[#6D737A] text-[12px]">
            Drag and drop a file or browse file.
          </p>
          <p className="font-Mont font-normal text-[#6D737A] text-[12px] mt-1">
            Supported formats: .png, .jpeg
          </p>
          <p className="font-Mont font-normal text-[#6D737A] text-[12px]">
            Max size: 10MB
          </p>
        </div>
      )}
    </div>
  );
}

// export default function DriverLicenseUpload() {
//   return (

//   );
// }
