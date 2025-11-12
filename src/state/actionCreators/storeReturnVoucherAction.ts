import { storeReturnVoucherApi } from './Api' // Import the API service for STORE_RETURN_VOUCHER operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { STORE_RETURN_VOUCHER_ACTION_TYPES } from '../actiontypes' // Import STORE_RETURN_VOUCHER action types for consistent action definitions.
import {
  ACTION_STORE_RETURN_VOUCHER,
  STORE_RETURN_VOUCHER_STATE,
} from '../actions/actionStoreRetVoc' // Import action and state types for proper type checking.

// Fetch all STORE_RETURN_VOUCHERs with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchAll(request) // Call API to fetch all STORE_RETURN_VOUCHERs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHER, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }


// Fetch a single STORE_RETURN_VOUCHER without callbacks.
export const fetchStoreReturnVoucher =
  () => (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchStoreReturnVoucher() // Call API to fetch a single STORE_RETURN_VOUCHER.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_STORE_RETURN_VOUCHER, // Dispatch action with fetched STORE_RETURN_VOUCHER data.
          payload: response.data,
        })
      })
  }

// Create a new STORE_RETURN_VOUCHER with success and error callbacks.
export const create =
  (data: STORE_RETURN_VOUCHER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .create(data) // Call API to create a new STORE_RETURN_VOUCHER.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.CREATE_STORE_RETURN_VOUCHER, // Dispatch action with created STORE_RETURN_VOUCHER data.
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

// Update an STORE_RETURN_VOUCHER by its ID with success and error callbacks.
export const update =
  (
    id: any,
    data: STORE_RETURN_VOUCHER_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .update(id, data) // Call API to update the STORE_RETURN_VOUCHER.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.UPDATE_STORE_RETURN_VOUCHER, // Dispatch action with updated STORE_RETURN_VOUCHER data.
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

// Delete an STORE_RETURN_VOUCHER by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .delete(id) // Call API to delete the STORE_RETURN_VOUCHER.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.DELETE_STORE_RETURN_VOUCHER, // Dispatch action with deleted STORE_RETURN_VOUCHER ID.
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

// Fetch all STORE_RETURN_VOUCHERLISTs with success and error callbacks.
export const fetchAllStoreReturnVoucherList =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchAllStoreReturnVoucherList(id) // Call API to fetch all STORE_RETURN_VOUCHERLISTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHERLIST, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }
  export const fetchAllStoreReturnVoucherListForProject=
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchAllStoreReturnVoucherListForProject(id) // Call API to fetch all STORE_RETURN_VOUCHERLISTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHERLIST, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }
  export const fetchAllStoreReturnVoucherListForConsignor=
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchAllStoreReturnVoucherListForConsignor(id) // Call API to fetch all STORE_RETURN_VOUCHERLISTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHERLIST, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }
  export const fetchAllStoreReturnVoucherListForFixedItem=
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchAllStoreReturnVoucherListForFixedItem(id) // Call API to fetch all STORE_RETURN_VOUCHERLISTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHERLIST, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }
// Fetch trashed STORE_RETURN_VOUCHERLISTs with success and error callbacks.
export const fetchTrashStoreReturnVoucherList =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchTrashStoreReturnVoucherList(request) // Call API to fetch trashed STORE_RETURN_VOUCHERLISTs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_TRASH_STORE_RETURN_VOUCHERLISTS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single STORE_RETURN_VOUCHERLIST without callbacks.
export const fetchStoreReturnVoucherList =
  () => (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchStoreReturnVoucherList() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_STORE_RETURN_VOUCHERLIST, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: response.data,
        })
      })
  }

// Create a new STORE_RETURN_VOUCHERLIST with success and error callbacks.
export const createStoreReturnVoucherList =
  (data: STORE_RETURN_VOUCHER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .createStoreReturnVoucherList(data) // Call API to create a new STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.CREATE_STORE_RETURN_VOUCHERLIST, // Dispatch action with created STORE_RETURN_VOUCHERLIST data.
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

// Update an STORE_RETURN_VOUCHERLIST by its ID with success and error callbacks.
export const updateStoreReturnVoucherList =
  (
    id: any,
    data: STORE_RETURN_VOUCHER_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .updateStoreReturnVoucherList(id, data) // Call API to update the STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.UPDATE_STORE_RETURN_VOUCHERLIST, // Dispatch action with updated STORE_RETURN_VOUCHERLIST data.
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

// Delete an STORE_RETURN_VOUCHERLISTDelete by its ID with success and error callbacks.
export const DeleteStoreReturnVoucherList =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .deleteStoreReturnVoucherList(id) // Call API to delete the STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.DELETE_STORE_RETURN_VOUCHERLIST, // Dispatch action with deleted STORE_RETURN_VOUCHERLIST ID.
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


  
  export const fetchProjectApprove =
    () => (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
      storeReturnVoucherApi()
        .fetchProjectApprove() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
        .then((response) => {
          useAuthDispatch({
            type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PROJECT_APPROVED_SRV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
            payload: response.data,
          })
        })
    }

  export const fetchConsienorApprove =
    () => (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
      storeReturnVoucherApi()
        .fetchConsienorApprove() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
        .then((response) => {
          useAuthDispatch({
            type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_COSIGNOR_APPROVED_SRV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
            payload: response.data,
          })
        })
    }

  export const fetchConsienor =
    (onSuccess: any, onFetchAllError: any, request: any) =>
    (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
      storeReturnVoucherApi()
        .fetchConsienor(request) // Call API to fetch all STORE_RETURN_VOUCHERs.
        .then((response) => {
          const data = response.data // Extract data from the API response.
          useAuthDispatch({
            type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_COSIGNOR_SRV, // Dispatch action with fetched data.
            payload: [data],
          })
          onSuccess() // Execute success callback.
        })
        .catch((err) => {
          return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
        })
    }
export const fetchProject =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
    storeReturnVoucherApi()
      .fetchProject(request) // Call API to fetch all STORE_RETURN_VOUCHERs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PROJECT_SRV, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }
  export const fetchPerforma =
    () => (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
      storeReturnVoucherApi()
        .fetchPerforma() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
        .then((response) => {
          useAuthDispatch({
            type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PERFORMA_APPROVED_SRV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
            payload: response.data,
          })
        })
    }

  export const fetchFixedItemApprove =
    () => (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
      storeReturnVoucherApi()
        .fetchFixedItemApprove() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
        .then((response) => {
          useAuthDispatch({
            type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_FIXED_ITEM_APPROVED_SRV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
            payload: response.data,
          })
        })
    }
    export const fetchFixedItem =
    (onSuccess: any, onFetchAllError: any, request: any) =>
    (useAuthDispatch: Dispatch<ACTION_STORE_RETURN_VOUCHER>) => {
      storeReturnVoucherApi()
        .fetchFixedItem(request) // Call API to fetch all STORE_RETURN_VOUCHERs.
        .then((response) => {
          const data = response.data // Extract data from the API response.
          useAuthDispatch({
            type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_FIXED_ITEM_SRV, // Dispatch action with fetched data.
            payload: [data],
          })
          onSuccess() // Execute success callback.
        })
        .catch((err) => {
          return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
        })
    }