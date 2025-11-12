import { purchaseReqApi } from './Api'
import { Dispatch } from 'redux'
import { PURCHASEREQ_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_PURCHASEREQ,
  PURCHASEREQ_STATE,
} from '../actions/actionPurchaseReq'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
    purchaseReqApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PURCHASEREQ_ACTION_TYPES.FETCH_ALL_PURCHASEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchPurchaseReq =
  () => (useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
    purchaseReqApi()
      .fetchPurchaseReq()
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEREQ_ACTION_TYPES.FETCH_PURCHASEREQ,
          payload: response.data,
        })
      })
  }

export const create =
  (data: PURCHASEREQ_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
    purchaseReqApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEREQ_ACTION_TYPES.CREATE_PURCHASEREQ,
          payload: response.data,
        })
        onSuccess()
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
  
export const mergRequest =
(data: PURCHASEREQ_STATE, onSuccess: any, onCreateError: any) =>
(useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
  purchaseReqApi()
    .mergeRequest(data)
    .then((response) => {
      useAuthDispatch({
        type: PURCHASEREQ_ACTION_TYPES.CREATE_PURCHASEREQ,
        payload: response.data,
      })
      onSuccess()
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


export const update =
  (id: any, data: PURCHASEREQ_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
    purchaseReqApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEREQ_ACTION_TYPES.UPDATE_PURCHASEREQ,
          payload: [id, response.data],
        })
        onSuccess()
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

export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
    purchaseReqApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEREQ_ACTION_TYPES.DELETE_PURCHASEREQ,
          payload: [id],
        })
        onSuccess()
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


  
// Fetch all PURCHASEREQLISTs with success and error callbacks.
export const fetchAllPurchaseReqList =
(onSuccess: any, onFetchAllError: any, id: number) =>
(useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
  purchaseReqApi()
    .fetchAllpurchaseReqList(id) // Call API to fetch all PURCHASEREQLISTs.
    .then((response) => {
      const data = response.data // Extract data from the API response.
      useAuthDispatch({
        type: PURCHASEREQ_ACTION_TYPES.FETCH_ALL_PURCHASEREQLIST, // Dispatch action with fetched data.
        payload: [data],
      })
      onSuccess() // Execute success callback.
    })
    .catch((err) => {
      return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
    })
}

// Fetch a single PURCHASEREQLIST without callbacks.
export const fetchPurchaseReqList = () => (useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
purchaseReqApi()
  .fetchpurchaseReqList() // Call API to fetch a single PURCHASEREQLIST.
  .then((response) => {
    useAuthDispatch({
      type: PURCHASEREQ_ACTION_TYPES.FETCH_PURCHASEREQLIST, // Dispatch action with fetched PURCHASEREQLIST data.
      payload: response.data,
    })
  })
}

// Create a new PURCHASEREQLIST with success and error callbacks.
export const createPurchaseReqList =
(data: PURCHASEREQ_STATE, onSuccess: any, onCreateError: any) =>
(useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
  purchaseReqApi()
    .createPurchaseReqList(data) // Call API to create a new PURCHASEREQLIST.
    .then((response) => {
      useAuthDispatch({
        type: PURCHASEREQ_ACTION_TYPES.CREATE_PURCHASEREQLIST, // Dispatch action with created PURCHASEREQLIST data.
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

// Update an PURCHASEREQLIST by its ID with success and error callbacks.
export const updatePurchaseReqList =
(id: any, data: PURCHASEREQ_STATE, onSuccess: any, onUpdateError: any) =>
(useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
  purchaseReqApi()
    .updatePurchaseReqList(id, data) // Call API to update the PURCHASEREQLIST.
    .then((response) => {
      useAuthDispatch({
        type: PURCHASEREQ_ACTION_TYPES.UPDATE_PURCHASEREQLIST, // Dispatch action with updated PURCHASEREQLIST data.
        payload: [id, response.data],
      })
      onSuccess() // Execute success callback.
    })
    .catch((err) => {
      if (err.response != undefined || null) {
        return onUpdateError(err.response.data.message) // Handle API error response.
      } else {
        return onUpdateError(err.message) // Handle other errors.
      }
    })
}

// Delete an PURCHASEREQLISTDelete by its ID with success and error callbacks.
export const DeletePurchaseReqList =
(id: any, onSuccess: any, onDeleteError: any) =>
(useAuthDispatch: Dispatch<ACTION_PURCHASEREQ>) => {
  purchaseReqApi()
    .deletePurchaseReqList(id) // Call API to delete the PURCHASEREQLIST.
    .then((response) => {
      useAuthDispatch({
        type: PURCHASEREQ_ACTION_TYPES.DELETE_PURCHASEREQLIST, // Dispatch action with deleted PURCHASEREQLIST ID.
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
