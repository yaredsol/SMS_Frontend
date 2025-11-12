import { warehouseApi } from './Api'
import { Dispatch } from 'redux'
import { WAREHOUSE_ACTION_TYPES } from '../actiontypes'
import { ACTION_WAREHOUSE, WAREHOUSE_STATE } from '../actions/actionWarehouses'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSE>) => {
    warehouseApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSE_ACTION_TYPES.FETCH_ALL_WAREHOUSE,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchWarehouse =
  () => (useAuthDispatch: Dispatch<ACTION_WAREHOUSE>) => {
    warehouseApi()
      .fetchWarehouse()
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSE_ACTION_TYPES.FETCH_WAREHOUSE,
          payload: response.data,
        })
      })
  }

export const create =
  (data: WAREHOUSE_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSE>) => {
    warehouseApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSE_ACTION_TYPES.CREATE_WAREHOUSE,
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
  (id: any, data: WAREHOUSE_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSE>) => {
    warehouseApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSE_ACTION_TYPES.UPDATE_WAREHOUSE,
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
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSE>) => {
    warehouseApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSE_ACTION_TYPES.DELETE_WAREHOUSE,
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
