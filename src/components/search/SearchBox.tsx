'use client';

import { useForm } from "react-hook-form";
import IconShape from "../common/icon";
import { CategorySwiper } from "./categorySwiper";
import { useAppDispatch } from "@/store/hooks";
import { setOpenSearchBox, setSelectedMode } from "@/store/slices/uiSlice";

type FormValues = {
  search: string;
};

const mockResults = [
  {
    title: "تیونینگ m3",
    address: "بلوار شهید رفیعی، رفیعی 13",
  },
  {
    title: "مجتمع سامان، بلوک IIM",
    address: "اقدسیه، اقدسیه 24 (محله نقویه)",
  },
  {
    title: "فروشگاه M Wear 3",
    address: "بلوار سجاد (محله سجاد شهر)",
  },
];

const SearchBox = () => {
  const dispatch = useAppDispatch();

  const { register, watch } = useForm<FormValues>({
    defaultValues: { search: "" },
  });

  const searchValue = watch("search");
  const isSearching = searchValue.trim().length > 0;

  const handleBack = () => {
    dispatch(setOpenSearchBox(false));
    dispatch(setSelectedMode(null));
  };

  return (
    <div className="flex flex-col h-full bg-white">

      {/* Header */}
      <div className="px-4 pt-4">
        <div className="flex items-center gap-3 bg-gray-100 rounded-full px-4 py-3">

          <span className="cursor-pointer" onClick={handleBack}>
            <IconShape
              name="arrow"
              className="w-5 h-5 text-gray-600 rotate-180"
            />
          </span>

          <input
            {...register("search")}
            placeholder="جستجو در نشان"
            className="flex-1 bg-transparent outline-none text-sm text-gray-800 placeholder-gray-500"
          />

          <IconShape name="arrow" className="w-5 h-5 text-gray-600" />
        </div>
      </div>

      {/* اگر چیزی تایپ نشده */}
      {!isSearching && (
        <>
          <CategorySwiper />
          <div className="h-2 bg-gray-100 mt-2" />

          <div className="flex-1 px-4 pt-4">
            <div className="text-sm text-gray-400 text-center mt-10">
              تاریخچه جستجوی شما اینجا نمایش داده خواهد شد
            </div>
          </div>
        </>
      )}

      {/* وقتی کاربر تایپ می‌کند */}
      {isSearching && (
        <div className="flex-1 overflow-y-auto mt-4">

          <div className="px-4 mb-3 flex items-center justify-between">
            <span className="text-sm font-medium">
              همه نتایج برای «{searchValue}»
            </span>

            <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center">
              <IconShape name="search" className="w-4 h-4 text-red-500" />
            </div>
          </div>

          <div className="divide-y">
            {mockResults.map((item, index) => (
              <div
                key={index}
                className="px-4 py-3 flex items-start justify-between cursor-pointer hover:bg-gray-50"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-gray-800">
                    {item.title}
                  </span>
                  <span className="text-xs text-gray-500 mt-1">
                    {item.address}
                  </span>
                </div>

                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <IconShape name="searchLocation" className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default SearchBox;