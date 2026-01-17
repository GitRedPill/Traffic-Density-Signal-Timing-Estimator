
export interface VehicleCounts {
  car: number;
  bike: number;
  bus: number;
  truck: number;
}

export interface BoundingBox {
  box_2d: [number, number, number, number]; // [ymin, xmin, ymax, xmax]
  label: string;
}

export interface TrafficAnalysis {
  counts: VehicleCounts;
  detections: BoundingBox[];
  density_score: number; // PCU (Passenger Car Units)
}

export enum DensityLevel {
  LOW = 'Low',
  MEDIUM = 'Medium',
  HIGH = 'High'
}

export interface SignalResults {
  pcu: number;
  densityLevel: DensityLevel;
  greenTime: number;
  counts: VehicleCounts;
}
