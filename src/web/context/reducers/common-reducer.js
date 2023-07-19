import { commonAction } from "../actions/common-action";

const initialState = { };

function commmonReducer(state = initialState, action) {
  const payload = action.payload;
  if (!payload) return state;
  switch (action.type) {
    case commonAction.LAYOUT: {
      return { ...state, ...payload };
    }
    default:
      return state;
  }
}

export default commmonReducer;
