'use client';

import { useRouter, usePathname } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setOpenSearchBox,
  setOpenRouterBox,
  setSelectedMode,
} from '@/store/slices/uiSlice';

import IconShape from './common/icon';
import SearchBox from './search/SearchBox';
import RouterBox from './routingSidebar';

const MapSidebar = () => {
  const dispatch = useAppDispatch();

  const { openSearchBox, openRouterBox } = useAppSelector(
    (state) => state.ui
  );

  const isOpen = openSearchBox || openRouterBox;

  const router = useRouter();
  const pathname = usePathname();

  // وقتی منو باز می‌شه، query اضافه می‌کنیم
  const openSearch = () => {
    dispatch(setOpenSearchBox(true));
    dispatch(setOpenRouterBox(false));
    router.push(`${pathname}?search`);
  };

  const openRouting = () => {
    dispatch(setOpenRouterBox(true));
    dispatch(setOpenSearchBox(false));
    router.push(`${pathname}?routing`);
  };

  // وقتی back یا close زده می‌شه، query پاک می‌کنه
  const closeAll = () => {
    dispatch(setOpenSearchBox(false));
    dispatch(setOpenRouterBox(false));
    dispatch(setSelectedMode(null));
    router.push(pathname);
  };

  return (
    <div className="absolute top-4 right-4 z-50">
      <div
        className={`
          ${isOpen
            ? 'fixed top-0 right-0 h-screen z-50 rounded-t-none'
            : 'relative'
          }
          w-100
          bg-white
          border border-gray-200
          rounded-2xl
          shadow-xl
          overflow-hidden
          transition-all duration-300 ease-in-out
          ${isOpen ? 'h-screen py-4.5' : 'h-12'}
        `}
      >
        {!isOpen && (
          <div className="h-12 flex items-center justify-between px-4 cursor-pointer">
            <span className="text-gray-500 text-sm">جستجو در نشان</span>

            <div className="flex gap-3 text-lg">
              <span onClick={openSearch}>
                <IconShape name="search" className="w-7 h-7" />
              </span>

              <span onClick={openRouting}>
                <IconShape name="routing" className="w-7 h-7" />
              </span>
            </div>
          </div>
        )}

        {openSearchBox && <SearchBox />}

        {openRouterBox && <RouterBox />}
      </div>
    </div>
  );
};

export default MapSidebar;