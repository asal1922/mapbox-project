'use client';

//store//
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setUserLocation, setFlyToLocation } from '@/store/slices/uiSlice';
import { addMarker } from '@/store/slices/markersSlice';

//components//
import { mapInputUpdateEvent } from './MapComponent';

//common//
import IconShape from '../common/icon';

const MapControls = () => {
    const dispatch = useAppDispatch();
    const { mouseCoordinates } = useAppSelector((state) => state.ui);

    const handleZoomIn = () => {
        mapInputUpdateEvent?.dispatchEvent(
            new CustomEvent('map-action', { detail: { action: 'zoomIn' } })
        );
    };

    const handleZoomOut = () => {
        mapInputUpdateEvent?.dispatchEvent(
            new CustomEvent('map-action', { detail: { action: 'zoomOut' } })
        );
    };

    const handleGoToUserLocation = () => {
        if (!navigator.geolocation) return;
        navigator.geolocation.getCurrentPosition((pos) => {
            const { longitude: lng, latitude: lat } = pos.coords;
            dispatch(setUserLocation({ lng, lat }));
            dispatch(setFlyToLocation({ lng, lat, zoom: 15 }));
            dispatch(
                addMarker({
                    id: 'user-location',
                    lat,
                    lng,
                    type: 'userLocation',
                })
            );
        });
    };

    return (
        <>
            <div className="absolute left-4 top-1/2 -translate-y-1/2 flex flex-col gap-2 z-40">
                <button
                    onClick={handleZoomIn}
                    className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all border border-gray-200"
                    title="زوم بیشتر"
                >
                    <IconShape name="plus" className="w-5 h-5 text-gray-800" />
                </button>

                <button
                    onClick={handleZoomOut}
                    className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center hover:bg-gray-50 active:scale-95 transition-all border border-gray-200"
                    title="زوم کمتر"
                >
                    <IconShape name="minus" className="w-5 h-5 text-gray-800" />
                </button>

                <div className="w-10 h-px bg-gray-200" />

                <button
                    onClick={handleGoToUserLocation}
                    className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center hover:bg-blue-50 active:scale-95 transition-all border border-gray-200"
                    title="موقعیت من"
                >
                    <IconShape name="locationControler" className="w-14 h-14" />
                </button>
            </div>

            {mouseCoordinates && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm border border-gray-200 rounded-xl px-4 py-2 shadow-lg z-40 pointer-events-none">
                    <span className="text-xs font-mono text-gray-600" dir="ltr">
                        {mouseCoordinates.lat.toFixed(5)}, {mouseCoordinates.lng.toFixed(5)}
                    </span>
                </div>
            )}
        </>
    );
};

export default MapControls;