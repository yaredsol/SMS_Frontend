import { ACTION_CONSIGNOR, CONSIGNOR_STATE } from '../actions/actionConsignor'
import { CONSIGNOR_ACTION_TYPES } from '../actiontypes'

const initialState = {
  consignorstate: [],
  consignornamestate: [],
  loading: false,
  total: 0,
}

export const CONSIGNOR_REDUCER = (
  state: CONSIGNOR_STATE = initialState,
  action: ACTION_CONSIGNOR
) => {
  switch (action.type) {
    case CONSIGNOR_ACTION_TYPES.CREATE_CONSIGNOR:
      return {
        ...state,
        consignorstate: [...state.consignorstate, action.payload],
      }

    case CONSIGNOR_ACTION_TYPES.UPDATE_CONSIGNOR:
      return {
        ...state,
        consignorstate: state.consignorstate.map((CONSIGNOR) => {
          //@ts-expect-error
          return CONSIGNOR.id == action.payload[1].id
            ? action.payload[1]
            : CONSIGNOR
        }),
      }
    case CONSIGNOR_ACTION_TYPES.DELETE_CONSIGNOR:
      return {
        ...state,
        consignorstate: state.consignorstate.filter(
          (
            CONSIGNOR //@ts-ignore
          ) => CONSIGNOR.id != action.payload
        ),
      }
    case CONSIGNOR_ACTION_TYPES.FETCH_ALL_CONSIGNOR:
      return {
        ...state,
        consignorstate: action.payload[0],
        total: action.payload[1],
      }

    case CONSIGNOR_ACTION_TYPES.FETCH_CONSIGNOR:
      return {
        ...state,
        consignornamestate: action.payload,
      }
    default:
      return state
  }
}
