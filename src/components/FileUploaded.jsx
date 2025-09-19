import Files from "react-files";
import { FaCircleMinus } from "react-icons/fa6";
import { IoMdAdd } from "react-icons/io";
import Button from "./ui/Button";

function FileUploaded({Data: files, setData: setFiles, title}) {
    const handleChange = (newfiles) => {
        setFiles(newfiles);
      };
    
      const handleClearFiles = () => {
        setFiles([]);
      };
      
  return (
    <div className=" flex">
      <div className="files">
        <Files
          className="files-dropzone"
          onChange={handleChange}
          accepts={["image/png", ".pdf"]}
          maxFileSize={10000000}
          minFileSize={0}
          clickable
          multiple={false}
        >
          <p className="font-Mont text-[14px] font-medium text-black">
            {title}
          </p>
          <div className="files-list mt-[5px] md:mt-[7px]">
            {files.length > 0 && (
              <div className="flex gap-2 items-center">
                <div className="img-hold w-[90px] h-[70px] overflow-hidden rounded-sm">
                  <img
                    className="files-list-item-preview-image  w-full h-full object-cover"
                    src={files[0].preview.url}
                  />
                </div>

                <FaCircleMinus
                  className="text-sec text-[18px]"
                  onClick={handleClearFiles}
                />
              </div>
            )}
          </div>
          <div className="w-full bg-slate-100 h-8">
            {/* <Button className="flex py-[5px] text-[11px] items-center w-full whitespace-nowrap justify-center gap-1 rounded-sm border-sec border border-dashed font-light text-black md:text-[13.5px] md:py-[7px]">
              <IoMdAdd className="text-[19px] text-sec" />
              Add Image
            </Button> */}
          </div>
        </Files>
      </div>
    </div>
  );
}

export default FileUploaded