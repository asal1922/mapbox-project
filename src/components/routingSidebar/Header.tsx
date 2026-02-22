import IconShape from "../common/icon";
import { useAppDispatch } from "@/store/hooks";
import { setOpenRouterBox, setSelectedMode } from "@/store/slices/uiSlice";

const Header = () => {
  const dispatch = useAppDispatch();

  const handleBack = () => {
    dispatch(setOpenRouterBox(false));
    dispatch(setSelectedMode(null));
  };

  return (
    <div className="flex justify-between items-center px-6">
      <span className="font-bold text-lg text-gray-800">مسیریابی</span>
      <span onClick={handleBack} className="cursor-pointer">
        <IconShape name="close" className="w-6 h-6" />
      </span>
    </div>
  );
};

export default Header;