import { purchaseOrderApi } from './Api'
import { Dispatch } from 'redux'
import { PURCHASEORDER_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_PURCHASEORDER,
  PURCHASEORDER_STATE,
} from '../actions/actionPurchase'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEORDER>) => {
    purchaseOrderApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PURCHASEORDER_ACTION_TYPES.FETCH_ALL_PURCHASEORDER,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchPurchaseOrder =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEORDER>) => {
    purchaseOrderApi()
      .fetchPurchaseOrder(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PURCHASEORDER_ACTION_TYPES.FETCH_ALL_PURCHASEORDER,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const create =
  (data: PURCHASEORDER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEORDER>) => {
    purchaseOrderApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEORDER_ACTION_TYPES.CREATE_PURCHASEORDER,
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
  (id: any, data: PURCHASEORDER_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PURCHASEORDER>) => {
    purchaseOrderApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEORDER_ACTION_TYPES.UPDATE_PURCHASEORDER,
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
  (useAuthDispatch: Dispatch<ACTION_PURCHASEORDER>) => {
    purchaseOrderApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PURCHASEORDER_ACTION_TYPES.DELETE_PURCHASEORDER,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }
