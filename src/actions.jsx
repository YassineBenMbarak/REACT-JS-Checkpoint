export const ADD_TASK = "ADD_TASK";
export const TOGGLE_TASK = "TOGGLE_TASK";
export const EDIT_TASK = "EDIT_TASK";
export const SET_FILTER = "SET_FILTER";

export const addTask = (payload) => ({ type: ADD_TASK, payload });
export const toggleTask = (payload) => ({ type: TOGGLE_TASK, payload });
export const editTask = (payload) => ({ type: EDIT_TASK, payload });
export const setFilter = (payload) => ({ type: SET_FILTER, payload });
