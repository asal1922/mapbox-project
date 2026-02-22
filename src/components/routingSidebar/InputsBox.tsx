import Image from "next/image";
import { MdClose } from "react-icons/md";
import IconShape from "../common/icon";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setSelectedMode,
  setShowSuggestions,
  setActiveInput,
} from "@/store/slices/uiSlice";

type Props = {
  register: any;
  watch: any;
  setValue: any;
  removeByType: (type: "origin" | "destination") => void;
};

const InputsBox = ({
  register,
  watch,
  setValue,
  removeByType,
}: Props) => {
  const dispatch = useAppDispatch();

  const origin = watch("origin");
  const destination = watch("destination");

  const handleOriginFocus = () => {
    dispatch(setSelectedMode("origin"));
    dispatch(setActiveInput("origin"));
  };

  const handleDestinationFocus = () => {
    dispatch(setSelectedMode("destination"));
    dispatch(setActiveInput("destination"));
  };

  const handleOriginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length > 0) {
      dispatch(setShowSuggestions(true));
      dispatch(setSelectedMode(null));
    } else {
      dispatch(setShowSuggestions(false));
    }
  };

  const handleDestinationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.value.length > 0) {
      dispatch(setShowSuggestions(true));
      dispatch(setSelectedMode(null));
    } else {
      dispatch(setShowSuggestions(false));
    }
  };

  const handleClearOrigin = () => {
    setValue("origin", "");
    removeByType("origin");
  };

  const handleClearDestination = () => {
    setValue("destination", "");
    removeByType("destination");
  };

  return (
    <div className="w-[94%] bg-white border rounded-lg shadow mx-2 px-4 py-2 relative">

      <div className="absolute right-6 top-8 bottom-8 border-l-2 border-dashed border-gray-300 my-1"></div>

      <div className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10">
        <IconShape name="switch" className="w-4 h-4 text-gray-600" />
      </div>

      <div className="flex items-center gap-3 pb-3 relative">
        <div className="relative w-4 h-4">
          <Image
            src="/origin.png"
            alt="origin marker"
            fill
            className="object-contain"
            draggable={false}
          />
        </div>

        <input
          {...register("origin")}
          placeholder="مبدا را انتخاب کنید"
          className="flex-1 text-sm text-gray-800 py-1 placeholder:text-gray-800 outline-none bg-transparent"
          onFocus={handleOriginFocus}
          onChange={handleOriginChange}
        />

        {origin && (
          <MdClose
            size={18}
            className="cursor-pointer text-gray-400"
            onClick={handleClearOrigin}
          />
        )}
      </div>

      <div className="mx-4 w-10/12 h-px bg-gray-200"></div>
      <div className="flex items-center gap-3 pt-3 relative">
        <div className="relative w-4 h-4">
          <Image
            src="/destination.png"
            alt="destination marker"
            fill
            className="object-contain"
            draggable={false}
          />
        </div>

        <input
          {...register("destination")}
          placeholder="مقصد را انتخاب کنید"
          className="flex-1 text-sm text-gray-800 py-1 placeholder:text-gray-800 outline-none bg-transparent"
          onFocus={handleDestinationFocus}
          onChange={handleDestinationChange}
        />

        {destination && (
          <span onClick={handleClearDestination}>
            <IconShape name="close" className="cursor-pointer w-4 h-4 " />
          </span>
        )}
      </div>
    </div >
  );
};

export default InputsBox;