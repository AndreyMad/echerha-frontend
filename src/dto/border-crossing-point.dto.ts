import { BaseDto } from "@dto";

export interface BorderCrossingPointDto extends BaseDto {
  country?: string;
  eCherhaId?: string;
  name?: string;
  activeQueuesCount?: number;
  waitTime?: number;
  isActive?: boolean;
}

