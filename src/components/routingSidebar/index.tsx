'use client';

//react-useForm//
import { useForm } from 'react-hook-form';

//components//
import InputsBox from './InputsBox';
import SavedLocations from './SavedLocations';
import TimeToggle from './TimeToggle';
import TransportTabs from './TransportTabs';

//store//
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { addMarker, removeMarker } from '@/store/slices/markersSlice';

//react//
import { useEffect } from 'react';

//next//
import { useSearchParams } from 'next/navigation';

//common//
import IconShape from '../common/icon';

//lib//
import { formatDistance, formatDuration, reverseGeocode } from '../../../lib/mapbox';

//hook//
import { useDirections } from '../../../hook/useDirections';
import { FormValues, Props } from './types/routing.type';



const RouterBox = ({ onBack, onClose }: Props) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const { markers } = useAppSelector((state) => state.markers);
  const { transport, selectedRouteIndex } = useAppSelector((state) => state.ui);

  const { register, watch, setValue } = useForm<FormValues>();

  useEffect(() => {
    const destName = searchParams.get('destName');
    if (destName) {
      setValue('destination', decodeURIComponent(destName));
    }
  }, []);

  const removeByType = (type: 'origin' | 'destination') => {
    const marker = markers.find((m) => m.type === type);
    if (marker) dispatch(removeMarker(marker.id));
  };

  const handleUseCurrentLocation = async (type: 'origin' | 'destination') => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { longitude: lng, latitude: lat } = pos.coords;
      const existing = markers.find((m) => m.type === type);
      if (existing) dispatch(removeMarker(existing.id));
      dispatch(addMarker({ id: `${type}-geo-${Date.now()}`, lat, lng, type }));
      try {
        const feature = await reverseGeocode(lng, lat);
        setValue(type, feature?.text ?? 'موقعیت فعلی');
      } catch {
        setValue(type, 'موقعیت فعلی');
      }
    });
  };

  const originMarker = markers.find((m) => m.type === 'origin');
  const destinationMarker = markers.find((m) => m.type === 'destination');

  const originCoords: [number, number] | null = originMarker
    ? [originMarker.lng, originMarker.lat]
    : null;
  const destinationCoords: [number, number] | null = destinationMarker
    ? [destinationMarker.lng, destinationMarker.lat]
    : null;

  const { data: routes = [], isFetching: routeLoading } = useDirections(
    originCoords,
    destinationCoords,
    { transport }
  );

  const activeRoute = routes[selectedRouteIndex] ?? routes[0];

  return (
    <div className="w-full max-w-md bg-white h-screen rounded-2xl shadow-xl py-4 flex flex-col gap-4">
      <div className="flex justify-between items-center px-6">
        <span className="font-bold text-lg text-gray-800">مسیریابی</span>
        <span onClick={onClose} className="cursor-pointer">
          <IconShape name="close" className="w-6 h-6" />
        </span>
      </div>
      <TransportTabs />

      <InputsBox
        register={register}
        watch={watch}
        setValue={setValue}
        removeByType={removeByType}
        onUseCurrentLocation={handleUseCurrentLocation}
      />
      {routeLoading && (
        <div className="flex justify-center py-2">
          <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
        </div>
      )}

      {!routeLoading && activeRoute && (
        <div className="mx-4 bg-blue-50 border border-blue-100 rounded-2xl px-4 py-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-lg font-bold text-gray-800">
                {formatDuration(activeRoute.duration)}
              </div>
              <div className="text-sm text-gray-500">
                {formatDistance(activeRoute.distance)}
              </div>
            </div>
            {routes.length > 1 && (
              <div className="text-xs text-blue-600 bg-blue-100 px-2 py-1 rounded-lg">
                {routes.length} مسیر پیشنهادی
              </div>
            )}
          </div>
        </div>
      )}
      <SavedLocations />
      <TimeToggle />
    </div>
  );
};

export default RouterBox;