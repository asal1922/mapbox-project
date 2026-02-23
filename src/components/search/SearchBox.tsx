'use client';

//react//
import { useState, useCallback } from 'react';

//next//
import { useRouter, usePathname } from 'next/navigation';

//store//
import { useAppDispatch } from '@/store/hooks';
import { addMarker, removeMarker } from '@/store/slices/markersSlice';
import { setSelectedMode } from '@/store/slices/uiSlice';

//react-lib//
import { MdLocationOn, MdClose, MdHistory } from 'react-icons/md';

//common//
import IconShape from '../common/icon';

//lib//
import { GeocodingFeature } from '../../../lib/mapbox';

//hook//
import { useGeocodingSearch } from '../../../hook/useGeocoding';

//CategorySwiper//
import { CategorySwiper } from './categorySwiper';

//string//
import { data, SAVED_LOCATIONS } from './string';
import { Props } from './search.types';




const SearchBox = ({ onBack, onClose }: Props) => {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const pathname = usePathname();

  const [inputValue, setInputValue] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  const debounceRef = useCallback(
    (() => {
      let timer: ReturnType<typeof setTimeout>;
      return (val: string) => {
        clearTimeout(timer);
        timer = setTimeout(() => setDebouncedQuery(val), 350);
      };
    })(),
    []
  );

  const { data: suggestions = [], isFetching } = useGeocodingSearch(debouncedQuery, {
    proximity: [51.389, 35.6892],
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setInputValue(val);
    debounceRef(val);
  };

  const handleSuggestionClick = (feature: GeocodingFeature) => {
    const [lng, lat] = feature.center;
    const newId = `search-${Date.now()}`;

    dispatch(removeMarker('search-prev'));
    dispatch(addMarker({ id: newId, lat, lng, type: 'search' }));
    dispatch(setSelectedMode(null));

    setInputValue(feature.place_name);
    setDebouncedQuery('');

    const placeId = encodeURIComponent(feature.id);
    router.push(
      `${pathname}?search&place=${placeId}&lng=${lng}&lat=${lat}&name=${encodeURIComponent(feature.text)}&address=${encodeURIComponent(feature.place_name)}`
    );
  };

  const handleClearInput = () => {
    setInputValue('');
    setDebouncedQuery('');
    router.push(`${pathname}?search`);
  };

  const showDefaultContent = debouncedQuery.length < 2;

  return (
    <div className="flex flex-col h-full" dir="rtl">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3">
        <span onClick={onBack} className="cursor-pointer shrink-0">
          <IconShape name="arrow" className="w-6 h-6" />
        </span>

        <div className="flex-1 flex items-center bg-gray-100 rounded-2xl px-3 py-2.5 gap-2">
          <IconShape name="search" className="w-5 h-5 text-gray-400 shrink-0" />
          <input
            autoFocus
            value={inputValue}
            onChange={handleInputChange}
            placeholder="جستجو در نشان"
            className="flex-1 bg-transparent text-sm outline-none text-gray-800 placeholder:text-gray-400"
            dir="rtl"
          />
          {inputValue && (
            <MdClose
              size={18}
              className="cursor-pointer text-gray-400 shrink-0"
              onClick={handleClearInput}
            />
          )}
        </div>

        <span onClick={onClose} className="cursor-pointer shrink-0">
          <IconShape name="close" className="w-6 h-6" />
        </span>
      </div>

      <div className="flex-1 overflow-y-auto">
        {showDefaultContent && (
          <>
            <div className="pb-3">
              <CategorySwiper categories={data.CATEGORIES} />
            </div>

            <div className="h-px bg-gray-100" />

            <div className="flex">
              {SAVED_LOCATIONS.map((loc, i) => (
                <div
                  key={loc.name}
                  className="flex-1 flex flex-col items-center py-4 cursor-pointer hover:bg-gray-50 transition-colors relative"
                >
                  {i > 0 && (
                    <div className="absolute right-0 top-4 bottom-4 w-px bg-gray-200" />
                  )}
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center mb-1.5"
                    style={{ backgroundColor: loc.color + '22' }}
                  >
                    <IconShape name={loc.icon as any} className="w-5 h-5" />
                  </div>
                  <span className="text-xs text-gray-700 font-medium">{loc.name}</span>
                </div>
              ))}
            </div>

            <div className="h-2 bg-gray-100" />
            <div className="px-4 py-1">
           {/*    <div className="flex items-center justify-between py-3 cursor-pointer hover:bg-gray-50 rounded-xl px-2 -mx-2 transition-colors group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center shrink-0">
                    <MdHistory size={18} className="text-gray-400" />
                  </div>
                  <span className="text-sm text-gray-800">راموز</span>
                </div>
                <button className="p-1 text-gray-400 hover:text-gray-600">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                    <circle cx="12" cy="12" r="1" />
                    <circle cx="19" cy="12" r="1" />
                    <circle cx="5" cy="12" r="1" />
                  </svg>
                </button>
              </div> */}
            </div>
          </>
        )}

        {!showDefaultContent && (
          <div className="px-2">
            {isFetching && (
              <div className="flex justify-center py-6">
                <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              </div>
            )}
            {!isFetching && suggestions.length === 0 && (
              <div className="text-center text-gray-400 text-sm py-8">نتیجه‌ای یافت نشد</div>
            )}
            {suggestions.map((feature) => (
              <div
                key={feature.id}
                onClick={() => handleSuggestionClick(feature)}
                className="flex gap-3 items-start px-3 py-3 rounded-xl hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <MdLocationOn className="text-blue-500 mt-0.5 shrink-0" size={20} />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-gray-800 truncate">{feature.text}</div>
                  <div className="text-xs text-gray-500 truncate mt-0.5">{feature.place_name}</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default SearchBox;