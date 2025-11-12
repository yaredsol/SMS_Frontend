import { warehouseReqApi } from './Api'
import { Dispatch } from 'redux'
import { WAREHOUSEREQ_ACTION_TYPES } from '../actiontypes'
import {
  ACTION_WAREHOUSEREQ,
  WAREHOUSEREQ_STATE,
} from '../actions/actionWareHouseReq'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ,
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
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchAllProject(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_PROJECT,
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
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchAllConsignor(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_CONSIGNOR,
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
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchAllFixedItem(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_FIXED_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchApproved =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchApproved(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchApprovedProject =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchApprovedProject(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_PROJECT_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchApprovedConsignor =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchApprovedConsignor(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_CONSIGNOR_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchApprovedFixedItem =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchApprovedFixedItem(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_FIXED_ITEMS_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchFilter =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchFilter(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_FILTER_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchFilterProject =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchFilterProject(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_FILTER_PROJECT_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchFilterConsignor =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchFilterConsignor(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_FILTER_CONSIGNOR_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchFilterFixedItem =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchFilterFixedItem(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_FILTER_FIXED_ITEM_WAREHOUSEREQ,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchWarehouseReq =
  () => (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchWarehouseReq()
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_WAREHOUSEREQ,
          payload: response.data,
        })
      })
  }

export const fetchWarehouseReqItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .fetchWarehouseReqItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const create =
  (data: WAREHOUSEREQ_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.CREATE_WAREHOUSEREQ,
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
  (id: any, data: WAREHOUSEREQ_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.UPDATE_WAREHOUSEREQ,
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
  (useAuthDispatch: Dispatch<ACTION_WAREHOUSEREQ>) => {
    warehouseReqApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: WAREHOUSEREQ_ACTION_TYPES.DELETE_WAREHOUSEREQ,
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
