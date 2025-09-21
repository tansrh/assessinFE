import { takeLatest, put } from 'redux-saga/effects';
import { addAssessment, setAssessments, setSelectedAssessment } from '../slices/assessmentSlice';
import actions from '../actionsTypes';


const assessmentActions = [
  actions.SET_ASSESSMENTS,
  actions.ADD_ASSESSMENT,
  actions.SET_SELECTED_ASSESSMENT,
];

// The saga function must accept the action as an argument
function* fetchAssessmentsSaga(action: any) {
  switch (action.type) {
    default:
      break;
  }
}


export default function* assessmentSaga() {
  yield takeLatest(assessmentActions, fetchAssessmentsSaga);
}