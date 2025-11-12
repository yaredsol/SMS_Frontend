import { permissionCatagoryApi } from './Api'
import { Dispatch } from 'redux'
import { PERMISSIONCATEGORY_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_PERMISSIONCATEGORY,
  PERMISSIONCATEGORY_STATE,
} from '../actions/actionPermissionCategory'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSIONCATEGORY>) => {
    permissionCatagoryApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERMISSIONCATEGORY_ACTION_TYPES.FETCH_ALL_PERMISSIONCATEGORY,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.message)
      })
  }

export const fetchPermissionCatogoryName =
  () => (useAuthDispatch: Dispatch<ACTION_PERMISSIONCATEGORY>) => {
    permissionCatagoryApi()
      .fetchPermissionCatagory()
      .then((response) => {
        useAuthDispatch({
          type: PERMISSIONCATEGORY_ACTION_TYPES.FETCH_PERMISSIONCATEGORY,
          payload: response.data,
        })
      })
  }

export const create =
  (data: PERMISSIONCATEGORY_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSIONCATEGORY>) => {
    permissionCatagoryApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSIONCATEGORY_ACTION_TYPES.CREATE_PERMISSIONCATEGORY,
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
    data: PERMISSIONCATEGORY_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSIONCATEGORY>) => {
    permissionCatagoryApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSIONCATEGORY_ACTION_TYPES.UPDATE_PERMISSIONCATEGORY,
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
  (id: any, onSuccess: any, onDeleteerror: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSIONCATEGORY>) => {
    permissionCatagoryApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSIONCATEGORY_ACTION_TYPES.DELETE_PERMISSIONCATEGORY,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteerror(err.message)
      })
  }
