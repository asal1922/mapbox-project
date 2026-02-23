'use client';

//next//
import Image from 'next/image';

//react-lib//
import { MdClose, MdMyLocation, MdLocationOn } from 'react-icons/md';

//common//
import IconShape from '../common/icon';

//store//
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  setSelectedMode,
  setShowSuggestions,
  setActiveInput,
  setOriginSet,
} from '@/store/slices/uiSlice';
import { addMarker, removeMarker } from '@/store/slices/markersSlice';

//react//
import { useState, useCallback, useEffect } from 'react';

//components//
import { mapInputUpdateEvent } from '../map/MapComponent';
import { GeocodingFeature } from '../../../lib/mapbox';
import { useGeocodingSearch } from '../../../hook/useGeocoding';
import { InputProps } from './types/routing.type';


function useDebounceCallback(delay = 350) {
  return useCallback(
    (() => {
      let timer: ReturnType<typeof setTimeout>;
      return (fn: () => void) => {
        clearTimeout(timer);
        timer = setTimeout(fn, delay);
      };
    })(),
    []
  );
}

const InputsBox = ({ register, watch, setValue, removeByType, onUseCurrentLocation }: InputProps) => {
  const dispatch = useAppDispatch();
  const { markers } = useAppSelector((state) => state.markers);
  const { originSet } = useAppSelector((state) => state.ui);

  const origin = watch('origin');
  const destination = watch('destination');

  const [originQuery, setOriginQuery] = useState('');
  const [destinationQuery, setDestinationQuery] = useState('');
  const [focusedInput, setFocusedInput] = useState<'origin' | 'destination' | null>(null);
  const [destinationLocked, setDestinationLocked] = useState(false);

  const debounce = useDebounceCallback(350);

  useEffect(() => {
    if (!mapInputUpdateEvent) return;

    const handler = (e: Event) => {
      const { type, name } = (e as CustomEvent).detail;
      if (type === 'origin') {
        setValue('origin', name);
        dispatch(setOriginSet(true));
      } else if (type === 'destination') {
        setValue('destination', name);
      }
    };

    mapInputUpdateEvent.addEventListener('update-input', handler);
    return () => mapInputUpdateEvent?.removeEventListener('update-input', handler);
  }, [setValue, dispatch]);

  useEffect(() => {
    setDestinationLocked(!originSet && !origin);
  }, [originSet, origin]);

  const { data: originSuggestions = [], isFetching: originFetching } = useGeocodingSearch(
    originQuery,
    { proximity: [51.389, 35.6892], enabled: focusedInput === 'origin' && originQuery.length >= 2 }
  );

  const { data: destinationSuggestions = [], isFetching: destinationFetching } = useGeocodingSearch(
    destinationQuery,
    {
      proximity: [51.389, 35.6892],
      enabled: focusedInput === 'destination' && destinationQuery.length >= 2,
    }
  );

  const handleOriginFocus = () => {
    dispatch(setSelectedMode('origin'));
    dispatch(setActiveInput('origin'));
    setFocusedInput('origin');
  };

  const handleDestinationFocus = () => {
    if (destinationLocked) {
      return;
    }
    dispatch(setSelectedMode('destination'));
    dispatch(setActiveInput('destination'));
    setFocusedInput('destination');
  };

  const handleOriginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.length > 0) {
      dispatch(setShowSuggestions(true));
      dispatch(setSelectedMode(null));
      debounce(() => setOriginQuery(val));
    } else {
      dispatch(setShowSuggestions(false));
      setOriginQuery('');
    }
  };

  const handleDestinationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (destinationLocked) return;
    const val = e.target.value;
    if (val.length > 0) {
      dispatch(setShowSuggestions(true));
      dispatch(setSelectedMode(null));
      debounce(() => setDestinationQuery(val));
    } else {
      dispatch(setShowSuggestions(false));
      setDestinationQuery('');
    }
  };

  const handleClearOrigin = () => {
    setValue('origin', '');
    setOriginQuery('');
    removeByType('origin');
    dispatch(setOriginSet(false));
  };

  const handleClearDestination = () => {
    setValue('destination', '');
    setDestinationQuery('');
    removeByType('destination');
  };

  const handleSuggestionSelect = (feature: GeocodingFeature, type: 'origin' | 'destination') => {
    const [lng, lat] = feature.center;
    const existing = markers.find((m) => m.type === type);
    if (existing) dispatch(removeMarker(existing.id));

    dispatch(addMarker({ id: `${type}-${Date.now()}`, lat, lng, type }));
    setValue(type, feature.text);

    if (type === 'origin') {
      setOriginQuery('');
      dispatch(setOriginSet(true));
    } else {
      setDestinationQuery('');
    }

    setFocusedInput(null);
    dispatch(setShowSuggestions(false));
    dispatch(setSelectedMode(null));
  };

  const handleSwap = () => {
    const originVal = watch('origin');
    const destinationVal = watch('destination');
    setValue('origin', destinationVal);
    setValue('destination', originVal);

    const originMarker = markers.find((m) => m.type === 'origin');
    const destMarker = markers.find((m) => m.type === 'destination');

    if (originMarker) dispatch(removeMarker(originMarker.id));
    if (destMarker) dispatch(removeMarker(destMarker.id));

    if (originMarker) {
      dispatch(addMarker({ ...originMarker, id: `dest-${Date.now()}`, type: 'destination' }));
    }
    if (destMarker) {
      dispatch(addMarker({ ...destMarker, id: `origin-${Date.now()}`, type: 'origin' }));
    }
  };

  const activeSuggestions =
    focusedInput === 'origin' ? originSuggestions : destinationSuggestions;
  const isFetching = focusedInput === 'origin' ? originFetching : destinationFetching;
  const activeQuery = focusedInput === 'origin' ? originQuery : destinationQuery;

  return (
    <div className="flex flex-col gap-1">
      <div className="w-[94%] bg-white border rounded-lg shadow mx-2 px-4 py-2 relative">
        <div className="absolute right-6 top-8 bottom-8 border-l-2 border-dashed border-gray-300 my-1" />
        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 z-10" onClick={handleSwap}>
          <IconShape name="switch" className="w-4 h-4 text-gray-600 cursor-pointer" />
        </div>

        <div className="flex items-center gap-3 pb-3 relative">
          <div className="relative w-4 h-4 shrink-0">
            <Image src="/origin.png" alt="origin" fill className="object-contain" draggable={false} />
          </div>
          <input
            {...register('origin')}
            placeholder="ابتدا مبدا را انتخاب کنید"
            className="flex-1 text-sm text-gray-800 py-1 placeholder:text-gray-400 outline-none bg-transparent"
            onFocus={handleOriginFocus}
            onChange={handleOriginChange}
          />
          {!origin && (
            <MdMyLocation
              size={18}
              className="cursor-pointer text-blue-400 shrink-0"
              onClick={() => onUseCurrentLocation('origin')}
            />
          )}
          {origin && (
            <MdClose size={18} className="cursor-pointer text-gray-400" onClick={handleClearOrigin} />
          )}
        </div>

        <div className="mx-4 w-10/12 h-px bg-gray-200" />
        <div className={`flex items-center gap-3 pt-3 relative ${destinationLocked ? 'opacity-40' : ''}`}>
          <div className="relative w-4 h-4 shrink-0">
            <Image
              src="/destination.png"
              alt="destination"
              fill
              className="object-contain"
              draggable={false}
            />
          </div>
          <input
            {...register('destination')}
            placeholder={destinationLocked ? 'ابتدا مبدا را انتخاب کنید' : 'مقصد را انتخاب کنید'}
            className="flex-1 text-sm text-gray-800 py-1 placeholder:text-gray-400 outline-none bg-transparent"
            onFocus={handleDestinationFocus}
            onChange={handleDestinationChange}
            readOnly={destinationLocked}
          />
          {!destination && !destinationLocked && (
            <MdMyLocation
              size={18}
              className="cursor-pointer text-blue-400 shrink-0"
              onClick={() => onUseCurrentLocation('destination')}
            />
          )}
          {destination && (
            <span onClick={handleClearDestination}>
              <IconShape name="close" className="cursor-pointer w-4 h-4" />
            </span>
          )}
        </div>
      </div>

      {destinationLocked && focusedInput === null && (
        <div className="mx-3 text-xs text-amber-600 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2">
          ابتدا مبدا را مشخص کنید، سپس مقصد را انتخاب نمایید
        </div>
      )}

      {focusedInput && activeQuery.length >= 2 && (
        <div className="w-[94%] mx-2 bg-white border rounded-xl shadow-lg max-h-52 overflow-y-auto z-50">
          {isFetching && (
            <div className="flex justify-center py-4">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {!isFetching && activeSuggestions.length === 0 && (
            <div className="text-center text-gray-400 text-xs py-4">نتیجه‌ای یافت نشد</div>
          )}
          {activeSuggestions.map((feature: any) => (
            <div
              key={feature.id}
              onMouseDown={(e) => {
                e.preventDefault();
                handleSuggestionSelect(feature, focusedInput!);
              }}
              className="flex gap-2 items-start px-3 py-2 hover:bg-gray-50 cursor-pointer transition-colors border-b last:border-none"
            >
              <MdLocationOn className="text-blue-400 mt-0.5 flex-shrink-0" size={16} />
              <div className="min-w-0">
                <div className="text-sm font-medium text-gray-800 truncate">{feature.text}</div>
                <div className="text-xs text-gray-400 truncate">{feature.place_name}</div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default InputsBox;