import { fixedItemRequestApi } from './Api'
import { Dispatch } from 'redux'
import { FIXED_ITEM_REQUEST_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_FIXED_ITEM_REQUEST,
  FIXED_ITEM_REQUEST_STATE,
} from '../actions/actionFixedItemRequest'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_ALL_FIXED_ITEM_REQUEST,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchFixedItemRequest =
  () => (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .fetchFixedItemRequest()
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_FIXED_ITEM_REQUEST,
          payload: response.data,
        })
      })
  }

export const create =
  (data: FIXED_ITEM_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.CREATE_FIXED_ITEM_REQUEST,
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
  (
    id: any,
    data: FIXED_ITEM_REQUEST_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.UPDATE_FIXED_ITEM_REQUEST,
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
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.DELETE_FIXED_ITEM_REQUEST,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }

export const fetchAllFixedItemRequestItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .fetchAllFixedItemRequestItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_ALL_FIXED_ITEM_REQUEST_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchFixedItemRequestItem =
  () => (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .fetchFixedItemRequestItem()
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_FIXED_ITEM_REQUEST_ITEMS,
          payload: response.data,
        })
      })
  }

export const createFixedItemRequestItem =
  (data: FIXED_ITEM_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .createFixedItemRequestItem(data)
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.CREATE_FIXED_ITEM_REQUEST_ITEMS,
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

export const updateFixedItemRequestItem =
  (
    id: any,
    data: FIXED_ITEM_REQUEST_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .updateFixedItemRequestItem(id, data)
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.UPDATE_FIXED_ITEM_REQUEST_ITEMS,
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

export const deleteFixedItemRequestItem =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_FIXED_ITEM_REQUEST>) => {
    fixedItemRequestApi()
      .deleteFixedItemRequestItem(id)
      .then((response) => {
        useAuthDispatch({
          type: FIXED_ITEM_REQUEST_ACTION_TYPES.DELETE_FIXED_ITEM_REQUEST_ITEMS,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }
