import { ActionType } from './action';

const PREFIX = 'COMMON_';

export const chatAction = {
  NOTIFICATION: ActionType.Success(PREFIX + 'NOTIFICATION')
};
