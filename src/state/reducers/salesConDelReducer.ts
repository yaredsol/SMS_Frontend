import {
  ACTION_SALESCONDEL,
  SALESCONDEL_STATE,
} from '../actions/actionSalesConDel'
import { SALESCONDEL_ACTION_TYPES } from '../actiontypes'

const initialState = {
  salescondelstate: [],
  salescondelnamestate: [],
  loading: false,
  total: 0,
}

export const SALESCONDEL_REDUCER = (
  state: SALESCONDEL_STATE = initialState,
  action: ACTION_SALESCONDEL
) => {
  switch (action.type) {
    case SALESCONDEL_ACTION_TYPES.CREATE_SALESCONDEL:
      return {
        ...state,
        salescondelstate: [...state.salescondelstate, action.payload],
      }

    case SALESCONDEL_ACTION_TYPES.UPDATE_SALESCONDEL:
      return {
        ...state,
        salescondelstate: state.salescondelstate.map((SALESCONDEL) => {
          //@ts-expect-error
          return SALESCONDEL.id == action.payload[1].id
            ? action.payload[1]
            : SALESCONDEL
        }),
      }
    case SALESCONDEL_ACTION_TYPES.DELETE_SALESCONDEL:
      return {
        ...state,
        salescondelstate: state.salescondelstate.filter(
          (
            SALESCONDEL //@ts-ignore
          ) => SALESCONDEL.id != action.payload
        ),
      }
    case SALESCONDEL_ACTION_TYPES.FETCH_ALL_SALESCONDEL:
      return {
        ...state,
        salescondelstate: action.payload[0],
        total: action.payload[1],
      }
    case SALESCONDEL_ACTION_TYPES.FETCH_SALESCONDEL:
      return {
        ...state,
        salescondelnamestate: action.payload,
      }
    default:
      return state
  }
}
