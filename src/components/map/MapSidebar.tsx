'use client';

//next//
import { useRouter, usePathname, useSearchParams } from 'next/navigation';

//store//
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setOpenSearchBox,
  setOpenRouterBox,
  setSelectedMode,
  resetUi,
} from '@/store/slices/uiSlice';
import { removeMarker } from '@/store/slices/markersSlice';

//common//
import IconShape from '../common/icon';
import BottomSheet from '../common/BottomSheet';

//components//
import SearchBox from '../search/SearchBox';
import RouterBox from '../routingSidebar';
import PlaceInfoBox from '../infoBox/Placeinfobox';

//react
import { useEffect, useState } from 'react';

const MapSidebar = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const { openSearchBox, openRouterBox } = useAppSelector((state) => state.ui);
  const { markers } = useAppSelector((state) => state.markers);

  const isOpen = openSearchBox || openRouterBox;

  const [isMobile, setIsMobile] = useState(false);
  const [routingVisible, setRoutingVisible] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 730);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  useEffect(() => {
    if (openRouterBox) {
      setRoutingVisible(false);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setRoutingVisible(true));
      });
    } else {
      setRoutingVisible(false);
    }
  }, [openRouterBox]);

  const hasSearch = searchParams.has('search');
  const hasRouting = searchParams.has('routing');
  const hasPlace = searchParams.has('place');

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

  const handleBack = () => {
    if (hasPlace && hasSearch) {
      router.push(`${pathname}?search`);
      return;
    }
    if (hasSearch || hasRouting) {
      dispatch(setOpenSearchBox(false));
      dispatch(setOpenRouterBox(false));
      dispatch(setSelectedMode(null));
      if (hasSearch) {
        markers.filter((m) => m.type === 'search').forEach((m) => dispatch(removeMarker(m.id)));
      }
      if (hasRouting) {
        markers
          .filter((m) => m.type === 'origin' || m.type === 'destination')
          .forEach((m) => dispatch(removeMarker(m.id)));
      }
      router.push(pathname);
      return;
    }
    router.back();
  };

  const handleClose = () => {
    dispatch(resetUi());
    markers.forEach((m) => dispatch(removeMarker(m.id)));
    router.push(pathname);
  };

  // ── MOBILE ────────────────────────────────────────────────────
  if (isMobile) {
    return (
      <>
        {!isOpen && (
          <div className="absolute bottom-20 right-4 z-50 flex flex-col gap-3">
            <button
              onClick={openRouting}
              className="w-14 h-14 bg-blue-600 text-white rounded-2xl shadow-xl flex items-center justify-center hover:bg-blue-700 active:scale-95 transition-all"
            >
              <IconShape name="routing" className="w-7 h-7" />
            </button>
            <button
              onClick={openSearch}
              className="w-14 h-14 bg-white rounded-2xl shadow-xl flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all border border-gray-200"
            >
              <IconShape name="search" className="w-7 h-7 text-gray-700" />
            </button>
          </div>
        )}

        {openRouterBox && (
          <>
            <div
              className="fixed inset-0 bg-black/10 z-40 transition-opacity duration-300"
              style={{ opacity: routingVisible ? 1 : 0 }}
              onClick={handleClose}
            />
            <div
              className="fixed inset-0 z-50 bg-white overflow-hidden flex flex-col"
              style={{
                transform: routingVisible ? 'translateY(0)' : 'translateY(-100%)',
                transition: 'transform 0.4s cubic-bezier(0.32, 0.72, 0, 1)',
              }}
            >
              <RouterBox onBack={handleBack} onClose={handleClose} />
            </div>
          </>
        )}

        <BottomSheet
          isOpen={openSearchBox}
          onClose={handleClose}
        >
          {hasPlace
            ? <PlaceInfoBox onBack={handleBack} onClose={handleClose} />
            : <SearchBox onBack={handleBack} onClose={handleClose} />
          }
        </BottomSheet>
      </>
    );
  }

  return (
    <div className="absolute top-4 right-4 z-50">
      <div
        className={`
          ${isOpen ? 'fixed top-0 right-0 h-screen z-50 rounded-t-none' : 'relative'}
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

        {openSearchBox && hasPlace && <PlaceInfoBox onBack={handleBack} onClose={handleClose} />}
        {openSearchBox && !hasPlace && <SearchBox onBack={handleBack} onClose={handleClose} />}
        {openRouterBox && <RouterBox onBack={handleBack} onClose={handleClose} />}
      </div>
    </div>
  );
};

export default MapSidebar;