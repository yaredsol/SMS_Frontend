import { consignerRequestApi } from './Api'
import { Dispatch } from 'redux'
import { CONSIGNER_REQUEST_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_CONSIGNER_REQUEST,
  CONSIGNER_REQUEST_STATE,
} from '../actions/actionConsignerRequest'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.FETCH_ALL_CONSIGNER_REQUEST,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchConsignerRequest =
  () => (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .fetchConsignerRequest()
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.FETCH_CONSIGNER_REQUEST,
          payload: response.data,
        })
      })
  }

export const create =
  (data: CONSIGNER_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.CREATE_CONSIGNER_REQUEST,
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
    data: CONSIGNER_REQUEST_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.UPDATE_CONSIGNER_REQUEST,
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
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.DELETE_CONSIGNER_REQUEST,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }

export const fetchAllConsignerRequestItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .fetchAllConsignerRequestItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.FETCH_ALL_CONSIGNER_REQUEST_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
  export const fetchAllConsignerRequestItemNotSold =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .fetchAllConsignerRequestItemNotSold(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.FETCH_ALL_CONSIGNER_REQUEST_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchConsignerRequestItem =
  () => (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .fetchConsignerRequestItem()
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.FETCH_CONSIGNER_REQUEST_ITEMS,
          payload: response.data,
        })
      })
  }

export const createConsignerRequestItem =
  (data: CONSIGNER_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .createConsignerRequestItem(data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.CREATE_CONSIGNER_REQUEST_ITEMS,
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

export const updateConsignerRequestItem =
  (
    id: any,
    data: CONSIGNER_REQUEST_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .updateConsignerRequestItem(id, data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.UPDATE_CONSIGNER_REQUEST_ITEMS,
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


export const deleteConsignerRequestItem =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .deleteConsignerRequestItem(id)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.DELETE_CONSIGNER_REQUEST_ITEMS,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message)
      })
  }

  export const createConsignorAccessory =
  (data: CONSIGNER_REQUEST_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .createConsignorAccessory(data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.CREATE_CONSIGNER_ACCESSORY,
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
  export const updateConsignorAccessoryItem =
  (id: any, data: CONSIGNER_REQUEST_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONSIGNER_REQUEST>) => {
    consignerRequestApi()
      .updateConsignorAccessoryItem(id, data)
      .then((response) => {
        useAuthDispatch({
          type: CONSIGNER_REQUEST_ACTION_TYPES.UPDATE_CONSIGNER_ACCESSORY,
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