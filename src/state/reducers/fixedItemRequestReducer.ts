import {
  ACTION_FIXED_ITEM_REQUEST,
  FIXED_ITEM_REQUEST_STATE,
} from '../actions/actionFixedItemRequest'
import { FIXED_ITEM_REQUEST_ACTION_TYPES } from '../actiontypes'

const initialState = {
  fixeditemrequeststate: [],
  fixeditemrequestnamestate: [],
  fixeditemrequestitemsstate: [],
  fixeditemrequestitemsnamestate: [],
  loading: false,
  total: 0,
}

export const FIXED_ITEM_REQUEST_REDUCER = (
  state: FIXED_ITEM_REQUEST_STATE = initialState,
  action: ACTION_FIXED_ITEM_REQUEST
) => {
  switch (action.type) {
    case FIXED_ITEM_REQUEST_ACTION_TYPES.CREATE_FIXED_ITEM_REQUEST:
      return {
        ...state,
        fixeditemrequeststate: [...state.fixeditemrequeststate, action.payload],
      }

    case FIXED_ITEM_REQUEST_ACTION_TYPES.UPDATE_FIXED_ITEM_REQUEST:
      return {
        ...state,
        fixeditemrequeststate: state.fixeditemrequeststate.map(
          (FIXED_ITEM_REQUEST) => {
            //@ts-expect-error
            return FIXED_ITEM_REQUEST.id == action.payload[1].id
              ? action.payload[1]
              : FIXED_ITEM_REQUEST
          }
        ),
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.DELETE_FIXED_ITEM_REQUEST:
      return {
        ...state,
        fixeditemrequeststate: state.fixeditemrequeststate.filter(
          (
            FIXED_ITEM_REQUEST //@ts-ignore
          ) => FIXED_ITEM_REQUEST.id != action.payload
        ),
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_ALL_FIXED_ITEM_REQUEST:
      return {
        ...state,
        fixeditemrequeststate: action.payload[0],
        total: action.payload[1],
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_FIXED_ITEM_REQUEST:
      return {
        ...state,
        fixeditemrequestnamestate: action.payload,
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.CREATE_FIXED_ITEM_REQUEST_ITEMS:
      return {
        ...state,
        fixeditemrequestitemsstate: [
          ...state.fixeditemrequestitemsstate,
          action.payload,
        ],
      }

    case FIXED_ITEM_REQUEST_ACTION_TYPES.UPDATE_FIXED_ITEM_REQUEST_ITEMS:
      return {
        ...state,
        fixeditemrequestitemsstate: state.fixeditemrequestitemsstate.map(
          (FIXED_ITEM_REQUEST) => {
            //@ts-expect-error
            return FIXED_ITEM_REQUEST.id == action.payload[1].id
              ? action.payload[1]
              : FIXED_ITEM_REQUEST
          }
        ),
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.DELETE_FIXED_ITEM_REQUEST_ITEMS:
      return {
        ...state,
        fixeditemrequestitemsstate: state.fixeditemrequestitemsstate.filter(
          (
            FIXED_ITEM_REQUEST //@ts-ignore
          ) => FIXED_ITEM_REQUEST.id != action.payload
        ),
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_ALL_FIXED_ITEM_REQUEST_ITEMS:
      return {
        ...state,
        fixeditemrequestitemsstate: action.payload[0],
        total: action.payload[1],
      }
    case FIXED_ITEM_REQUEST_ACTION_TYPES.FETCH_FIXED_ITEM_REQUEST_ITEMS:
      return {
        ...state,
        fixeditemrequestitemsnamestate: action.payload,
      }
    default:
      return state
  }
}
