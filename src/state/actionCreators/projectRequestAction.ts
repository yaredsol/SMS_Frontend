import { projectRequestApi } from './Api'
import { Dispatch } from 'redux'
import { PROJECT_REQUEST_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_PROJECT_REQUEST,
  PROJECT_REQUEST_STATE,
} from '../actions/actionProjectRequest'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.FETCH_ALL_PROJECT_REQUEST,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchProjectRequest =
  () => (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .fetchProjectRequest()
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.FETCH_PROJECT_REQUEST,
          payload: response.data,
        })
      })
  }

export const create =
  (data: PROJECT_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.CREATE_PROJECT_REQUEST,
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
  (id: any, data: PROJECT_REQUEST_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.UPDATE_PROJECT_REQUEST,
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
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.DELETE_PROJECT_REQUEST,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }

export const fetchAllProjectRequestItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .fetchAllProjectRequestItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.FETCH_ALL_PROJECT_REQUEST_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchProjectRequestItem =
  () => (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .fetchProjectRequestItem()
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.FETCH_PROJECT_REQUEST_ITEMS,
          payload: response.data,
        })
      })
  }

export const createProjectRequestItem =
  (data: PROJECT_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .createProjectRequestItem(data)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.CREATE_PROJECT_REQUEST_ITEMS,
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

export const updateProjectRequestItem =
  (id: any, data: PROJECT_REQUEST_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .updateProjectRequestItem(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.UPDATE_PROJECT_REQUEST_ITEMS,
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

export const deleteProjectRequestItem =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PROJECT_REQUEST>) => {
    projectRequestApi()
      .deleteProjectRequestItem(id)
      .then((response) => {
        useAuthDispatch({
          type: PROJECT_REQUEST_ACTION_TYPES.DELETE_PROJECT_REQUEST_ITEMS,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }
