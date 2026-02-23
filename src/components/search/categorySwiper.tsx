'use client';
import 'swiper/css';
import 'swiper/css/free-mode';
import type { Swiper as SwiperType } from 'swiper';
import { Swiper, SwiperSlide } from "swiper/react";
import { useRef, useState } from "react";
import { FreeMode, Navigation } from "swiper/modules";
import IconShape from '../common/icon';
import type { IconNameType } from '../../types/icons';
import { data } from './string';

export const CategorySwiper = ({
    categories = data.CATEGORIES,
    onCategoryClick
}: {
    categories?: Array<{ name: string; icon: string }>;
    onCategoryClick?: (category: string) => void;
}) => {
    const swiperRef = useRef<SwiperType>(null);
    const [isBeginning, setIsBeginning] = useState(true);
    const [isEnd, setIsEnd] = useState(false);

    const handleSlideChange = (swiper: any) => {
        setIsBeginning(swiper.isBeginning);
        setIsEnd(swiper.isEnd);
    };

    const handleNext = () => {
        swiperRef.current?.slideNext();
    };

    const handlePrev = () => {
        swiperRef.current?.slidePrev();
    };

    return (
        <div className="px-4 mt-2 relative">
            <Swiper
                modules={[FreeMode, Navigation]}
                spaceBetween={8}
                slidesPerView="auto"
                watchSlidesProgress
                freeMode
                dir="rtl"
                onSwiper={(swiper) => {
                    swiperRef.current = swiper;
                }}
                onSlideChange={handleSlideChange}
                onReachBeginning={() => setIsBeginning(true)}
                onReachEnd={() => setIsEnd(true)}
                onFromEdge={() => {
                    setIsBeginning(false);
                    setIsEnd(false);
                }}
            >
                {categories.map((category, index) => (
                    <SwiperSlide key={index} className="w-auto!">
                        <button
                            className="bg-gray-100 text-black text-sm font-normal px-3 py-0.5 pb-1.5 rounded-full border border-gray-200 flex items-center gap-2"
                            onClick={() => onCategoryClick?.(category.name)}
                        >
                            <IconShape name={category.icon as IconNameType} className="w-4 h-4 text-gray-600" />
                            <span className="text-sm font-normal text-gray-800">{category.name}</span>
                        </button>
                    </SwiperSlide>
                ))}
            </Swiper>

            {!isEnd && (
                <div
                    className="absolute top-1/2 transform -translate-y-1/2  w-8 h-8 flex items-center justify-center shadow-md cursor-pointer z-10  transition-colors "
                    style={{
                        left: 0,
                        right: 'unset',
                    }}
                    onClick={handleNext}
                >
                    <IconShape name="chevron" className="w-4 h-4 rotate-180" />
                </div>
            )}

            {!isBeginning && (
                <div
                    className="absolute top-1/2 right-0 transform -translate-y-1/2   w-8 h-8 flex items-center justify-center shadow-md cursor-pointer z-10 transition-colors"
                    onClick={handlePrev}
                >
                    <IconShape name="chevron" className="w-4 h-4" />
                </div>
            )}
        </div>
    );
};