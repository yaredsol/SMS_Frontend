import {
  ACTION_DELIVERYORDER,
  DELIVERYORDER_STATE,
} from '../actions/actionDeliveryOrder'
import { DELIVERYORDER_ACTION_TYPES } from '../actiontypes'

const initialState = {
  deliveryorderstate: [],
  deliveryordernamestate: [],
  deliveryorderitemstate: [],
  deliveryorderitemnamestate: [],
  deliveryorderfixeditemstate: [],
  deliveryorderprojectstate: [],
  deliveryorderconsignorstate: [],
  loading: false,
  total: 0,
}

export const DELIVERYORDER_REDUCER = (
  state: DELIVERYORDER_STATE = initialState,
  action: ACTION_DELIVERYORDER
) => {
  switch (action.type) {
    case DELIVERYORDER_ACTION_TYPES.CREATE_DELIVERYORDER:
      return {
        ...state,
        deliveryorderstate: [...state.deliveryorderstate, action.payload],
      }
    case DELIVERYORDER_ACTION_TYPES.UPDATE_DELIVERYORDER:
      return {
        ...state,
        deliveryorderstate: state.deliveryorderstate.map((DELIVERYORDER) => {
          //@ts-expect-error
          return DELIVERYORDER.id == action.payload[1].id
            ? action.payload[1]
            : DELIVERYORDER
        }),
      }
    case DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER:
      return {
        ...state,
        deliveryorderstate: action.payload[0],
        total: action.payload[1],
      }
    case DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_FIXED_ITEM:
      return {
        ...state,
        deliveryorderfixeditemstate: action.payload[0],
        total: action.payload[1],
      }
    case DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_PROJECT:
      return {
        ...state,
        deliveryorderprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_CONSIGNOR:
      return {
        ...state,
        deliveryorderconsignorstate: action.payload[0],
        total: action.payload[1],
      }
    case DELIVERYORDER_ACTION_TYPES.FETCH_ALL_DELIVERYORDER_ITEMS:
      return {
        ...state,
        deliveryorderitemstate: action.payload[0],
        total: action.payload[1],
      }
    default:
      return state
  }
}
