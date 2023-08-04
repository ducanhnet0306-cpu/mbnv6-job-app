import { userAction } from "../actions/user-action";

export const userInitialState = {
  user: {},
  token: null,
  self: null,
  roles: [],
  setting: {},
  authorized: false,
  loginInfo: {},
  favorites: []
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
      return userInitialState;
    }

    default:
      return state;
  }
}

export default userReducer;
