import { binCardApi } from './Api'
import { Dispatch } from 'redux'
import { BINCARD_ACTION_TYPES } from '../actiontypes'
import { ACTION_BINCARD, BINCARD_STATE } from '../actions/actionBinCard'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_BINCARD>) => {
    binCardApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchFiter =
  (newRecord: any, onSuccess: any, onFetchAllError: any) =>
  (useAuthDispatch: Dispatch<ACTION_BINCARD>) => {
    binCardApi()
      .fetchFiter(newRecord)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.message)
      })
  }
export const update =
  (id: any, data: BINCARD_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_BINCARD>) => {
    binCardApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: BINCARD_ACTION_TYPES.UPDATE_BINCARD,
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

  
  // Fetch all GRNLISTs with success and error callbacks.
  export const fetchAllBINCARDList =
    (onSuccess: any, onFetchAllError: any, id: number) =>
    (useAuthDispatch: Dispatch<ACTION_BINCARD>) => {
      binCardApi()
        .fetchAllBINCARDList(id) // Call API to fetch all GRNLISTs.
        .then((response) => {
          const data = response.data // Extract data from the API response.
          useAuthDispatch({
            type: BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD_LIST, // Dispatch action with fetched data.
            payload: [data],
          })
          onSuccess() // Execute success callback.
        })
        .catch((err) => {
          return onFetchAllError(err.response.data.message) // Handle and pass the error message to the callback.
        })
    }
    
    // Fetch a single BINCARD without callbacks.
    export const fetchBINCARDList = () => (useAuthDispatch: Dispatch<ACTION_BINCARD>) => {
      binCardApi()
        .fetchBINCARDList() // Call API to fetch a single GRNLIST.
        .then((response) => {
          useAuthDispatch({
            type: BINCARD_ACTION_TYPES.FETCH_BINCARD_LIST, // Dispatch action with fetched GRNLIST data.
            payload: response.data,
          })
        })
    }
      export const fetchBINCARDListFixedItem =
        () => (useAuthDispatch: Dispatch<ACTION_BINCARD>) => {
          binCardApi()
            .fetchBINCARDListFixedItem() // Call API to fetch a single GRNLIST.
            .then((response) => {
              useAuthDispatch({
                type: BINCARD_ACTION_TYPES.FETCH_BINCARD_LIST, // Dispatch action with fetched GRNLIST data.
                payload: response.data,
              })
            })
        }
    