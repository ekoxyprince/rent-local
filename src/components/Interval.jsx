import { useState } from "react";
import { Select, SelectItem } from "@nextui-org/react";
import Sel from "./Sel";

function Interval() {
  const [value, setValue] = useState("");
  const days = [
    { key: "1", label: "1 Days" },
    { key: "2", label: "2 Days" },
    { key: "3", label: "3 Days" },
    { key: "4", label: "4 Days" },
    { key: "5", label: "5 Days" },
    { key: "6", label: "6 Days" },
    { key: "7", label: "7 Days" },
    { key: "8", label: "8 Days" },
  ];
  const handleSelectionChange = (e) => {
    setValue(e.target.value);
  };
  return (
    <>
      <Sel
        label={"Interval"}
        onChange={handleSelectionChange}
        selectedKeys={[value]}
        placeholder={"Select an interval"}
      >
        {days.map((data) => {
          const { label, key } = data;
          return (
            <SelectItem
              key={key}
              classNames={{ title: "font-Jost text-[15px] text-black" }}
            >
              {label}
            </SelectItem>
          );
        })}
      </Sel>
    </>
  );
}

export default Interval;
