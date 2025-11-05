'use client'

import { useEffect } from 'react';

// Hook for native mobile features
export function useNativeFeatures() {
  
  // Haptic feedback function
  const hapticFeedback = (intensity: 'light' | 'medium' | 'heavy' = 'light') => {
    if (typeof window !== 'undefined' && 'navigator' in window) {
      // For iOS devices
      if ('vibrate' in navigator) {
        const vibrationPattern = {
          light: [10],
          medium: [20],
          heavy: [30]
        };
        navigator.vibrate(vibrationPattern[intensity]);
      }
      
      // For modern browsers with Haptic API
      if ('haptic' in navigator) {
        // @ts-ignore - Haptic API is experimental
        navigator.haptic?.impact?.(intensity);
      }
    }
  };

  // Prevent default mobile behaviors
  useEffect(() => {
    // Prevent zoom on double tap
    let lastTouchEnd = 0;
    const preventZoom = (e: TouchEvent) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 300) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    };

    // Prevent context menu on long press
    const preventContextMenu = (e: Event) => {
      e.preventDefault();
    };

    // Add event listeners
    document.addEventListener('touchend', preventZoom, { passive: false });
    document.addEventListener('contextmenu', preventContextMenu);

    // Cleanup
    return () => {
      document.removeEventListener('touchend', preventZoom);
      document.removeEventListener('contextmenu', preventContextMenu);
    };
  }, []);

  return {
    hapticFeedback
  };
}

// Native touch gesture handler
export function useTouchGestures(onSwipeUp?: () => void, onSwipeDown?: () => void) {
  useEffect(() => {
    let startY = 0;
    let startX = 0;

    const handleTouchStart = (e: TouchEvent) => {
      startY = e.touches[0].clientY;
      startX = e.touches[0].clientX;
    };

    const handleTouchEnd = (e: TouchEvent) => {
      const endY = e.changedTouches[0].clientY;
      const endX = e.changedTouches[0].clientX;
      const deltaY = endY - startY;
      const deltaX = endX - startX;

      // Detect vertical swipes (ignore if horizontal swipe is dominant)
      if (Math.abs(deltaY) > Math.abs(deltaX) && Math.abs(deltaY) > 50) {
        if (deltaY < -50 && onSwipeUp) {
          onSwipeUp();
        } else if (deltaY > 50 && onSwipeDown) {
          onSwipeDown();
        }
      }
    };

    document.addEventListener('touchstart', handleTouchStart, { passive: true });
    document.addEventListener('touchend', handleTouchEnd, { passive: true });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [onSwipeUp, onSwipeDown]);
}