import { departmentApi } from './Api'
import { Dispatch } from 'redux'
import { DEPARTMENT_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_DEPARTMENT,
  DEPARTMENT_STATE,
} from '../actions/actionDepartment'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.FETCH_ALL_DEPARTMENT,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchTrashDepartment =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .fetchTrashDepartment(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.FETCH_TRASH_DEPARTMENTS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message)
      })
  }

export const fetchDepartment =
  () => (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .fetchDepartment()
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.FETCH_DEPARTMENT,
          payload: response.data,
        })
      })
  }

export const create =
  (data: DEPARTMENT_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.CREATE_DEPARTMENT,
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
  (id: any, data: DEPARTMENT_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.UPDATE_DEPARTMENT,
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
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.DELETE_DEPARTMENT,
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

export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.MULTISOFT_DELETE_DEPARTMENT,
          payload: [id],
        })
        onDeleteSuccess()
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

export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.MULTIHARD_DELETE_DEPARTMENT,
          payload: [id],
        })
        onDeleteSuccess()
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

export const multiRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.MULTI_RECOVER_DEPARTMENT,
          payload: [id],
        })
        onRecoverySuccess()
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message)
      })
  }
export const singleRecovery =
  (id: any, onRecoverySuccess: any, onRecoveryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DEPARTMENT>) => {
    departmentApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: DEPARTMENT_ACTION_TYPES.SINGLE_RECOVER_DEPARTMENT,
          payload: [id],
        })
        onRecoverySuccess()
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message)
      })
  }
