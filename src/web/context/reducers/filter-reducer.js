import { filterAction } from '../actions/filter';

export const filterInitialState = {
  filterListing: {}
};

function filterReducer(state = filterInitialState, action) {
  const payload = action.payload;
  if (!payload) return state;
  switch (action.type) {
    case filterAction.SET_FILTER_VALUES: {
      return {
        ...state,
        filterListing: payload
      };
    }

    case filterAction.RESET_FILTER_VALUES: {
      return {
        ...state,
        filterListing: {}
      };
    }

    default:
      return state;
  }
}

export default filterReducer;
