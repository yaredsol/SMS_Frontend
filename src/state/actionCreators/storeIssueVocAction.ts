import { storeIssueVocApi } from './Api'
import { Dispatch } from 'redux'
import { STOREISSUEVOC_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_STOREISSUEVOC,
  STOREISSUEVOC_STATE,
} from '../actions/actionStoreIssueVoc'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC,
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
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchFiter(newRecord)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.message)
      })
  }
export const fetchStoreIssueVocItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchStoreIssueVocItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchStoreIssueVocItemsForProject =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchStoreIssueVocItemsForProject(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchStoreIssueVocItemsForConsinor =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchStoreIssueVocItemsForConsinor(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
    }
  export const fetchStoreIssueVocItemsForFixedItem =
    (onSuccess: any, onFetchAllError: any, id: number) =>
    (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
      storeIssueVocApi()
        .fetchStoreIssueVocItemsForFixedItem(id)
        .then((response) => {
          const data = response.data
          useAuthDispatch({
            type: STOREISSUEVOC_ACTION_TYPES.FETCH_FIXED_ITEM_SIV,
            payload: [data],
          })
          onSuccess()
        })
        .catch((err) => {
          return onFetchAllError(err.response.data.message)
        })
    }
export const fetchStoreIssueVoc =
  () => (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchStoreIssueVoc()
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_STOREISSUEVOC,
          payload: response.data,
        })
      })
  }

export const create =
  (data: STOREISSUEVOC_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.CREATE_STOREISSUEVOC,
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
  (id: any, data: STOREISSUEVOC_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.UPDATE_STOREISSUEVOC,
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
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.DELETE_STOREISSUEVOC,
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

export const fetchProjectApprove =
  () => (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchProjectApprove() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_PROJECT_APPROVED_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: response.data,
        })
      })
  }

export const fetchConsienorApprove =
  () => (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchConsienorApprove() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_COSIGNOR_APPROVED_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: response.data,
        })
      })
  }

export const fetchConsienor =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchConsienor(request) // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_COSIGNOR_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

  
export const fetchProject =
(onSuccess: any, onFetchAllError: any, request: any) =>
(useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
  storeIssueVocApi()
    .fetchProject(request) // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
    .then((response) => {
      const data = response.data
      useAuthDispatch({
        type: STOREISSUEVOC_ACTION_TYPES.FETCH_PROJECT_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
        payload: [data],
      })
      onSuccess()
    })
    .catch((err) => {
      return onFetchAllError(err.response.data.message)
    })
}
export const fetchPerforma =
  () => (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchPerforma() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_PERFORMA_APPROVED_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: response.data,
        })
      })
  }

export const fetchFixedItemApprove =
  () => (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchFixedItemApprove() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_FIXED_ITEM_APPROVED_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: response.data,
        })
      })
  }

export const fetchFixedItem =
  () => (useAuthDispatch: Dispatch<ACTION_STOREISSUEVOC>) => {
    storeIssueVocApi()
      .fetchFixedItem() // Call API to fetch a single STORE_RETURN_VOUCHERLIST.
      .then((response) => {
        useAuthDispatch({
          type: STOREISSUEVOC_ACTION_TYPES.FETCH_FIXED_ITEM_SIV, // Dispatch action with fetched STORE_RETURN_VOUCHERLIST data.
          payload: response.data,
        })
      })
  }
