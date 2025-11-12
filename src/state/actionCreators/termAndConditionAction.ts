import { TermAndConditionApi } from './Api' // Import the API service for ACCOUNT_NUM operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { TERMANDCONDITION_ACTION_TYPES} from '../actiontypes' // Import ACCOUNT_NUM action types for consistent action definitions.
import { ACTION_TERMANDCONDITION, TERMANDCONDITION_STATE } from '../actions/actionTermAndConditions' // Import action and state types for proper type checking.

// Fetch all ACCOUNT_NUMs with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_TERMANDCONDITION>) => {
    TermAndConditionApi()
      .fetchAll(request) // Call API to fetch all ACCOUNT_NUMs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: TERMANDCONDITION_ACTION_TYPES.FETCH_ALL_TERMANDCONDITION, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch a single ACCOUNT_NUM without callbacks.
export const fetchPerformaNotes =
  () => (useAuthDispatch: Dispatch<ACTION_TERMANDCONDITION>) => {
    TermAndConditionApi()
      .fetchPerformaNotes() // Call API to fetch a single ACCOUNT_NUM.
      .then((response) => {
        useAuthDispatch({
          type: TERMANDCONDITION_ACTION_TYPES.FETCH_TERMANDCONDITION, // Dispatch action with fetched ACCOUNT_NUM data.
          payload: response.data,
        })
      })
  }

// Create a new ACCOUNT_NUM with success and error callbacks.
export const create =
  (data: TERMANDCONDITION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TERMANDCONDITION>) => {
    TermAndConditionApi()
      .create(data) // Call API to create a new ACCOUNT_NUM.
      .then((response) => {
        useAuthDispatch({
          type: TERMANDCONDITION_ACTION_TYPES.CREATE_TERMANDCONDITION, // Dispatch action with created ACCOUNT_NUM data.
          payload: response.data,
        })
        onSuccess() // Execute success callback.
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }

// Update an ACCOUNT_NUM by its ID with success and error callbacks.
export const update =
  (id: any, data: TERMANDCONDITION_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TERMANDCONDITION>) => {
    TermAndConditionApi()
      .update(id, data) // Call API to update the ACCOUNT_NUM.
      .then((response) => {
        useAuthDispatch({
          type: TERMANDCONDITION_ACTION_TYPES.UPDATE_TERMANDCONDITION, // Dispatch action with updated ACCOUNT_NUM data.
          payload: [id, response.data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data)
        } else {
          return onUpdateError(err.message)
        }
      })
  }

// Delete an ACCOUNT_NUM by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TERMANDCONDITION>) => {
    TermAndConditionApi()
      .delete(id) // Call API to delete the ACCOUNT_NUM.
      .then((response) => {
        useAuthDispatch({
          type: TERMANDCONDITION_ACTION_TYPES.DELETE_TERMANDCONDITION, // Dispatch action with deleted ACCOUNT_NUM ID.
          payload: [id],
        })
        onSuccess() // Execute success callback.
      })
       .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message);
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data);
        } else {
          return onDeleteError(err.message);
        }
      });
  }
