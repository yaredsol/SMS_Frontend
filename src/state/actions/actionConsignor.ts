import { CONSIGNOR_ACTION_TYPES } from '../actiontypes'

export interface CONSIGNOR_STATE {
  loading?: boolean
  consignorstate: CONSIGNOR[]
  consignornamestate: CONSIGNOR[]
}

export interface CONSIGNOR {
  id: number
  name: string
  address: string
  email: string
  consignorRepresentative: string
  representativeEmail: string
  representativePhone: any
  logo: any
  website: any
}

interface CREATE_CONSIGNOR_ACTION {
  type: CONSIGNOR_ACTION_TYPES.CREATE_CONSIGNOR
  payload: CONSIGNOR_STATE[]
}

interface UPDATE_CONSIGNOR_ACTION {
  type: CONSIGNOR_ACTION_TYPES.UPDATE_CONSIGNOR
  payload: CONSIGNOR_STATE[]
}

interface DELETE_CONSIGNOR_ACTION {
  type: CONSIGNOR_ACTION_TYPES.DELETE_CONSIGNOR
  payload?: CONSIGNOR_STATE[]
}

interface FETCH_ALL_CONSIGNOR_ACTION {
  type: CONSIGNOR_ACTION_TYPES.FETCH_ALL_CONSIGNOR
  payload: CONSIGNOR_STATE[]
}

interface FETCH_CONSIGNOR_ACTION {
  type: CONSIGNOR_ACTION_TYPES.FETCH_CONSIGNOR
  payload: CONSIGNOR_STATE[]
}

export type ACTION_CONSIGNOR =
  | CREATE_CONSIGNOR_ACTION
  | UPDATE_CONSIGNOR_ACTION
  | DELETE_CONSIGNOR_ACTION
  | FETCH_ALL_CONSIGNOR_ACTION
  | FETCH_CONSIGNOR_ACTION
