export interface RoutePoint {
  latitude: number;
  longitude: number;
  timestamp: string;
}

export interface VehicleState {
  currentIndex: number;
  position: [number, number];
  isPlaying: boolean;
  speed: number;
  elapsedTime: number;
}
