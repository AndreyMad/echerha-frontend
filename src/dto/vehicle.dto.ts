import { BaseDto } from "@dto";

export enum VehicleStatus {
  WAITING = 'waiting',
  ENTRANCE = 'entrance',
  CONTROL = 'control',
  CANCELED = 'canceled',
  FINISHED = 'finished',
}

export interface VehicleDto extends BaseDto {
  plateNumber?: string;
  positionNumber?: string;
  semiTrailerNumber?: string;
  timeOnInspection?: string;
  eCherhaId?: string;
  confirmedAt?: Date | string;
  estimatedTime?: Date | string;
  canceledAt?: Date | string;
  status?: VehicleStatus;
}


