import actions from "../actionsTypes";

export const setSelectedAssessmentAction = (assessment: any) => ({
    type: actions.SET_SELECTED_ASSESSMENT,
    payload: assessment,
});

export const setAssessmentsAction = (assessments: any[]) => ({
    type: actions.SET_ASSESSMENTS,
    payload: assessments,
});

export const addAssessmentAction = (assessment: any) => ({
    type: actions.ADD_ASSESSMENT,
    payload: assessment,
});
 
