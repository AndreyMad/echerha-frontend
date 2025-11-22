import { BaseDto } from "@dto";
import { USER_ROLE } from "@types";

export interface UserDto extends BaseDto {
  fullName?: string;
  email?: string;
  roles?: USER_ROLE[];
}
