import { Constant } from '@/resources';
import { userAction } from '../actions/user-action';

export const userInitialState = {
  user: {},
  self: null,
  roles: [],
  setting: {},
  authorized: false,
  loginInfo: {},
  favoriteClassifieds: [],
  favoriteCandidates: [],
  jobseeker: null,
  loadJobseekerError: false,
  loadingJobseeker: true,
  unread: 0,
  authType: Constant.authType.jobseeker,
  account: null,
  unreadInbox: 0,
  loyalty: null,
  loadingAuthorized: true,
  hasNewInbox: false,
  inboxes: null
};

function userReducer(state = userInitialState, action) {
  const payload = action.payload;

  if (!payload) return state;

  switch (action.type) {
    case userAction.SUCCESS: {
      return { ...state, user: payload };
    }

    case userAction.LOGIN: {
      return {
        ...state,
        ...payload,
        authorized: true
      };
    }

    case userAction.LOGOUT: {
      return { ...userInitialState, ...payload, authorized: false };
    }

    case userAction.ADD_FAVORITE_CLASSIFIEDS: {
      return { ...state, favoriteClassifieds: payload.favorites };
    }

    case userAction.ADD_FAVORITE_CLASSIFIED: {
      return {
        ...state,
        favoriteClassifieds: [
          ...state.favoriteClassifieds,
          payload.classified_id
        ]
      };
    }

    case userAction.DELETE_FAVORITE_CLASSIFIED: {
      return {
        ...state,
        favoriteClassifieds: state.favoriteClassifieds.filter(
          f => f !== payload.classified_id
        )
      };
    }

    case userAction.ADD_FAVORITE_CANDIDATES: {
      return { ...state, favoriteCandidates: payload.favorites };
    }

    case userAction.ADD_FAVORITE_CANDIDATE: {
      return {
        ...state,
        favoriteCandidates: [...state.favoriteCandidates, payload.id]
      };
    }

    case userAction.DELETE_FAVORITE_CANDIDATE: {
      return {
        ...state,
        favoriteCandidates: state.favoriteCandidates.filter(
          f => f !== payload.id
        )
      };
    }

    case userAction.SET_LOADING_JOBSEEKER: {
      return { ...state, loadingJobseeker: true };
    }

    case userAction.SET_JOBSEEKER: {
      return {
        ...state,
        jobseeker: payload.data,
        loadJobseekerError: false,
        loadingJobseeker: false
      };
    }

    case userAction.GET_JOBSEEKER_ERROR: {
      return {
        ...state,
        jobseeker: null,
        loadJobseekerError: true,
        loadingJobseeker: false
      };
    }

    case userAction.SET_UNREAD: {
      return { ...state, unread: payload.data };
    }

    case userAction.AUTH_TYPE: {
      return { ...state, authType: payload.authType };
    }

    case userAction.SET_ACCOUNT:
      return { ...state, account: payload.account };

    case userAction.SET_UNREAD_INBOX:
      return { ...state, unreadInbox: payload.unread };

    case userAction.SET_LOYALTY:
      return { ...state, loyalty: payload.loyalty };

    case userAction.SET_LOGIN_INFO:
      return { ...state, loginInfo: payload.loginInfo };

    case userAction.SET_LOADING_AUTHORIZED: {
      return { ...state, loadingAuthorized: true };
    }

    case userAction.SET_LOADED_AUTHORIZED: {
      return { ...state, loadingAuthorized: false };
    }
    case userAction.SET_HAS_NEW_INBOX:
      return { ...state, hasNewInbox: payload.hasNewInbox };

    case userAction.SET_INBOXES:
      return { ...state, inboxes: payload };

    default:
      return state;
  }
}

export default userReducer;
