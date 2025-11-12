import { SUPPLIER_ACTION_TYPES } from '../actiontypes'

export interface SUPPLIER_STATE {
  loading?: boolean
  supplierstate: SUPPLIER[]
  suppliernamestate: SUPPLIER[]
}

export interface SUPPLIER {
  id: number
  name: string
  address: string
  email: string
  supplierRepresentative: string
  representativeEmail: string
  representativePhone: any
  logo: any
  website: any
}

interface CREATE_SUPPLIER_ACTION {
  type: SUPPLIER_ACTION_TYPES.CREATE_SUPPLIER
  payload: SUPPLIER_STATE[]
}

interface UPDATE_SUPPLIER_ACTION {
  type: SUPPLIER_ACTION_TYPES.UPDATE_SUPPLIER
  payload: SUPPLIER_STATE[]
}

interface DELETE_SUPPLIER_ACTION {
  type: SUPPLIER_ACTION_TYPES.DELETE_SUPPLIER
  payload?: SUPPLIER_STATE[]
}

interface FETCH_ALL_SUPPLIER_ACTION {
  type: SUPPLIER_ACTION_TYPES.FETCH_ALL_SUPPLIER
  payload: SUPPLIER_STATE[]
}

interface FETCH_SUPPLIER_ACTION {
  type: SUPPLIER_ACTION_TYPES.FETCH_SUPPLIER
  payload: SUPPLIER_STATE[]
}

export type ACTION_SUPPLIER =
  | CREATE_SUPPLIER_ACTION
  | UPDATE_SUPPLIER_ACTION
  | DELETE_SUPPLIER_ACTION
  | FETCH_ALL_SUPPLIER_ACTION
  | FETCH_SUPPLIER_ACTION
