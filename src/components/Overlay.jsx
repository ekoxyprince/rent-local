import { FadeLoader } from "react-spinners";

export default function Overlay() {
  return (
    <div className="w-full h-[100vh] fixed left-0 right-0 top-0 bottom-0 bg-[rgba(0,0,0,0.3)] flex flex-col items-center justify-center z-40">
      <FadeLoader color="black" />
    </div>
  );
}
