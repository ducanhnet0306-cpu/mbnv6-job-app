import { ActionType } from './action';

const PREFIX = 'COMMON_';

export const commonAction = {
  RESIZE: ActionType.Success(PREFIX + 'RESIZE'),
  SET_CITIES_CONFIG: ActionType.Success(PREFIX + 'SET_CITIES_CONFIG'),
  SET_LOADING_CITIES_CONFIG: ActionType.Success(
    PREFIX + 'SET_LOADING_CITIES_CONFIG'
  ),
  SET_CATEGORIES_CONFIG: ActionType.Success(PREFIX + 'SET_CATEGORIES_CONFIG'),
  SET_lOADING_CATEGORIES_CONFIG: ActionType.Success(
    PREFIX + 'SET_lOADING_CATEGORIES_CONFIG'
  ),
  SET_JOBS_CONFIG: ActionType.Success(PREFIX + 'SET_JOBS_CONFIG'),
  SET_LOADING_JOBS_CONFIG: ActionType.Success(
    PREFIX + 'SET_LOADING_JOBS_CONFIG'
  ),
  SET_FOOTER: ActionType.Success(PREFIX + 'SET_FOOTER'),
  SET_LOADING_FOOTER: ActionType.Success(PREFIX + 'SET_LOADING_FOOTER'),
  SET_MENU_CONFIG: ActionType.Success(PREFIX + 'SET_MENU_CONFIG'),
  SET_LOADING_MENU_CONFIG: ActionType.Success(
    PREFIX + 'SET_LOADING_MENU_CONFIG'
  )
};
