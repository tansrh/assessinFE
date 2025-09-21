import { all } from 'redux-saga/effects';
import assessmentSaga from './sagas/assessmentSaga';

export default function* rootSaga() {
  yield all([
    assessmentSaga(),
  ]);
}