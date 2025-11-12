import { WAREHOUSE_ACTION_TYPES } from '../actiontypes'

export interface WAREHOUSE_STATE {
  loading?: boolean
  warehousestate: WAREHOUSE[]
  warehousenamestate: WAREHOUSE[]
}

export interface WAREHOUSE {
  id: number
  name: any
  address: any
  storekeeper: any
  itemCapacity: any
  warehouseItemsAmount: any
}

interface CREATE_WAREHOUSE_ACTION {
  type: WAREHOUSE_ACTION_TYPES.CREATE_WAREHOUSE
  payload: WAREHOUSE_STATE[]
}

interface UPDATE_WAREHOUSE_ACTION {
  type: WAREHOUSE_ACTION_TYPES.UPDATE_WAREHOUSE
  payload: WAREHOUSE_STATE[]
}

interface DELETE_WAREHOUSE_ACTION {
  type: WAREHOUSE_ACTION_TYPES.DELETE_WAREHOUSE
  payload?: WAREHOUSE_STATE[]
}

interface FETCH_ALL_WAREHOUSE_ACTION {
  type: WAREHOUSE_ACTION_TYPES.FETCH_ALL_WAREHOUSE
  payload: WAREHOUSE_STATE[]
}

interface FETCH_WAREHOUSE_ACTION {
  type: WAREHOUSE_ACTION_TYPES.FETCH_WAREHOUSE
  payload: WAREHOUSE_STATE[]
}

export type ACTION_WAREHOUSE =
  | CREATE_WAREHOUSE_ACTION
  | UPDATE_WAREHOUSE_ACTION
  | DELETE_WAREHOUSE_ACTION
  | FETCH_ALL_WAREHOUSE_ACTION
  | FETCH_WAREHOUSE_ACTION
