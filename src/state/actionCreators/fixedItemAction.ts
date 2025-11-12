import { fixedItemApi } from './Api' // Import the API service for fixedItem operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { FIXED_ITEM_ACTION_TYPES } from '../actiontypes' // Import fixedItem action types for consistent action definitions.
import { ACTION_FIXED_ITEM, FIXED_ITEM_STATE } from '../actions/actionFixedItem' // Import action and state types for proper type checking.

// Fetch all fixedItems with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .fetchAll(request) // Call API to fetch all fixedItems.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.FETCH_ALL_FIXED_ITEM, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed fixedItems with success and error callbacks.
export const fetchTrashfixedItem =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .fetchTrashFixedItem(request) // Call API to fetch trashed fixedItems.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.FETCH_TRASH_FIXED_ITEMS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single fixedItem without callbacks.
export const fetchItem = () => (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
  fixedItemApi()
    .fetchFixedItem() // Call API to fetch a single fixedItem.
    .then((response) => {
      useAuthDispatch({
        type: FIXED_ITEM_ACTION_TYPES.FETCH_FIXED_ITEM, // Dispatch action with fetched fixedItem data.
        payload: response.data,
      })
    })
}

// Create a new fixedItem with success and error callbacks.
export const create =
  (data: FIXED_ITEM_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .create(data) // Call API to create a new fixedItem.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.CREATE_FIXED_ITEM, // Dispatch action with created fixedItem data.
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

// Update an fixedItem by its ID with success and error callbacks.
export const update =
  (id: any, data: FIXED_ITEM_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .update(id, data) // Call API to update the fixedItem.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.UPDATE_FIXED_ITEM, // Dispatch action with updated fixedItem data.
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

// Delete an fixedItem by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .delete(id) // Call API to delete the fixedItem.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.DELETE_FIXED_ITEM, // Dispatch action with deleted fixedItem ID.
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

// Soft-delete multiple fixedItems by their IDs.
export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .multiSoftDelete(id) // Call API to soft-delete fixedItems.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.MULTISOFT_DELETE_FIXED_ITEM, // Dispatch action with soft-deleted fixedItem IDs.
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

// Hard-delete multiple fixedItems by their IDs.
export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .multiHardDelete(id) // Call API to hard-delete fixedItems.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.MULTIHARD_DELETE_FIXED_ITEM, // Dispatch action with hard-deleted fixedItem IDs.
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

// Recover multiple fixedItems by their IDs.
export const multiRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .multiRecovery(id) // Call API to recover multiple fixedItems.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.MULTI_RECOVER_FIXED_ITEM, // Dispatch action with recovered fixedItem IDs.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }

// Recover a single fixedItem by its ID.
export const singleRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM>) => {
    fixedItemApi()
      .singleRecovery(id) // Call API to recover a single fixedItem.
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_ACTION_TYPES.SINGLE_RECOVER_FIXED_ITEM, // Dispatch action with recovered fixedItem ID.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }
