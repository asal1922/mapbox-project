import { useForm } from "react-hook-form";
import Header from "./Header";
import InputsBox from "./InputsBox";
import SavedLocations from "./SavedLocations";
import Suggestions from "./Suggestions";
import TimeToggle from "./TimeToggle";
import TransportTabs from "./TransportTabs";
import { staticResults } from "./strings";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import {
  setOpenRouterBox,
  setSelectedMode,
} from "@/store/slices/uiSlice";
import { removeMarker } from "@/store/slices/markersSlice";

type FormValues = {
  origin: string;
  destination: string;
};

const RouterBox = () => {
  const dispatch = useAppDispatch();

  const { markers } = useAppSelector((state) => state.markers);

  const { register, watch, setValue } = useForm<FormValues>();


  const handleBack = () => {
    dispatch(setOpenRouterBox(false));
    dispatch(setSelectedMode(null));
  };

  const removeByType = (type: "origin" | "destination") => {
    const marker = markers.find((m) => m.type === type);
    if (marker) {
      dispatch(removeMarker(marker.id));
    }
  };

  return (
    <div className="w-full max-w-md bg-white h-screen rounded-2xl shadow-xl py-4 flex flex-col gap-4">

      <Header />

      <TransportTabs />

      <InputsBox
        register={register}
        watch={watch}
        setValue={setValue}
        removeByType={removeByType}
      />

      <SavedLocations />

      <TimeToggle />

      <Suggestions
        staticResults={staticResults}
        setValue={setValue}
      />

    </div>
  );
};

export default RouterBox;