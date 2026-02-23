//type//
import { IconNameType } from "@/types/icons";

//common//
import IconShape from "../common/icon";

//store//
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTransport } from "@/store/slices/uiSlice";

//string//
import {TRANSPORT_OPTIONS } from "./strings";



const TransportTabs = () => {
  const dispatch = useAppDispatch();
  const { transport } = useAppSelector((state) => state.ui);

  const handleTransportChange = (transportType: string) => {
    dispatch(setTransport(transportType));
  };

  return (
    <div className="flex justify-between gap-2 text-gray-600 px-4">
      {TRANSPORT_OPTIONS.map((item) => (
        <div
          key={item.id}
          onClick={() => handleTransportChange(item.id)}
          className={`flex flex-col items-center text-xs flex-1 py-2 rounded-xl bg-gray-100 cursor-pointer transition
            ${
              transport === item.id
                ? "bg-white shadow text-blue-700 font-medium!"
                : ""
            }
          `}
        >
          <IconShape
            name={item.icon as IconNameType}
            className="w-6.5 h-6.5"
            fill={transport === item.id ? "#4052D6" : undefined}
          />
          <span className="text-xs font-medium!">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

export default TransportTabs;