import { supplierApi } from './Api'
import { Dispatch } from 'redux'
import { SUPPLIER_ACTION_TYPES } from '../actiontypes'
import { ACTION_SUPPLIER, SUPPLIER_STATE } from '../actions/actionSupplier'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_SUPPLIER>) => {
    supplierApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: SUPPLIER_ACTION_TYPES.FETCH_ALL_SUPPLIER,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchSupplier =
  () => (useAuthDispatch: Dispatch<ACTION_SUPPLIER>) => {
    supplierApi()
      .fetchSupplier()
      .then((response) => {
        useAuthDispatch({
          type: SUPPLIER_ACTION_TYPES.FETCH_SUPPLIER,
          payload: response.data,
        })
      })
  }

export const create =
  (data: SUPPLIER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SUPPLIER>) => {
    supplierApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: SUPPLIER_ACTION_TYPES.CREATE_SUPPLIER,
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
  (id: any, data: SUPPLIER_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SUPPLIER>) => {
    supplierApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: SUPPLIER_ACTION_TYPES.UPDATE_SUPPLIER,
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
  (useAuthDispatch: Dispatch<ACTION_SUPPLIER>) => {
    supplierApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: SUPPLIER_ACTION_TYPES.DELETE_SUPPLIER,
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
