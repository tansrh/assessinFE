import { createSlice } from "@reduxjs/toolkit";
import actions from "../actionsTypes";
import { produce } from "immer";

export interface Assessment {
    title: string;
    description: string;
    startTime: string;
    endTime: string;
    duration: number;
    participants?: any[];
}

const initialState = {
    assessments: [] as Assessment[],
    selectedAssessment: null as Assessment | null,
}

const assessmentSlice = createSlice({
    name: "assessment",
    initialState,
    reducers: {
        setAssessments(state, action) {
            state.assessments = action.payload;
        },
        addAssessment(state, action) {
            state.assessments.push(action.payload);
        },
        setSelectedAssessment(state, action) {
            state.selectedAssessment = action.payload;
        },
    },
})

export const assessmentReducer = (state = initialState, action: any) => {
    return produce(state, draft => {
        switch (action.type) {
            case actions.SET_ASSESSMENTS:
                draft.assessments = action.payload;
                break;
            case actions.ADD_ASSESSMENT:
                draft.assessments.push(action.payload);
                break;
            case actions.SET_SELECTED_ASSESSMENT:
                draft.selectedAssessment = action.payload;
                break;
            default:
                return state;
        }
    })
}

export const { setAssessments, addAssessment, setSelectedAssessment } = assessmentSlice.actions;
// export default assessmentSlice.reducer;
export default assessmentReducer;