import { GRNApi } from './Api' // Import the API service for GRN operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { GRN_ACTION_TYPES } from '../actiontypes' // Import GRN action types for consistent action definitions.
import { ACTION_GRN, GRN_STATE } from '../actions/actionGRN' // Import action and state types for proper type checking.

// Fetch all GRNs with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .fetchAll(request) // Call API to fetch all GRNs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: GRN_ACTION_TYPES.FETCH_ALL_GRN, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed GRNs with success and error callbacks.
export const fetchTrashGRN =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .fetchTrashGRN(request) // Call API to fetch trashed GRNs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: GRN_ACTION_TYPES.FETCH_TRASH_GRNS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single GRN without callbacks.
export const fetchGRN = () => (useAuthDispatch: Dispatch<ACTION_GRN>) => {
  GRNApi()
    .fetchGRN() // Call API to fetch a single GRN.
    .then((response) => {
      useAuthDispatch({
        type: GRN_ACTION_TYPES.FETCH_GRN, // Dispatch action with fetched GRN data.
        payload: response.data,
      })
    })
}

// Create a new GRN with success and error callbacks.
export const create =
  (data: GRN_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .create(data) // Call API to create a new GRN.
      .then((response) => {
        useAuthDispatch({
          type: GRN_ACTION_TYPES.CREATE_GRN, // Dispatch action with created GRN data.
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

// Update an GRN by its ID with success and error callbacks.
export const update =
  (id: any, data: GRN_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .update(id, data) // Call API to update the GRN.
      .then((response) => {
        useAuthDispatch({
          type: GRN_ACTION_TYPES.UPDATE_GRN, // Dispatch action with updated GRN data.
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

// Delete an GRN by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .delete(id) // Call API to delete the GRN.
      .then((response) => {
        useAuthDispatch({
          type: GRN_ACTION_TYPES.DELETE_GRN, // Dispatch action with deleted GRN ID.
          payload: [id],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }

// Fetch all GRNLISTs with success and error callbacks.
export const fetchAllGRNList =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .fetchAllGRNList(id) // Call API to fetch all GRNLISTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: GRN_ACTION_TYPES.FETCH_ALL_GRNLIST, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed GRNLISTs with success and error callbacks.
export const fetchTrashGRNList =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .fetchTrashGRNList(request) // Call API to fetch trashed GRNLISTs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: GRN_ACTION_TYPES.FETCH_TRASH_GRNLISTS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single GRNLIST without callbacks.
export const fetchGRNList = () => (useAuthDispatch: Dispatch<ACTION_GRN>) => {
  GRNApi()
    .fetchGRNList() // Call API to fetch a single GRNLIST.
    .then((response) => {
      useAuthDispatch({
        type: GRN_ACTION_TYPES.FETCH_GRNLIST, // Dispatch action with fetched GRNLIST data.
        payload: response.data,
      })
    })
}

// Create a new GRNLIST with success and error callbacks.
export const createGRNList =
  (data: GRN_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .createGRNList(data) // Call API to create a new GRNLIST.
      .then((response) => {
        useAuthDispatch({
          type: GRN_ACTION_TYPES.CREATE_GRNLIST, // Dispatch action with created GRNLIST data.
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

// Update an GRNLIST by its ID with success and error callbacks.
export const updateGRNList =
  (id: any, data: GRN_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .updateGRNList(id, data) // Call API to update the GRNLIST.
      .then((response) => {
        useAuthDispatch({
          type: GRN_ACTION_TYPES.UPDATE_GRNLIST, // Dispatch action with updated GRNLIST data.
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

// Delete an GRNLISTDelete by its ID with success and error callbacks.
export const DeleteGRNList =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_GRN>) => {
    GRNApi()
      .deleteGRNList(id) // Call API to delete the GRNLIST.
      .then((response) => {
        useAuthDispatch({
          type: GRN_ACTION_TYPES.DELETE_GRNLIST, // Dispatch action with deleted GRNLIST ID.
          payload: [id],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }
