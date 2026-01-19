import { commonAction } from '../actions/common-action';

export const commonInitialState = {
  isMobile: true,
  commonData: {
    categories: {},
    cities: {},
    jobConfig: {},
    isLoadingCommon: {
      cities: false,
      categories: false,
      jobConfig: false
    },
    footer: {},
    menuConfig: {}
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

    case commonAction.SET_LOADING_CITIES_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          isLoadingCommon: {
            ...state.commonData.isLoadingCommon,
            cities: payload
          }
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

    case commonAction.SET_lOADING_CATEGORIES_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          isLoadingCommon: {
            ...state.commonData.isLoadingCommon,
            categories: payload
          }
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

    case commonAction.SET_LOADING_JOBS_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          isLoadingCommon: {
            ...state.commonData.isLoadingCommon,
            jobConfig: payload
          }
        }
      };
    }

    case commonAction.SET_FOOTER: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          footer: payload
        }
      };
    }

    case commonAction.SET_MENU_CONFIG: {
      return {
        ...state,
        commonData: {
          ...state.commonData,
          menuConfig: payload
        }
      };
    }

    default:
      return state;
  }
}

export default commonReducer;
