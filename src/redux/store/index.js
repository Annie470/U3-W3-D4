import { configureStore, combineReducers } from "@reduxjs/toolkit";
import jobsReducer from "../reducers/jobsReducer";
import preferitiReducer from "../reducers/preferitiReducer";

const mainReducer = combineReducers({
  favourites: preferitiReducer,
  jobs: jobsReducer,
});

const store = configureStore({
  reducer: mainReducer,
});
export default store;
