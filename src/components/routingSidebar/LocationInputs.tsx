import { LocationProps } from "./types/routing.type";


const LocationInputs = ({
  register,
  setSelectedMode,
  setShowSuggestions,
  setActiveInput,
}: LocationProps) => {
  return (
    <div className="w-[94%] bg-white border rounded-lg shadow mx-2 px-4 py-2 relative">
      <div className="flex items-center gap-3 pb-3 relative">
        <input
          {...register("origin")}
          placeholder="مبدا را انتخاب کنید"
          className="flex-1 text-sm outline-none bg-transparent"
          onFocus={() => {
            setSelectedMode("origin");
            setActiveInput("origin");
          }}
          onChange={(e) =>
            setShowSuggestions(e.target.value.length > 0)
          }
        />
      </div>

      <div className="mx-4 w-10/12 h-px bg-gray-200"></div>
      <div className="flex items-center gap-3 pt-3 relative">
        <input
          {...register("destination")}
          placeholder="مقصد را انتخاب کنید"
          className="flex-1 text-sm outline-none bg-transparent"
          onFocus={() => {
            setSelectedMode("destination");
            setActiveInput("destination");
          }}
          onChange={(e) =>
            setShowSuggestions(e.target.value.length > 0)
          }
        />
      </div>
    </div>
  );
};

export default LocationInputs;