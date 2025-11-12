import { salesConDelApi } from './Api'
import { Dispatch } from 'redux'
import { SALESCONDEL_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_SALESCONDEL,
  SALESCONDEL_STATE,
} from '../actions/actionSalesConDel'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_SALESCONDEL>) => {
    salesConDelApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: SALESCONDEL_ACTION_TYPES.FETCH_ALL_SALESCONDEL,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchSalesConDel =
  () => (useAuthDispatch: Dispatch<ACTION_SALESCONDEL>) => {
    salesConDelApi()
      .fetchSalesConDel()
      .then((response) => {
        useAuthDispatch({
          type: SALESCONDEL_ACTION_TYPES.FETCH_SALESCONDEL,
          payload: response.data,
        })
      })
  }

export const create =
  (data: SALESCONDEL_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SALESCONDEL>) => {
    salesConDelApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: SALESCONDEL_ACTION_TYPES.CREATE_SALESCONDEL,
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
  (id: any, data: SALESCONDEL_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_SALESCONDEL>) => {
    salesConDelApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: SALESCONDEL_ACTION_TYPES.UPDATE_SALESCONDEL,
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
  (useAuthDispatch: Dispatch<ACTION_SALESCONDEL>) => {
    salesConDelApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: SALESCONDEL_ACTION_TYPES.DELETE_SALESCONDEL,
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
