import { itemApi } from './Api' // Import the API service for item operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { ITEM_ACTION_TYPES } from '../actiontypes' // Import item action types for consistent action definitions.
import { ACTION_ITEM, ITEM_STATE } from '../actions/actionItem' // Import action and state types for proper type checking.

// Fetch all items with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .fetchAll(request) // Call API to fetch all items.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.FETCH_ALL_ITEM, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

  
  export const fetchFilter =
    (newRecord: any, onSuccess: any, onFetchAllError: any) =>
    (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
      itemApi()
        .fetchFilter(newRecord)
        .then((response) => {
          const data = response.data
          useAuthDispatch({
            type: ITEM_ACTION_TYPES.FETCH_ALL_ITEM,
            payload: [data],
          })
          onSuccess()
        })
        .catch((err) => {
          return onFetchAllError(err.message)
        })
    }

// Fetch trashed items with success and error callbacks.
export const fetchTrashItem =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .fetchTrashItem(request) // Call API to fetch trashed items.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.FETCH_TRASH_ITEMS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single item without callbacks.
export const fetchItem = () => (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
  itemApi()
    .fetchItem() // Call API to fetch a single item.
    .then((response) => {
      useAuthDispatch({
        type: ITEM_ACTION_TYPES.FETCH_ITEM, // Dispatch action with fetched item data.
        payload: response.data,
      })
    })
}
// Fetch a single item without callbacks.
export const fetchWarehouseItem = () => (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
  itemApi()
    .fetchWarehouseItem() // Call API to fetch a single item.
    .then((response) => {
      useAuthDispatch({
        type: ITEM_ACTION_TYPES.FETCH_ITEM, // Dispatch action with fetched item data.
        payload: response.data,
      })
    })
}
// Create a new item with success and error callbacks.
export const create =
  (data: ITEM_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .create(data) // Call API to create a new item.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.CREATE_ITEM, // Dispatch action with created item data.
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

// Update an item by its ID with success and error callbacks.
export const update =
  (id: any, data: ITEM_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .update(id, data) // Call API to update the item.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.UPDATE_ITEM, // Dispatch action with updated item data.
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

// Delete an item by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .delete(id) // Call API to delete the item.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.DELETE_ITEM, // Dispatch action with deleted item ID.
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

// Soft-delete multiple items by their IDs.
export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .multiSoftDelete(id) // Call API to soft-delete items.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.MULTISOFT_DELETE_ITEM, // Dispatch action with soft-deleted item IDs.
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

// Hard-delete multiple items by their IDs.
export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .multiHardDelete(id) // Call API to hard-delete items.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.MULTIHARD_DELETE_ITEM, // Dispatch action with hard-deleted item IDs.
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

// Recover multiple items by their IDs.
export const multiRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .multiRecovery(id) // Call API to recover multiple items.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.MULTI_RECOVER_ITEM, // Dispatch action with recovered item IDs.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }

// Recover a single item by its ID.
export const singleRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
    itemApi()
      .singleRecovery(id) // Call API to recover a single item.
      .then((response) => {
        useAuthDispatch({
          type: ITEM_ACTION_TYPES.SINGLE_RECOVER_ITEM, // Dispatch action with recovered item ID.
          payload: [id],
        })
        onRecoverySuccess() // Execute success callback.
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message) // Handle API error response.
      })
  }

  
  // Fetch all GRNLISTs with success and error callbacks.
  export const fetchItemList =
    (onSuccess: any, onFetchAllError: any, id: number) =>
    (useAuthDispatch: Dispatch<ACTION_ITEM>) => {
      itemApi()
        .fetchItemList(id) // Call API to fetch all GRNLISTs.
        .then((response) => {
          const data = response.data // Extract data from the API response.
          useAuthDispatch({
            type: ITEM_ACTION_TYPES.FETCH_ACCESSORY_ITEM, // Dispatch action with fetched data.
            payload: [data],
          })
          onSuccess() // Execute success callback.
        })
        .catch((err) => {
          return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
        })
    }
  