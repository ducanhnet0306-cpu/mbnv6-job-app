import { ActionType } from "./action";

const PREFIX = "COMMON_";

export const commonAction = {
  LAYOUT_MODE: ActionType.Success(PREFIX + "LAYOUT_MODE"),
  RESIZE: ActionType.Success(PREFIX + "RESIZE")
};
