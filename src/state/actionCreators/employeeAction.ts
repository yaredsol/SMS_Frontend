import { employeeApi, userAccountApi } from './Api'
import { Dispatch } from 'redux'
import { EMPLOYEE_ACTION_TYPES } from '../actiontypes'
import { ACTION_EMPLOYEE, EMPLOYEE_STATE } from '../actions/actionEmployee'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.FETCH_ALL_EMPLOYEE,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchTrashEmployee =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .fetchTrashEmployee(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEES,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message)
      })
  }

export const fetchEmployeeName =
  () => (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .fetchEmployee()
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.FETCH_EMPLOYEE,
          payload: response.data,
        })
      })
  }
  export const fetchEmployeewithDepartment =
  () => (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .fetchEmployeeWithDepartmentId()
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.FETCH_EMPLOYEE,
          payload: response.data,
        })
      })
  }

export const create =
  (data: EMPLOYEE_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.CREATE_EMPLOYEE,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err) => {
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
  (id: any, data: EMPLOYEE_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE,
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
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.DELETE_EMPLOYEE,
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
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.MULTISOFT_DELETE_EMPLOYEE,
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
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.MULTIHARD_DELETE_EMPLOYEE,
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
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.MULTI_RECOVER_EMPLOYEE,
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
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    employeeApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.SINGLE_RECOVER_EMPLOYEE,
          payload: [id],
        })
        onRecoverySuccess()
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message)
      })
  }

export const updateEmployeeResetPassword =
  (data: any, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_EMPLOYEE>) => {
    userAccountApi()
      .updateResetPassword(data)
      .then((response) => {
        useAuthDispatch({
          type: EMPLOYEE_ACTION_TYPES.CREATE_EMPLOYEE,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }
