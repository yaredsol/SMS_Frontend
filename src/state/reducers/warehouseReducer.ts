import {
  ACTION_WAREHOUSE,
  WAREHOUSE_STATE,
} from '../actions/actionWarehouses'
import { WAREHOUSE_ACTION_TYPES } from '../actiontypes'

const initialState = {
  warehousestate: [],
  warehousenamestate: [],
  loading: false,
  total: 0,
}

export const WAREHOUSE_REDUCER = (
  state: WAREHOUSE_STATE = initialState,
  action: ACTION_WAREHOUSE
) => {
  switch (action.type) {
    case WAREHOUSE_ACTION_TYPES.CREATE_WAREHOUSE:
      return {
        ...state,
        warehousestate: [...state.warehousestate, action.payload],
      }

    case WAREHOUSE_ACTION_TYPES.UPDATE_WAREHOUSE:
      return {
        ...state,
        warehousestate: state.warehousestate.map((WAREHOUSE) => {
          //@ts-expect-error
          return WAREHOUSE.id == action.payload[1].id
            ? action.payload[1]
            : WAREHOUSE
        }),
      }
    case WAREHOUSE_ACTION_TYPES.DELETE_WAREHOUSE:
      return {
        ...state,
        warehousestate: state.warehousestate.filter(
          (
            WAREHOUSE //@ts-ignore
          ) => WAREHOUSE.id != action.payload
        ),
      }
    case WAREHOUSE_ACTION_TYPES.FETCH_ALL_WAREHOUSE:
      return {
        ...state,
        warehousestate: action.payload[0],
        total: action.payload[1],
      }
   
    case WAREHOUSE_ACTION_TYPES.FETCH_WAREHOUSE:
      return {
        ...state,
        warehousenamestate: action.payload,
      }
    default:
      return state
  }
}
