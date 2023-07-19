import { ActionType } from './action';

const PREFIX = "USER";

export const userAction = {
  REQUEST: ActionType.Request(PREFIX),
  SUCCESS: ActionType.Success(PREFIX),
};
