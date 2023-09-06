import { ActionType } from './action';

const PREFIX = 'COMMON_';

export const commonAction = {
  RESIZE: ActionType.Success(PREFIX + 'RESIZE'),
  JOB_CONFIG: ActionType.Success(PREFIX + 'JOB_CONFIG'),
  CITIES_CONFIG: ActionType.Success(PREFIX + 'CITIES_CONFIG')
};
