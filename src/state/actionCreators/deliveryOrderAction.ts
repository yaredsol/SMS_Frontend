import { deliveryOrderApi } from './Api'
import { Dispatch } from 'redux'
import { DELIVERYORDER_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_DELIVERYORDER,
  DELIVERYORDER_STATE,
} from '../actions/actionDeliveryOrder'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchAllFixedItem =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .fetchAllFixedItem(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchAllProject =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .fetchAllProject(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_PROJECT,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchAllConsignor =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .fetchAllConsignor(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_CONSIGNOR,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchDeliveryOrder =
  () => (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .fetchDeliveryOrder()
      .then((response) => {
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.FETCH_DELIVERYORDER,
          payload: response.data,
        })
      })
  }

export const fetchAllDeliveryItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .fetchAllDeliveryItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const create =
  (data: DELIVERYORDER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.CREATE_DELIVERYORDER,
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
  
  export const mergRequest =
  (data: DELIVERYORDER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .mergeRequest(data)
      .then((response) => {
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.CREATE_DELIVERYORDER,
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
  (id: any, data: DELIVERYORDER_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_DELIVERYORDER>) => {
    deliveryOrderApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: DELIVERYORDER_ACTION_TYPES.UPDATE_DELIVERYORDER,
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
