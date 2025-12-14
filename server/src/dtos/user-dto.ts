import { UserPayloadDtoType } from "../types/user-payloaddto-type";

export class UserDto {
  email: string;
  id: string;
  isActivated: boolean;

  constructor(user: UserPayloadDtoType) {
    this.email = user.email;
    this.id = user.id;
    this.isActivated = user.isActivated;
  }
}
