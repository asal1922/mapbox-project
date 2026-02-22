import { MdLocationOn } from "react-icons/md";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setShowSuggestions, setSelectedMode } from "@/store/slices/uiSlice";

type Props = {
  staticResults: {
    id: number;
    title: string;
    subtitle: string;
  }[];
  setValue: any;
};

const Suggestions = ({
  staticResults,
  setValue,
}: Props) => {
  const dispatch = useAppDispatch();

  const { showSuggestions, activeInput } = useAppSelector((state) => state.ui);

  const handleSuggestionClick = (title: string) => {
    if (activeInput) {
      setValue(activeInput, title);
    }
    dispatch(setShowSuggestions(false));
    dispatch(setSelectedMode(null));
  };

  if (!showSuggestions) return null;

  return (
    <div className="bg-white rounded-xl shadow-lg border mt-2 max-h-60 overflow-y-auto px-4">
      {staticResults.map((item) => (
        <div
          key={item.id}
          className="p-3 border-b last:border-none hover:bg-gray-100 cursor-pointer flex gap-2"
          onClick={() => handleSuggestionClick(item.title)}
        >
          <MdLocationOn className="text-gray-500 mt-1" />
          <div className="text-sm">
            <div className="font-medium">{item.title}</div>
            <div className="text-gray-500 text-xs">{item.subtitle}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Suggestions;