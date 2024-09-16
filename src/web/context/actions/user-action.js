import { ActionType } from './action';

const PREFIX = 'USER_';

export const userAction = {
  REQUEST: ActionType.Request(PREFIX),
  SUCCESS: ActionType.Success(PREFIX),
  LOGIN: ActionType.Success(PREFIX + 'AUTH'),
  LOGOUT: ActionType.Success(PREFIX + 'REMOVE_AUTH'),
  ADD_FAVORITE_CLASSIFIEDS: ActionType.Success(
    PREFIX + 'ADD_FAVORITE_CLASSIFIEDS'
  ),
  ADD_FAVORITE_CLASSIFIED: ActionType.Success(
    PREFIX + 'ADD_FAVORITE_CLASSIFIED'
  ),
  DELETE_FAVORITE_CLASSIFIED: ActionType.Success(
    PREFIX + 'DELETE_FAVORITE_CLASSIFIED'
  ),
  ADD_FAVORITE_CANDIDATES: ActionType.Success(
    PREFIX + 'ADD_FAVORITE_CANDIDATES'
  ),
  ADD_FAVORITE_CANDIDATE: ActionType.Success(PREFIX + 'ADD_FAVORITE_CANDIDATE'),
  DELETE_FAVORITE_CANDIDATE: ActionType.Success(
    PREFIX + 'DELETE_FAVORITE_CANDIDATE'
  ),
  SET_JOBSEEKER: ActionType.Success(PREFIX + 'LOAD_JOBSEEKER'),
  GET_JOBSEEKER_ERROR: ActionType.Success(PREFIX + 'GET_JOBSEEKER_ERROR'),
  SET_UNREAD: ActionType.Success(PREFIX + 'SET_UNREAD'),
  AUTH_TYPE: ActionType.Success(PREFIX + 'AUTH_TYPE'),
  SET_ACCOUNT: ActionType.Success(PREFIX + 'SET_ACCOUNT'),
  SET_UNREAD_INBOX: ActionType.Success(PREFIX + 'SET_UNREAD_INBOX'),
  SET_LOYALTY: ActionType.Success(PREFIX + 'SET_LOYALTY'),
  SET_LOGIN_INFO: ActionType.Success(PREFIX + 'SET_LOGIN_INFO')
};
