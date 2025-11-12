import { clientApi } from './Api'
import { Dispatch } from 'redux'
import { CLIENT_ACTION_TYPES } from '../actiontypes'
import { ACTION_CLIENT, CLIENT_STATE } from '../actions/actionClient'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_CLIENT>) => {
    clientApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: CLIENT_ACTION_TYPES.FETCH_ALL_CLIENT,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchClient = () => (useAuthDispatch: Dispatch<ACTION_CLIENT>) => {
  clientApi()
    .fetchClient()
    .then((response) => {
      useAuthDispatch({
        type: CLIENT_ACTION_TYPES.FETCH_CLIENT,
        payload: response.data,
      })
    })
}

export const create =
  (data: CLIENT_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CLIENT>) => {
    clientApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: CLIENT_ACTION_TYPES.CREATE_CLIENT,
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
  (id: any, data: CLIENT_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CLIENT>) => {
    clientApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: CLIENT_ACTION_TYPES.UPDATE_CLIENT,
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
  (useAuthDispatch: Dispatch<ACTION_CLIENT>) => {
    clientApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: CLIENT_ACTION_TYPES.DELETE_CLIENT,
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
