import { CLIENT_ACTION_TYPES } from '../actiontypes'

export interface CLIENT_STATE {
  loading?: boolean
  clientstate: CLIENT[]
  clientnamestate: CLIENT[]
}

export interface CLIENT {
  id: number
  name: string
  address: string
  email: string
  clientRepresentative: string
  representativeEmail: string
  representativePhone: any
  logo: any
  website: any
}

interface CREATE_CLIENT_ACTION {
  type: CLIENT_ACTION_TYPES.CREATE_CLIENT
  payload: CLIENT_STATE[]
}

interface UPDATE_CLIENT_ACTION {
  type: CLIENT_ACTION_TYPES.UPDATE_CLIENT
  payload: CLIENT_STATE[]
}

interface DELETE_CLIENT_ACTION {
  type: CLIENT_ACTION_TYPES.DELETE_CLIENT
  payload?: CLIENT_STATE[]
}

interface FETCH_ALL_CLIENT_ACTION {
  type: CLIENT_ACTION_TYPES.FETCH_ALL_CLIENT
  payload: CLIENT_STATE[]
}

interface FETCH_CLIENT_ACTION {
  type: CLIENT_ACTION_TYPES.FETCH_CLIENT
  payload: CLIENT_STATE[]
}

export type ACTION_CLIENT =
  | CREATE_CLIENT_ACTION
  | UPDATE_CLIENT_ACTION
  | DELETE_CLIENT_ACTION
  | FETCH_ALL_CLIENT_ACTION
  | FETCH_CLIENT_ACTION
