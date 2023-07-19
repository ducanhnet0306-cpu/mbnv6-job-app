"use client";

import { useReducer, createContext, useContext, useState  } from "react";
import userReducer from "./reducers/user-reducer";

const initialState = {
  user: {},
};

const AppContext = createContext({});

const combineReducers = (...reducers) => (state, action) => {
  for (let i = 0; i < reducers.length; i++) state = reducers[i](state, action);
  return state;
};

const AppProvider = ({ children }) => {
  const [state, dispatch] = useReducer(combineReducers(userReducer), initialState);

  // const [state, setState] = useState({});
  // const setStateHandle = (newState) => {
  //   console.log({ ...state, ...newState })
  //   setState({ ...state, ...newState });
  // };
  //{state, setState: setStateHandle}

  return <AppContext.Provider value={{state, dispatch}}>{children}</AppContext.Provider>;
};

const useAppContext = () => useContext(AppContext);

export { AppContext, AppProvider, useAppContext };