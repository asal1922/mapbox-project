'use client';

//next//
import { useSearchParams, useRouter, usePathname } from 'next/navigation';

//react_lib//
import { MdLocationOn, MdDirections } from 'react-icons/md';

//store//
import { useAppDispatch } from '@/store/hooks';
import { setOpenRouterBox, setOpenSearchBox, setSelectedMode } from '@/store/slices/uiSlice';
import { addMarker } from '@/store/slices/markersSlice';

//components//
import { mapInputUpdateEvent } from '../map/MapComponent';

//common//
import IconShape from '../common/icon';

//react//
import { useEffect, useState } from 'react';
import { PlaceInfo, Props } from './infobox.types';

const PlaceInfoBox = ({ onBack, onClose }: Props) => {
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const [place, setPlace] = useState<PlaceInfo>({
    name: searchParams.get('name') ?? '',
    address: searchParams.get('address') ?? '',
    lat: parseFloat(searchParams.get('lat') ?? '0'),
    lng: parseFloat(searchParams.get('lng') ?? '0'),
  });

  useEffect(() => {
    if (!mapInputUpdateEvent) return;
    const handler = (e: Event) => {
      const { lng, lat, name, address } = (e as CustomEvent).detail;
      setPlace({ lng, lat, name, address });
      router.replace(
        `${pathname}?search&place=dragged&lng=${lng}&lat=${lat}&name=${encodeURIComponent(name)}&address=${encodeURIComponent(address)}`
      );
    };
    mapInputUpdateEvent.addEventListener('update-search-place', handler);
    return () => mapInputUpdateEvent?.removeEventListener('update-search-place', handler);
  }, [pathname, router]);

  const handleRouteToHere = () => {
    dispatch(addMarker({ id: `destination-from-search-${Date.now()}`, lat: place.lat, lng: place.lng, type: 'destination' }));
    dispatch(setOpenRouterBox(true));
    dispatch(setOpenSearchBox(false));
    dispatch(setSelectedMode(null));
    router.push(`${pathname}?routing&destName=${encodeURIComponent(place.name)}`);
  };

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-3">
        <span onClick={onBack} className="cursor-pointer">
          <IconShape name="arrow" className="w-6 h-6 rotate-180" />
        </span>
        <span className="flex-1 font-medium text-gray-800 text-base truncate">{place.name}</span>
        <span onClick={onClose} className="cursor-pointer">
          <IconShape name="close" className="w-6 h-6" />
        </span>
      </div>

      <div className="flex-1 px-4 flex flex-col gap-4 mt-2">
        <div className="bg-gray-50 rounded-2xl p-4 flex gap-3 items-start">
          <div className="w-10 h-10 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
            <MdLocationOn size={22} className="text-red-500" />
          </div>
          <div className="min-w-0">
            <div className="text-base font-semibold text-gray-800">{place.name}</div>
            <div className="text-sm text-gray-500 mt-1 leading-relaxed">{place.address}</div>
          </div>
        </div>

        <div className="bg-gray-50 rounded-xl px-4 py-3 flex justify-between items-center">
          <span className="text-xs text-gray-500">مختصات</span>
          <span className="text-xs text-gray-700 font-mono" dir="ltr">
            {place.lat.toFixed(5)}, {place.lng.toFixed(5)}
          </span>
        </div>

        <button
          onClick={handleRouteToHere}
          className="flex items-center justify-center gap-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-medium text-sm transition-colors cursor-pointer"
        >
          <MdDirections size={20} />
          مسیریابی به اینجا
        </button>
      </div>
    </div>
  );
};

export default PlaceInfoBox;