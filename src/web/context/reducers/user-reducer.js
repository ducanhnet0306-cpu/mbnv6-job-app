import { userAction } from "../actions/user-action";

const initialState = { user: {} };

function userReducer(state = initialState, action) {
  const payload = action.payload;
  if (!payload) return state;

  switch (action.type) {
    case userAction.SUCCESS: {
      return { ...state, user: payload };
    }
    default:
      return state;
  }
}

export default userReducer;
