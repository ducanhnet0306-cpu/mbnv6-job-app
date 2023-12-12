import { chatAction } from '../actions/chat-aciton';

export const chatInitialState = {
  notification: 0
};

function chatReducer(state = chatInitialState, action) {
  const payload = action.payload;
  if (!payload) return state;

  switch (action.type) {
    case chatAction.NOTIFICATION: {
      return { ...state, notification: payload.notification };
    }

    default:
      return state;
  }
}

export default chatReducer;
