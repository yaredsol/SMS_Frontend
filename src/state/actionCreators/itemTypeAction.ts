import { ItemTypeApi } from './Api' // Import the API service for ITEMTYPE operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { ITEMTYPE_ACTION_TYPES } from '../actiontypes' // Import ITEMTYPE action types for consistent action definitions.
import { ACTION_ITEMTYPE, ITEMTYPE_STATE } from '../actions/actionItemType' // Import action and state types for proper type checking.

// Fetch all ITEMTYPEs with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .fetchAll(request) // Call API to fetch all ITEMTYPEs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.FETCH_ALL_ITEMTYPE, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed ITEMTYPEs with success and error callbacks.
export const fetchTrashItemType =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .fetchTrashItemType(request) // Call API to fetch trashed ITEMTYPEs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.FETCH_TRASH_ITEMTYPES, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single ITEMTYPE without callbacks.
export const fetchItemType =
  () => (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .fetchItemType() // Call API to fetch a single ITEMTYPE.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.FETCH_ITEMTYPE, // Dispatch action with fetched ITEMTYPE data.
          payload: response.data,
        })
      })
  }

// Create a new ITEMTYPE with success and error callbacks.
export const create =
  (data: ITEMTYPE_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .create(data) // Call API to create a new ITEMTYPE.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.CREATE_ITEMTYPE, // Dispatch action with created ITEMTYPE data.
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

// Update an ITEMTYPE by its ID with success and error callbacks.
export const update =
  (id: any, data: ITEMTYPE_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .update(id, data) // Call API to update the ITEMTYPE.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.UPDATE_ITEMTYPE, // Dispatch action with updated ITEMTYPE data.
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

// Delete an ITEMTYPE by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .delete(id) // Call API to delete the ITEMTYPE.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.DELETE_ITEMTYPE, // Dispatch action with deleted ITEMTYPE ID.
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

// Soft-delete multiple ITEMTYPEs by their IDs.
export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .multiSoftDelete(id) // Call API to soft-delete ITEMTYPEs.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.MULTISOFT_DELETE_ITEMTYPE, // Dispatch action with soft-deleted ITEMTYPE IDs.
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

// Hard-delete multiple ITEMTYPEs by their IDs.
export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .multiHardDelete(id) // Call API to hard-delete ITEMTYPEs.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.MULTIHARD_DELETE_ITEMTYPE, // Dispatch action with hard-deleted ITEMTYPE IDs.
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

// Recover multiple ITEMTYPEs by their IDs.
export const multiRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .multiRecovery(id) // Call API to recover multiple ITEMTYPEs.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.MULTI_RECOVER_ITEMTYPE, // Dispatch action with recovered ITEMTYPE IDs.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }

// Recover a single ITEMTYPE by its ID.
export const singleRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEMTYPE>) => {
    ItemTypeApi()
      .singleRecovery(id) // Call API to recover a single ITEMTYPE.
      .then((response) => {
        useAuthDispatch({
          type: ITEMTYPE_ACTION_TYPES.SINGLE_RECOVER_ITEMTYPE, // Dispatch action with recovered ITEMTYPE ID.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }
