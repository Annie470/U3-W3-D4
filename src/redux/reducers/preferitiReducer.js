import { ADD_TO, DELETE } from "../actions";

const initialState = {
  companies: [],
};

const preferitiReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO:
      return {
        ...state,
        companies: [...state.companies, action.payload],
      };
    case DELETE:
      return {
        ...state,
        companies: state.companies.filter((job) => job._id !== action.payload),
      };
    default:
      return state;
  }
};

export default preferitiReducer;
