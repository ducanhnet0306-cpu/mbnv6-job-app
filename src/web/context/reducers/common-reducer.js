import { commonAction } from '../actions/common-action';

export const commonInitialState = {
  isMobile: true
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

    default:
      return state;
  }
}

export default commmonReducer;
