import { Play, Pause, RotateCcw, MapPin, Clock, Gauge } from 'lucide-react';
import { RoutePoint } from '../types/route';

interface ControlPanelProps {
  isPlaying: boolean;
  currentPosition: [number, number];
  currentSpeed: number;
  elapsedTime: number;
  progress: number;
  onTogglePlayPause: () => void;
  onReset: () => void;
  routeData: RoutePoint[];
  currentIndex: number;
}

const ControlPanel = ({
  isPlaying,
  currentPosition,
  currentSpeed,
  elapsedTime,
  progress,
  onTogglePlayPause,
  onReset,
  routeData,
  currentIndex,
}: ControlPanelProps) => {
  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentTimestamp =
    currentIndex < routeData.length
      ? new Date(routeData[currentIndex].timestamp).toLocaleTimeString()
      : '';

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Vehicle Tracker</h2>
        <div className="flex gap-3">
          <button
            onClick={onTogglePlayPause}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium shadow-md"
          >
            {isPlaying ? (
              <>
                <Pause size={20} />
                Pause
              </>
            ) : (
              <>
                <Play size={20} />
                Play
              </>
            )}
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-6 py-3 bg-gray-600 hover:bg-gray-700 text-white rounded-lg transition-colors font-medium shadow-md"
          >
            <RotateCcw size={20} />
            Reset
          </button>
        </div>
      </div>

      <div className="relative w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-blue-600 transition-all duration-200 rounded-full"
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <div className="flex items-center gap-2 text-blue-700 mb-2">
            <MapPin size={20} />
            <span className="font-semibold">Current Position</span>
          </div>
          <div className="text-sm text-gray-700 font-mono">
            <div>Lat: {currentPosition[0].toFixed(6)}</div>
            <div>Lng: {currentPosition[1].toFixed(6)}</div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
          <div className="flex items-center gap-2 text-green-700 mb-2">
            <Gauge size={20} />
            <span className="font-semibold">Speed</span>
          </div>
          <div className="text-2xl font-bold text-gray-800">
            {currentSpeed.toFixed(1)} <span className="text-sm font-normal">km/h</span>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
          <div className="flex items-center gap-2 text-purple-700 mb-2">
            <Clock size={20} />
            <span className="font-semibold">Elapsed Time</span>
          </div>
          <div className="text-2xl font-bold text-gray-800">
            {formatTime(elapsedTime)}
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
          <div className="flex items-center gap-2 text-orange-700 mb-2">
            <Clock size={20} />
            <span className="font-semibold">Timestamp</span>
          </div>
          <div className="text-lg font-semibold text-gray-800">
            {currentTimestamp}
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
        <div className="text-sm text-gray-600">
          <div className="flex justify-between mb-2">
            <span className="font-semibold">Progress:</span>
            <span>{Math.min(progress, 100).toFixed(1)}%</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold">Waypoint:</span>
            <span>
              {currentIndex + 1} / {routeData.length}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ControlPanel;
