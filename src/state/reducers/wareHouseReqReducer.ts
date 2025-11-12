import {
  ACTION_WAREHOUSEREQ,
  WAREHOUSEREQ_STATE,
} from '../actions/actionWareHouseReq'
import { WAREHOUSEREQ_ACTION_TYPES } from '../actiontypes'

const initialState = {
  warehousereqstate: [],
  warehousereqnamestate: [],
  warehousereqitemstate: [],
  warehousereqprojectstate: [],
  warehousereqconsignorstate: [],
  warehousereqfixeditemstate: [],
  loading: false,
  total: 0,
}

export const WAREHOUSEREQ_REDUCER = (
  state: WAREHOUSEREQ_STATE = initialState,
  action: ACTION_WAREHOUSEREQ
) => {
  switch (action.type) {
    case WAREHOUSEREQ_ACTION_TYPES.CREATE_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqstate: [...state.warehousereqstate, action.payload],
      }

    case WAREHOUSEREQ_ACTION_TYPES.UPDATE_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqstate: state.warehousereqstate.map((WAREHOUSEREQ) => {
          //@ts-expect-error
          return WAREHOUSEREQ.id == action.payload[1].id
            ? action.payload[1]
            : WAREHOUSEREQ
        }),
      }
    case WAREHOUSEREQ_ACTION_TYPES.DELETE_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqstate: state.warehousereqstate.filter(
          (
            WAREHOUSEREQ //@ts-ignore
          ) => WAREHOUSEREQ.id != action.payload
        ),
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_ITEMS:
      return {
        ...state,
        warehousereqitemstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqnamestate: action.payload,
      }

    case WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_PROJECT:
      return {
        ...state,
        warehousereqprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_CONSIGNOR:
      return {
        ...state,
        warehousereqconsignorstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_ALL_WAREHOUSEREQ_FIXED_ITEMS:
      return {
        ...state,
        warehousereqfixeditemstate: action.payload[0],
        total: action.payload[1],
      }

    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_PROJECT_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_CONSIGNOR_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqconsignorstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_FIXED_ITEMS_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqfixeditemstate: action.payload[0],
        total: action.payload[1],
      }
    
     case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_PROJECT_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_CONSIGNOR_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqconsignorstate: action.payload[0],
        total: action.payload[1],
      }
    case WAREHOUSEREQ_ACTION_TYPES.FETCH_APPROVED_FIXED_ITEMS_WAREHOUSEREQ:
      return {
        ...state,
        warehousereqfixeditemstate: action.payload[0],
        total: action.payload[1],
      }
    default:
      return state
  }
}
