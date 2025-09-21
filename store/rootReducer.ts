import { combineReducers } from '@reduxjs/toolkit';
import assessmentReducer from './slices/assessmentSlice';
// import other reducers here as your app grows

const rootReducer = combineReducers({
  assessment: assessmentReducer,
});

export default rootReducer;