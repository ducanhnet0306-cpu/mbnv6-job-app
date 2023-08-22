'use client';

import { useReducer, createContext, useContext } from 'react';
import { appInitialState, rootReducer } from './reducers';

const AppContext = createContext({});

const AppProvider = ({ children, values }) => {
  const [state, dispatch] = useReducer(rootReducer, appInitialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => useContext(AppContext);

export { AppContext, AppProvider, useAppContext };
