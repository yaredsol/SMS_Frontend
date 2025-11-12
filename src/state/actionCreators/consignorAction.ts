import { consignorApi } from './Api'
import { Dispatch } from 'redux'
import { CONSIGNOR_ACTION_TYPES } from '../actiontypes'
import { ACTION_CONSIGNOR, CONSIGNOR_STATE } from '../actions/actionConsignor'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNOR>) => {
    consignorApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: CONSIGNOR_ACTION_TYPES.FETCH_ALL_CONSIGNOR,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchConsignor =
  () => (useAuthDispatch: Dispatch<ACTION_CONSIGNOR>) => {
    consignorApi()
      .fetchConsignor()
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNOR_ACTION_TYPES.FETCH_CONSIGNOR,
          payload: response.data,
        })
      })
  }

export const create =
  (data: CONSIGNOR_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNOR>) => {
    consignorApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNOR_ACTION_TYPES.CREATE_CONSIGNOR,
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
  (id: any, data: CONSIGNOR_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNOR>) => {
    consignorApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNOR_ACTION_TYPES.UPDATE_CONSIGNOR,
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
  (useAuthDispatch: Dispatch<ACTION_CONSIGNOR>) => {
    consignorApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNOR_ACTION_TYPES.DELETE_CONSIGNOR,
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
