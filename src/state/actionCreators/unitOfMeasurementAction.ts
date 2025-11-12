import { unitOfMeasurementApi } from './Api'
import { Dispatch } from 'redux'
import { UNITOFMEASURMENT_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_UNITOFMEASURMENT,
  UNITOFMEASURMENT_STATE,
} from '../actions/actionUnitOfMeasurement'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.FETCH_ALL_UNITOFMEASURMENT,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchTrashUnitOfMeasurement =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .fetchTrashUnitOfMeasurement(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.FETCH_TRASH_UNITOFMEASURMENTS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message)
      })
  }

export const fetchUnitOfMeasurement =
  () => (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .fetchUnitOfMeasurement()
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.FETCH_UNITOFMEASURMENT,
          payload: response.data,
        })
      })
  }

export const create =
  (data: UNITOFMEASURMENT_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.CREATE_UNITOFMEASURMENT,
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
  (id: any, data: UNITOFMEASURMENT_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.UPDATE_UNITOFMEASURMENT,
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
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.DELETE_UNITOFMEASURMENT,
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
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.MULTISOFT_DELETE_UNITOFMEASURMENT,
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
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.MULTIHARD_DELETE_UNITOFMEASURMENT,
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
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.MULTI_RECOVER_UNITOFMEASURMENT,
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
  (useAuthDispatch: Dispatch<ACTION_UNITOFMEASURMENT>) => {
    unitOfMeasurementApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: UNITOFMEASURMENT_ACTION_TYPES.SINGLE_RECOVER_UNITOFMEASURMENT,
          payload: [id],
        })
        onRecoverySuccess()
      })
      .catch((err) => {
        return onRecoveryError(err.response.data.message)
      })
  }
