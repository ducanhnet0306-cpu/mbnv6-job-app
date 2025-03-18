import { commonAction } from '../actions/common-action';

export const commonInitialState = {
  isMobile: true,
  commonData: {
    categories: {},
    cities: {},
    jobConfig: {}
  }
};

function commonReducer(state = commonInitialState, action) {
  const payload = action.payload;
  if (!payload) return state;

  switch (action.type) {
    case commonAction.RESIZE: {
      if (payload.isMobile === state.isMobile) {
        return state;
      }

      return { ...state, isMobile: payload.isMobile };
    }

    case commonAction.SET_CITIES_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          cities: payload
        }
      };
    }
    case commonAction.SET_CATEGORIES_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          categories: payload
        }
      };
    }
    case commonAction.SET_JOBS_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          jobConfig: payload
        }
      };
    }
    default:
      return state;
  }
}

export default commonReducer;
