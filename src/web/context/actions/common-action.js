import { ActionType } from './action';

const PREFIX = 'COMMON_';

export const commonAction = {
  RESIZE: ActionType.Success(PREFIX + 'RESIZE'),
  SET_CITIES_CONFIG: ActionType.Success(PREFIX + 'SET_CITIES_CONFIG'),
  SET_CATEGORIES_CONFIG: ActionType.Success(PREFIX + 'SET_CATEGORIES_CONFIG'),
  SET_JOBS_CONFIG: ActionType.Success(PREFIX + 'SET_JOBS_CONFIG')
};
