import {
  ACTION_PURCHASEORDER,
  PURCHASEORDER_STATE,
} from '../actions/actionPurchase'
import { PURCHASEORDER_ACTION_TYPES } from '../actiontypes'

const initialState = {
  purchaseorderstate: [],
  purchaseordernamestate: [],
  loading: false,
  total: 0,
}

export const PURCHASEORDER_REDUCER = (
  state: PURCHASEORDER_STATE = initialState,
  action: ACTION_PURCHASEORDER
) => {
  switch (action.type) {
    case PURCHASEORDER_ACTION_TYPES.CREATE_PURCHASEORDER:
      return {
        ...state,
        purchaseorderstate: [...state.purchaseorderstate, action.payload],
      }

    case PURCHASEORDER_ACTION_TYPES.UPDATE_PURCHASEORDER:
      return {
        ...state,
        purchaseorderstate: state.purchaseorderstate.map((PURCHASEORDER) => {
          //@ts-expect-error
          return PURCHASEORDER.id == action.payload[1].id
            ? action.payload[1]
            : PURCHASEORDER
        }),
      }
    case PURCHASEORDER_ACTION_TYPES.DELETE_PURCHASEORDER:
      return {
        ...state,
        purchaseorderstate: state.purchaseorderstate.filter(
          (
            PURCHASEORDER //@ts-ignore
          ) => PURCHASEORDER.id != action.payload
        ),
      }
    case PURCHASEORDER_ACTION_TYPES.FETCH_ALL_PURCHASEORDER:
      return {
        ...state,
        purchaseorderstate: action.payload[0],
        total: action.payload[1],
      }
    case PURCHASEORDER_ACTION_TYPES.FETCH_PURCHASEORDER:
      return {
        ...state,
        purchaseordernamestate: action.payload,
      }
    default:
      return state
  }
}
