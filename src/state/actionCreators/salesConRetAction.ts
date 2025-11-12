import { salesOnConsignmentApi } from './Api' // Import the API service for SELS_ON_CONSIGNMENT operations.
import { Dispatch } from 'redux' // Import Dispatch type for Redux.
import { SELS_ON_CONSIGNMENT_ACTION_TYPES } from '../actiontypes' // Import SELS_ON_CONSIGNMENT action types for consistent action definitions.
import {
  ACTION_SELS_ON_CONSIGNMENT,
  SELS_ON_CONSIGNMENT_STATE,
} from '../actions/actionSalesConRet' // Import action and state types for proper type checking.

// Fetch all SELS_ON_CONSIGNMENTs with success and error callbacks.
export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .fetchAll(request) // Call API to fetch all SELS_ON_CONSIGNMENTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_ALL_SELS_ON_CONSIGNMENT, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed SELS_ON_CONSIGNMENTs with success and error callbacks.
export const fetchTrashsalesOnConsignment =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .fetchTrashSalesOnConsignment(request) // Call API to fetch trashed SELS_ON_CONSIGNMENTs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_TRASH_SELS_ON_CONSIGNMENTS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single SELS_ON_CONSIGNMENT without callbacks.
export const fetchSalesOnConsignment =
  () => (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .fetchSalesOnConsignment() // Call API to fetch a single SELS_ON_CONSIGNMENT.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_SELS_ON_CONSIGNMENT, // Dispatch action with fetched SELS_ON_CONSIGNMENT data.
          payload: response.data,
        })
      })
  }

// Create a new SELS_ON_CONSIGNMENT with success and error callbacks.
export const create =
  (data: SELS_ON_CONSIGNMENT_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .create(data) // Call API to create a new SELS_ON_CONSIGNMENT.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.CREATE_SELS_ON_CONSIGNMENT, // Dispatch action with created SELS_ON_CONSIGNMENT data.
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

// Update an SELS_ON_CONSIGNMENT by its ID with success and error callbacks.
export const update =
  (
    id: any,
    data: SELS_ON_CONSIGNMENT_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .update(id, data) // Call API to update the SELS_ON_CONSIGNMENT.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.UPDATE_SELS_ON_CONSIGNMENT, // Dispatch action with updated SELS_ON_CONSIGNMENT data.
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

// Delete an SELS_ON_CONSIGNMENT by its ID with success and error callbacks.
export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .delete(id) // Call API to delete the SELS_ON_CONSIGNMENT.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.DELETE_SELS_ON_CONSIGNMENT, // Dispatch action with deleted SELS_ON_CONSIGNMENT ID.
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

// Fetch all SELS_ON_CONSIGNMENTLISTs with success and error callbacks.
export const fetchAllSalesOnConsignmentList =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .fetchAllSalesOnConsignmentList(id) // Call API to fetch all SELS_ON_CONSIGNMENTLISTs.
      .then((response) => {
        const data = response.data // Extract data from the API response.
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_ALL_SELS_ON_CONSIGNMENTLIST, // Dispatch action with fetched data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
      })
  }

// Fetch trashed SELS_ON_CONSIGNMENTLISTs with success and error callbacks.
export const fetchTrashSalesOnConsignmentList =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .fetchTrashSalesOnConsignmentList(request) // Call API to fetch trashed SELS_ON_CONSIGNMENTLISTs.
      .then((response) => {
        const data = response.data // Extract data from the response.
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_TRASH_SELS_ON_CONSIGNMENTLISTS, // Dispatch action with fetched trash data.
          payload: [data],
        })
        onSuccess() // Execute success callback.
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message) // Handle and pass the error to the callback.
      })
  }

// Fetch a single SELS_ON_CONSIGNMENTLIST without callbacks.
export const fetchSalesOnConsignmentList =
  () => (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .fetchSalesOnConsignmentList() // Call API to fetch a single SELS_ON_CONSIGNMENTLIST.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_SELS_ON_CONSIGNMENTLIST, // Dispatch action with fetched SELS_ON_CONSIGNMENTLIST data.
          payload: response.data,
        })
      })
  }

// Create a new SELS_ON_CONSIGNMENTLIST with success and error callbacks.
export const createSalesOnConsignmentList =
  (data: SELS_ON_CONSIGNMENT_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .createSalesOnConsignmentList(data) // Call API to create a new SELS_ON_CONSIGNMENTLIST.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.CREATE_SELS_ON_CONSIGNMENTLIST, // Dispatch action with created SELS_ON_CONSIGNMENTLIST data.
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

// Update an SELS_ON_CONSIGNMENTLIST by its ID with success and error callbacks.
export const updateSalesOnConsignmentList =
  (
    id: any,
    data: SELS_ON_CONSIGNMENT_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .updateSalesOnConsignmentList(id, data) // Call API to update the SELS_ON_CONSIGNMENTLIST.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.UPDATE_SELS_ON_CONSIGNMENTLIST, // Dispatch action with updated SELS_ON_CONSIGNMENTLIST data.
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

// Delete an SELS_ON_CONSIGNMENTLISTDelete by its ID with success and error callbacks.
export const DeleteSalesOnConsignmentList =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SELS_ON_CONSIGNMENT>) => {
    salesOnConsignmentApi()
      .deleteSalesOnConsignmentList(id) // Call API to delete the SELS_ON_CONSIGNMENTLIST.
      .then((response) => {
        useAuthDispatch({
          type: SELS_ON_CONSIGNMENT_ACTION_TYPES.DELETE_SELS_ON_CONSIGNMENTLIST, // Dispatch action with deleted SELS_ON_CONSIGNMENTLIST ID.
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
