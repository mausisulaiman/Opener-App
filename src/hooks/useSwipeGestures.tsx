import React, { useState, useRef } from 'react';
import { PanInfo, useAnimation, useMotionValue, useTransform } from 'framer-motion';
interface SwipeOptions {
  onSwipeLeft: () => void;
  onSwipeRight: () => void;
  onSwipeUp?: () => void;
}
export function useSwipeGestures({
  onSwipeLeft,
  onSwipeRight,
  onSwipeUp
}: SwipeOptions) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const controls = useAnimation();
  const [direction, setDirection] = useState<'left' | 'right' | 'up' | null>(null);
  // Rotation based on x position
  const rotate = useTransform(x, [-200, 200], [-25, 25]);
  // Opacity indicators
  const likeOpacity = useTransform(x, [50, 150], [0, 1]);
  const nopeOpacity = useTransform(x, [-50, -150], [0, 1]);
  const superLikeOpacity = useTransform(y, [-50, -150], [0, 1]);
  const handleDragEnd = async (event: any, info: PanInfo) => {
    const offset = info.offset;
    const velocity = info.velocity;
    // Swipe Right (Like)
    if (offset.x > 100 || velocity.x > 500) {
      setDirection('right');
      await controls.start({
        x: 500,
        opacity: 0,
        transition: {
          duration: 0.2
        }
      });
      onSwipeRight();
    }
    // Swipe Left (Pass)
    else if (offset.x < -100 || velocity.x < -500) {
      setDirection('left');
      await controls.start({
        x: -500,
        opacity: 0,
        transition: {
          duration: 0.2
        }
      });
      onSwipeLeft();
    }
    // Swipe Up (Super Like / Apply)
    else if (onSwipeUp && (offset.y < -100 || velocity.y < -500)) {
      setDirection('up');
      await controls.start({
        y: -500,
        opacity: 0,
        transition: {
          duration: 0.2
        }
      });
      onSwipeUp();
    }
    // Reset
    else {
      controls.start({
        x: 0,
        y: 0,
        transition: {
          type: 'spring',
          stiffness: 300,
          damping: 20
        }
      });
      setDirection(null);
    }
  };
  const resetPosition = () => {
    x.set(0);
    y.set(0);
    setDirection(null);
    controls.set({
      x: 0,
      y: 0,
      opacity: 1
    });
  };
  return {
    x,
    y,
    rotate,
    controls,
    handleDragEnd,
    likeOpacity,
    nopeOpacity,
    superLikeOpacity,
    direction,
    resetPosition
  };
}