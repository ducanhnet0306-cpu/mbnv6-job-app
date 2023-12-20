import chatReducer, { chatInitialState } from './chat-reducer';
import commmonReducer, { commonInitialState } from './common-reducer';
import userReducer, { userInitialState } from './user-reducer';

const combineReducers =
  (reducers = {}) =>
  (state, action) => {
    let hasChanged = false;
    const nextState = {};
    const reducerKeys = Object.keys(reducers);

    for (let i = 0; i < reducerKeys.length; i++) {
      const key = reducerKeys[i];
      const reducer = reducers[key];
      const previousStateForKey = state[key];
      const nextStateForKey = reducer(previousStateForKey, action);
      nextState[key] = nextStateForKey;
      hasChanged = hasChanged || nextStateForKey !== previousStateForKey;
    }
    hasChanged = hasChanged || reducerKeys.length !== Object.keys(state).length;
    return hasChanged ? nextState : state;
  };

export const appInitialState = {
  user: userInitialState,
  common: commonInitialState,
  chat: chatInitialState
};

export const rootReducer = combineReducers({
  common: commmonReducer,
  user: userReducer,
  chat: chatReducer
});
