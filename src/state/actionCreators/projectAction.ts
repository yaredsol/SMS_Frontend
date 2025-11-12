
import { projectApi } from './Api' // Import the API service for project operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { PROJECT_ACTION_TYPES } from '../actiontypes' // Import project action types for consistent action definitions.
import { ACTION_PROJECT, PROJECT_STATE } from '../actions/actionProject' // Import action and state types for proper type checking.

// Fetch all projects with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .fetchAll(request) // Call API to fetch all projects.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.FETCH_ALL_PROJECT, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed projects with success and error callbacks.
export const fetchTrashProject =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .fetchTrashProject(request) // Call API to fetch trashed projects.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.FETCH_TRASH_PROJECTS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single project without callbacks.
export const fetchProject =
  () => (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .fetchProject() // Call API to fetch a single project.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.FETCH_PROJECT, // Dispatch action with fetched project data.
          payload: response.data,
        })
      })
  }

// Create a new project with success and error callbacks.
export const create =
  (data: PROJECT_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .create(data) // Call API to create a new project.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.CREATE_PROJECT, // Dispatch action with created project data.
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

// Update an project by its ID with success and error callbacks.
export const update =
  (id: any, data: PROJECT_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .update(id, data) // Call API to update the project.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.UPDATE_PROJECT, // Dispatch action with updated project data.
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

// Delete an project by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .delete(id) // Call API to delete the project.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.DELETE_PROJECT, // Dispatch action with deleted project ID.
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

// Soft-delete multiple projects by their IDs.
export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .multiSoftDelete(id) // Call API to soft-delete projects.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.MULTISOFT_DELETE_PROJECT, // Dispatch action with soft-deleted project IDs.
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

// Hard-delete multiple projects by their IDs.
export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .multiHardDelete(id) // Call API to hard-delete projects.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.MULTIHARD_DELETE_PROJECT, // Dispatch action with hard-deleted project IDs.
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

// Recover multiple projects by their IDs.
export const multiRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .multiRecovery(id) // Call API to recover multiple projects.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.MULTI_RECOVER_PROJECT, // Dispatch action with recovered project IDs.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }

// Recover a single project by its ID.
export const singleRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT>) => {
    projectApi()
      .singleRecovery(id) // Call API to recover a single project.
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ACTION_TYPES.SINGLE_RECOVER_PROJECT, // Dispatch action with recovered project ID.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }
