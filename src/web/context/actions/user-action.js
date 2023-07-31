import { ActionType } from "./action";

const PREFIX = "USER_";

export const userAction = {
  REQUEST: ActionType.Request(PREFIX),
  SUCCESS: ActionType.Success(PREFIX),
  LOGIN: ActionType.Success(PREFIX + "AUTH"),
  LOGOUT: ActionType.Success(PREFIX + "REMOVE_AUTH")
};
