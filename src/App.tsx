import { useState, useEffect } from 'react';
import VehicleMap from './components/VehicleMap';
import ControlPanel from './components/ControlPanel';
import { useVehicleMovement } from './hooks/useVehicleMovement';
import { RoutePoint } from './types/route';

function App() {
  const [routeData, setRouteData] = useState<RoutePoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('/dummy-route.json')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to load route data');
        }
        return response.json();
      })
      .then((data: RoutePoint[]) => {
        setRouteData(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const {
    currentPosition,
    currentIndex,
    isPlaying,
    togglePlayPause,
    reset,
    visitedPoints,
    currentSpeed,
    elapsedTime,
    progress,
  } = useVehicleMovement({ routeData });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600"></div>
          <p className="mt-4 text-gray-600 text-lg">Loading route data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md">
          <h2 className="text-red-800 font-bold text-xl mb-2">Error Loading Route</h2>
          <p className="text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <ControlPanel
          isPlaying={isPlaying}
          currentPosition={currentPosition}
          currentSpeed={currentSpeed}
          elapsedTime={elapsedTime}
          progress={progress}
          onTogglePlayPause={togglePlayPause}
          onReset={reset}
          routeData={routeData}
          currentIndex={currentIndex}
        />

        <div className="bg-white rounded-lg shadow-lg p-4 h-[500px] md:h-[600px] lg:h-[700px]">
          <VehicleMap
            routeData={routeData}
            currentPosition={currentPosition}
            visitedPoints={visitedPoints}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
