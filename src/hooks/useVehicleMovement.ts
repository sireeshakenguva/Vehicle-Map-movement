import { useState, useEffect, useCallback, useRef } from 'react';
import { RoutePoint } from '../types/route';
import { interpolatePosition, calculateSpeed } from '../utils/mapHelpers';

interface UseVehicleMovementProps {
  routeData: RoutePoint[];
  updateInterval?: number;
}

export const useVehicleMovement = ({
  routeData,
  updateInterval = 100,
}: UseVehicleMovementProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [interpolationProgress, setInterpolationProgress] = useState(0);
  const [visitedPoints, setVisitedPoints] = useState<[number, number][]>([]);
  const [elapsedTime, setElapsedTime] = useState(0);
  const animationFrameRef = useRef<number>();
  const lastUpdateTimeRef = useRef<number>(Date.now());

  const currentPosition: [number, number] =
    routeData.length > 0 && currentIndex < routeData.length
      ? interpolationProgress < 1 && currentIndex < routeData.length - 1
        ? interpolatePosition(
            [routeData[currentIndex].latitude, routeData[currentIndex].longitude],
            [
              routeData[currentIndex + 1].latitude,
              routeData[currentIndex + 1].longitude,
            ],
            interpolationProgress
          )
        : [routeData[currentIndex].latitude, routeData[currentIndex].longitude]
      : [0, 0];

  const currentSpeed =
    currentIndex < routeData.length - 1
      ? calculateSpeed(routeData[currentIndex], routeData[currentIndex + 1])
      : 0;

  const animate = useCallback(() => {
    if (!isPlaying || currentIndex >= routeData.length - 1) {
      return;
    }

    const now = Date.now();
    const deltaTime = now - lastUpdateTimeRef.current;
    lastUpdateTimeRef.current = now;

    setElapsedTime((prev) => prev + deltaTime / 1000);

    setInterpolationProgress((prev) => {
      const newProgress = prev + 0.02;

      if (newProgress >= 1) {
        setCurrentIndex((prevIndex) => {
          const nextIndex = prevIndex + 1;
          if (nextIndex < routeData.length) {
            setVisitedPoints((points) => [
              ...points,
              [routeData[nextIndex].latitude, routeData[nextIndex].longitude],
            ]);
          }
          return nextIndex;
        });
        return 0;
      }

      return newProgress;
    });

    animationFrameRef.current = requestAnimationFrame(animate);
  }, [isPlaying, currentIndex, routeData]);

  useEffect(() => {
    if (isPlaying) {
      lastUpdateTimeRef.current = Date.now();
      animationFrameRef.current = requestAnimationFrame(animate);
    }

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isPlaying, animate]);

  useEffect(() => {
    if (routeData.length > 0) {
      setVisitedPoints([[routeData[0].latitude, routeData[0].longitude]]);
    }
  }, [routeData]);

  const togglePlayPause = () => {
    if (currentIndex >= routeData.length - 1 && !isPlaying) {
      setCurrentIndex(0);
      setInterpolationProgress(0);
      setElapsedTime(0);
      setVisitedPoints([[routeData[0].latitude, routeData[0].longitude]]);
    }
    setIsPlaying(!isPlaying);
  };

  const reset = () => {
    setIsPlaying(false);
    setCurrentIndex(0);
    setInterpolationProgress(0);
    setElapsedTime(0);
    if (routeData.length > 0) {
      setVisitedPoints([[routeData[0].latitude, routeData[0].longitude]]);
    }
  };

  return {
    currentPosition,
    currentIndex,
    isPlaying,
    togglePlayPause,
    reset,
    visitedPoints,
    currentSpeed,
    elapsedTime,
    progress: ((currentIndex + interpolationProgress) / routeData.length) * 100,
  };
};
