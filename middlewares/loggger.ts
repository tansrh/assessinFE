import { Middleware } from '@reduxjs/toolkit';

const loggerMiddleware: Middleware = (store) => (next) => (action) => {
  if (process.env.NODE_ENV === 'development') {
    console.log('%cAction:', 'color: #00bfff', action);
    console.log('%cPrev state:', 'color: #ffa500', store.getState());
  }
  const result = next(action);
  if (process.env.NODE_ENV === 'development') {
    console.log('%cNext state:', 'color: #32cd32', store.getState());
  }
  return result;
};

export default loggerMiddleware;