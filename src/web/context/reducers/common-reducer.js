import { commonAction } from "../actions/common-action";

export const commonInitialState = {
  isMobile: true,
  jobConfig: {},
  citiesConfig: {}
};

function commmonReducer(state = commonInitialState, action) {
  const payload = action.payload;
  if (!payload) return state;

  switch (action.type) {
    case commonAction.RESIZE: {
      if (payload.isMobile === state.isMobile) {
        return state;
      }

      return { ...state, isMobile: payload.isMobile };
    }

    case commonAction.JOB_CONFIG: {
      return { ...state, jobConfig: payload.jobConfig };
    }

    case commonAction.CITIES_CONFIG: {
      return { ...state, citiesConfig: payload.citiesConfig };
    }

    default:
      return state;
  }
}

export default commmonReducer;
