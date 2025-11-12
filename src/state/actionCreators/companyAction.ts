import { companyApi } from './Api'
import { Dispatch } from 'redux'
import { COMPANY_ACTION_TYPES } from '../actiontypes'
import { ACTION_COMPANY, COMPANY_STATE } from '../actions/actionCompany'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.FETCH_ALL_COMPANY,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchTrashCompany =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .fetchTrashCompany(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANYS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message)
      })
  }

export const fetchCompany =
  () => (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .fetchCompany()
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.FETCH_COMPANY,
          payload: response.data,
        })
      })
  }

export const create =
  (data: COMPANY_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.CREATE_COMPANY,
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
  (id: any, data: COMPANY_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.UPDATE_COMPANY,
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
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.DELETE_COMPANY,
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
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.MULTISOFT_DELETE_COMPANY,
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
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.MULTIHARD_DELETE_COMPANY,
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
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.MULTI_RECOVER_COMPANY,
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
  (useAuthDispatch: Dispatch<ACTION_COMPANY>) => {
    companyApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: COMPANY_ACTION_TYPES.SINGLE_RECOVER_COMPANY,
          payload: [id],
        })
        onRecoverySuccess()
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message)
      })
  }
