import { projectItemsApi } from './Api'
import { Dispatch } from 'redux'
import { PROJECT_ITEMS_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_PROJECT_ITEMS,
  PROJECT_ITEMS_STATE,
} from '../actions/actionProjectItems'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_ITEMS>) => {
    projectItemsApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PROJECT_ITEMS_ACTION_TYPES.FETCH_ALL_PROJECT_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
  
export const fetchNotDelivered =
(onSuccess: any, onFetchAllError: any, request: any) =>
(useAuthDispatch: Dispatch<ACTION_PROJECT_ITEMS>) => {
  projectItemsApi()
    .fetchNotDelivered(request)
    .then((response) => {
      const data = response.data
      useAuthDispatch({
        type: PROJECT_ITEMS_ACTION_TYPES.FETCH_ALL_PROJECT_ITEMS,
        payload: [data],
      })
      onSuccess()
    })
    .catch((err) => {
      return onFetchAllError(err.response.data.message)
    })
}
export const fetchProjectItem =
  () => (useAuthDispatch: Dispatch<ACTION_PROJECT_ITEMS>) => {
    projectItemsApi()
      .fetchProjectItem()
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ITEMS_ACTION_TYPES.FETCH_PROJECT_ITEMS,
          payload: response.data,
        })
      })
  }

export const create =
  (data: PROJECT_ITEMS_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_ITEMS>) => {
    projectItemsApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ITEMS_ACTION_TYPES.CREATE_PROJECT_ITEMS,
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
  (id: any, data: PROJECT_ITEMS_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_ITEMS>) => {
    projectItemsApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ITEMS_ACTION_TYPES.UPDATE_PROJECT_ITEMS,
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
  (useAuthDispatch: Dispatch<ACTION_PROJECT_ITEMS>) => {
    projectItemsApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_ITEMS_ACTION_TYPES.DELETE_PROJECT_ITEMS,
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
