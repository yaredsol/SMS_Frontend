import { approverLevelApi } from './Api' // Import the API service for APPROVERLEVEL operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { APPROVERLEVEL_ACTION_TYPES } from '../actiontypes' // Import APPROVERLEVEL action types for consistent action definitions.
import {
  ACTION_APPROVERLEVEL,
  APPROVERLEVEL_STATE,
} from '../actions/actionAprroverLevel' // Import action and state types for proper type checking.

// Fetch all APPROVERLEVELs with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .fetchAll(request) // Call API to fetch all APPROVERLEVELs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.FETCH_ALL_APPROVERLEVEL, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed APPROVERLEVELs with success and error callbacks.
export const fetchTrashApproverLevel =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .fetchTrashApproverLevel(request) // Call API to fetch trashed APPROVERLEVELs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.FETCH_TRASH_APPROVERLEVELS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single APPROVERLEVEL without callbacks.
export const fetchApproverLevel =
  () => (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .fetchApproverLevel() // Call API to fetch a single APPROVERLEVEL.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.FETCH_APPROVERLEVEL, // Dispatch action with fetched APPROVERLEVEL data.
          payload: response.data,
        })
      })
  }

// Create a new APPROVERLEVEL with success and error callbacks.
export const create =
  (data: APPROVERLEVEL_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .create(data) // Call API to create a new APPROVERLEVEL.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.CREATE_APPROVERLEVEL, // Dispatch action with created APPROVERLEVEL data.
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

// Update an APPROVERLEVEL by its ID with success and error callbacks.
export const update =
  (id: any, data: APPROVERLEVEL_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .update(id, data) // Call API to update the APPROVERLEVEL.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.UPDATE_APPROVERLEVEL, // Dispatch action with updated APPROVERLEVEL data.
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

// Delete an APPROVERLEVEL by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .delete(id) // Call API to delete the APPROVERLEVEL.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.DELETE_APPROVERLEVEL, // Dispatch action with deleted APPROVERLEVEL ID.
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

// Soft-delete multiple APPROVERLEVELs by their IDs.
export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .multiSoftDelete(id) // Call API to soft-delete APPROVERLEVELs.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.MULTISOFT_DELETE_APPROVERLEVEL, // Dispatch action with soft-deleted APPROVERLEVEL IDs.
          payload: [id],
        })
        onDeleteSuccess() // Execute success callback.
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

// Hard-delete multiple APPROVERLEVELs by their IDs.
export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .multiHardDelete(id) // Call API to hard-delete APPROVERLEVELs.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.MULTIHARD_DELETE_APPROVERLEVEL, // Dispatch action with hard-deleted APPROVERLEVEL IDs.
          payload: [id],
        })
        onDeleteSuccess() // Execute success callback.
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

// Recover multiple APPROVERLEVELs by their IDs.
export const multiRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .multiRecovery(id) // Call API to recover multiple APPROVERLEVELs.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.MULTI_RECOVER_APPROVERLEVEL, // Dispatch action with recovered APPROVERLEVEL IDs.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }

// Recover a single APPROVERLEVEL by its ID.
export const singleRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_APPROVERLEVEL>) => {
    approverLevelApi()
      .singleRecovery(id) // Call API to recover a single APPROVERLEVEL.
      .then((response) => {
        useAuthDispatch({
          type: APPROVERLEVEL_ACTION_TYPES.SINGLE_RECOVER_APPROVERLEVEL, // Dispatch action with recovered APPROVERLEVEL ID.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }
