//store//
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setTimeMode } from "@/store/slices/uiSlice";

//string//
import { TIME_MODES } from "./strings";

const TimeToggle = () => {
  const dispatch = useAppDispatch();
  const { timeMode } = useAppSelector((state) => state.ui);

  const handleTimeModeChange = (mode: string) => {
    dispatch(setTimeMode(mode));
  };

  return (
    <>
      <div className="w-full h-2.5 bg-gray-200/55 px-4" />

      <span className="text-sm font-medium text-gray-500 px-4 mt-3">
        زمان حرکت یا رسیدنت مشخص کن (فعال در تهران، کرج و مشهد)
      </span>

      <div className="w-19/20 bg-white border rounded-2xl p-1 flex items-center mt-2 mx-2">
        {TIME_MODES.map((mode) => (
          <button
            key={mode.value}
            onClick={() => handleTimeModeChange(mode.value)}
            className={`flex-1 py-2 text-sm rounded-xl transition-colors duration-150 cursor-pointer
              ${timeMode === mode.value
                ? "bg-blue-100 text-gray-900 font-medium"
                : "text-gray-500"
              }`}
          >
            {mode.label}
          </button>
        ))}
      </div>

      <div className="w-full h-2.5 bg-gray-200/55 px-4" />
    </>
  );
};

export default TimeToggle;