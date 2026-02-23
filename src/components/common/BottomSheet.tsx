import React, { useState, useRef, useEffect } from 'react';

type SheetState = 'partial' | 'full';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
  partialContent?: React.ReactNode;
}

const BottomSheet = ({ isOpen, onClose, children, partialContent }: BottomSheetProps) => {
  const [sheetState, setSheetState] = useState<SheetState>('partial');
  const [isAnimating, setIsAnimating] = useState(false);
  const sheetRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const dragRef = useRef(false);
  const startYRef = useRef(0);
  const startStateRef = useRef<SheetState>('partial');

  const getTranslateY = (state: SheetState) => {
    const height = window.innerHeight;
    return state === 'full' ? 0 : height * 0.6;
  };

  const getBackdropOpacity = (state: SheetState) => (state === 'full' ? 0.5 : 0.3);

  const animateToState = (targetState: SheetState) => {
    if (!sheetRef.current || !backdropRef.current || isAnimating) return;
    setIsAnimating(true);

    const targetY = getTranslateY(targetState);
    const targetOpacity = getBackdropOpacity(targetState);

    sheetRef.current.style.transition = 'transform 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    sheetRef.current.style.transform = `translateY(${targetY}px)`;

    backdropRef.current.style.transition = 'opacity 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    backdropRef.current.style.opacity = targetOpacity.toString();

    setTimeout(() => {
      setIsAnimating(false);
      setSheetState(targetState);
    }, 300);
  };

  const handleDragStart = (clientY: number) => {
    if (isAnimating) return;
    dragRef.current = true;
    startYRef.current = clientY;
    startStateRef.current = sheetState;
    if (sheetRef.current) sheetRef.current.style.transition = 'none';
    if (backdropRef.current) backdropRef.current.style.transition = 'none';
  };

  const handleDragMove = (clientY: number) => {
    if (!dragRef.current || isAnimating || !sheetRef.current || !backdropRef.current) return;

    const deltaY = clientY - startYRef.current;
    const startY = getTranslateY(startStateRef.current);
    let newY = startY + deltaY;

    const maxY = getTranslateY('partial');
    const minY = getTranslateY('full');

    newY = Math.max(newY, minY);
    newY = Math.min(newY, maxY + 100);

    sheetRef.current.style.transform = `translateY(${newY}px)`;

    const progress = Math.max(0, Math.min(1, 1 - (newY - minY) / (maxY - minY)));
    const minOpacity = getBackdropOpacity('partial');
    const maxOpacity = getBackdropOpacity('full');
    backdropRef.current.style.opacity = (minOpacity + (maxOpacity - minOpacity) * progress).toString();
  };

  const handleDragEnd = () => {
    if (!dragRef.current) return;
    dragRef.current = false;

    const translateY = parseFloat(sheetRef.current!.style.transform.match(/translateY\(([^)]+)px\)/)![1]);
    const height = window.innerHeight;
    const fullPos = getTranslateY('full');
    const partialPos = getTranslateY('partial');
    const closeThreshold = height * 0.85;

    if (translateY > closeThreshold) {
      onClose();
      return;
    }

    const distToFull = Math.abs(translateY - fullPos);
    const distToPartial = Math.abs(translateY - partialPos);

    animateToState(distToFull < distToPartial ? 'full' : 'partial');
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    if (sheetState === 'full' && contentRef.current?.scrollTop === 0) {
      handleDragStart(e.touches[0].clientY);
    } else if (sheetState === 'partial' && !dragRef.current) {
      handleDragStart(e.touches[0].clientY);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => handleDragMove(e.touches[0].clientY);
  const handleTouchEnd = () => handleDragEnd();

  const handleMouseDown = (e: React.MouseEvent) => {
    if (sheetState === 'full' && contentRef.current?.scrollTop === 0) {
      e.preventDefault();
      handleDragStart(e.clientY);
    } else if (sheetState === 'partial' && !dragRef.current) {
      e.preventDefault();
      handleDragStart(e.clientY);
    }
  };

  const handleMouseMove = (e: MouseEvent) =>
    dragRef.current && (e.preventDefault(), handleDragMove(e.clientY));

  const handleMouseUp = () => dragRef.current && handleDragEnd();
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isAnimating) return;

    if (sheetState === 'partial' && e.deltaY > 0) {
      animateToState('full');
    } else if (sheetState === 'full' && contentRef.current?.scrollTop === 0 && e.deltaY < 0) {
      animateToState('partial');
    }
  };

  const handleReactMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
  if (dragRef.current) {
    e.preventDefault();
    handleDragMove(e.clientY);
  }
};
  useEffect(() => {
    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  useEffect(() => {
    if (isOpen && sheetRef.current && backdropRef.current) {
      setSheetState('partial');
      const height = window.innerHeight;
      sheetRef.current.style.transform = `translateY(${height}px)`;
      sheetRef.current.style.transition = 'none';
      backdropRef.current.style.opacity = '0';
      backdropRef.current.style.transition = 'none';
      setTimeout(() => animateToState('partial'), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = originalOverflow;
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <>
      <div
        ref={backdropRef}
        className="fixed inset-0 z-40 bg-black"
        style={{ opacity: getBackdropOpacity('partial') }}
        onClick={onClose}
      />
      <div
        ref={sheetRef}
        className="fixed bottom-0 left-0 w-full h-screen shadow-2xl rounded-t-3xl z-50 bg-white flex flex-col"
        style={{ transform: `translateY(${getTranslateY('partial')}px)` }}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleReactMouseMove}
      >
        <div
          className="w-12 h-1.5 bg-gray-400 rounded-full self-center mt-4 cursor-pointer"
        />
        <div
          ref={contentRef}
          className="flex-1 overflow-auto"
          onWheel={handleWheel}
        >
          {sheetState === 'partial' && partialContent ? (
            <div className="h-full overflow-hidden">
              {partialContent}
            </div>
          ) : (
            children
          )}
        </div>
      </div>
    </>
  );
};

export default BottomSheet;