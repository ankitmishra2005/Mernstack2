import React, { createContext, useCallback, useContext, useEffect, useReducer } from "react";
import { getApiError, workoutApi } from "../api";

const WorkoutContext = createContext(null);

const initialState = {
  workouts: [],
  loading: true,
  error: ""
};

function workoutReducer(state, action) {
  switch (action.type) {
    case "SET_WORKOUTS":
      return { ...state, workouts: action.payload, loading: false, error: "" };
    case "ADD_WORKOUT":
      return { ...state, workouts: [action.payload, ...state.workouts], error: "" };
    case "DELETE_WORKOUT":
      return {
        ...state,
        workouts: state.workouts.filter((workout) => workout._id !== action.payload)
      };
    case "SET_LOADING":
      return { ...state, loading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload, loading: false };
    case "CLEAR_ERROR":
      return { ...state, error: "" };
    default:
      return state;
  }
}

export function WorkoutContextProvider({ children }) {
  const [state, dispatch] = useReducer(workoutReducer, initialState);

  const fetchWorkouts = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });
    try {
      const response = await workoutApi.getAll();
      dispatch({ type: "SET_WORKOUTS", payload: response.data.data || [] });
    } catch (error) {
      dispatch({ type: "SET_ERROR", payload: getApiError(error) });
    }
  }, []);

  useEffect(() => {
    fetchWorkouts();
  }, [fetchWorkouts]);

  const addWorkout = async (workout) => {
    const response = await workoutApi.create(workout);
    dispatch({ type: "ADD_WORKOUT", payload: response.data.data });
    return response.data.data;
  };

  const deleteWorkout = async (id) => {
    await workoutApi.remove(id);
    dispatch({ type: "DELETE_WORKOUT", payload: id });
  };

  const clearError = () => dispatch({ type: "CLEAR_ERROR" });

  return (
    <WorkoutContext.Provider
      value={{
        workouts: state.workouts,
        loading: state.loading,
        error: state.error,
        fetchWorkouts,
        addWorkout,
        deleteWorkout,
        clearError
      }}
    >
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkouts() {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error("useWorkouts must be used inside WorkoutContextProvider.");
  }
  return context;
}
