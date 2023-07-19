import { userAction } from "../actions/user-action";

const initialState = { user: {} };

function userReducer(state = initialState, action) {
  console.log(userAction.SUCCESS, action)
  const resp = action.response;
  if (!resp) return state;

  switch (action.type) {
    case userAction.SUCCESS: {
      return { ...state, user: resp };
    }
    default:
      return state;
  }
}

export default userReducer;
