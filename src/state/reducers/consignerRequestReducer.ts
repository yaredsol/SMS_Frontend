import {
  ACTION_CONSIGNER_REQUEST,
  CONSIGNER_REQUEST_STATE,
} from '../actions/actionConsignerRequest'
import { CONSIGNER_REQUEST_ACTION_TYPES } from '../actiontypes'

const initialState = {
  consignerrequeststate: [],
  consignerrequestnamestate: [],
  consignerrequestitemsstate: [],
  consignerrequestitemsnamestate: [],  
  consignerrequestaccessorystate: [],
  loading: false,
  total: 0,
}

export const CONSIGNER_REQUEST_REDUCER = (
  state: CONSIGNER_REQUEST_STATE = initialState,
  action: ACTION_CONSIGNER_REQUEST
) => {
  switch (action.type) {
    case CONSIGNER_REQUEST_ACTION_TYPES.CREATE_CONSIGNER_REQUEST:
      return {
        ...state,
        consignerrequeststate: [...state.consignerrequeststate, action.payload],
      }
   case CONSIGNER_REQUEST_ACTION_TYPES.CREATE_CONSIGNER_ACCESSORY:
        return {
          ...state,
          consignerrequestaccessorystate: [...state.consignerrequestaccessorystate, action.payload],
        }
  case CONSIGNER_REQUEST_ACTION_TYPES.UPDATE_CONSIGNER_ACCESSORY:
        return {
          ...state,
          consignerrequestaccessorystate: state.consignerrequestaccessorystate.map((PERFORMA) => {
            //@ts-expect-error
            return PERFORMA.id == action.payload[1].id
              ? action.payload[1]
              : PERFORMA
          }),
        }
  case CONSIGNER_REQUEST_ACTION_TYPES.DELETE_CONSIGNER_ACCESSORY:
          return {
            ...state,
            consignerrequestaccessorystate: state.consignerrequestaccessorystate.filter(
              (
                PERFORMA //@ts-ignore
              ) => PERFORMA.id != action.payload
            ),
          }
    case CONSIGNER_REQUEST_ACTION_TYPES.FETCH_ALL_CONSIGNER_ACCESSORY:
          return {
            ...state,
            consignerrequestaccessorystate: action.payload[0],
            total: action.payload[1],
          }
    case CONSIGNER_REQUEST_ACTION_TYPES.UPDATE_CONSIGNER_REQUEST:
      return {
        ...state,
        consignerrequeststate: state.consignerrequeststate.map(
          (CONSIGNER_REQUEST) => {
            //@ts-expect-error
            return CONSIGNER_REQUEST.id == action.payload[1].id
              ? action.payload[1]
              : CONSIGNER_REQUEST
          }
        ),
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.DELETE_CONSIGNER_REQUEST:
      return {
        ...state,
        consignerrequeststate: state.consignerrequeststate.filter(
          (
            CONSIGNER_REQUEST //@ts-ignore
          ) => CONSIGNER_REQUEST.id != action.payload
        ),
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.FETCH_ALL_CONSIGNER_REQUEST:
      return {
        ...state,
        consignerrequeststate: action.payload[0],
        total: action.payload[1],
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.FETCH_CONSIGNER_REQUEST:
      return {
        ...state,
        consignerrequestnamestate: action.payload,
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.CREATE_CONSIGNER_REQUEST_ITEMS:
      return {
        ...state,
        consignerrequestitemsstate: [
          ...state.consignerrequestitemsstate,
          action.payload,
        ],
      }

    case CONSIGNER_REQUEST_ACTION_TYPES.UPDATE_CONSIGNER_REQUEST_ITEMS:
      return {
        ...state,
        consignerrequestitemsstate: state.consignerrequestitemsstate.map(
          (CONSIGNER_REQUEST) => {
            //@ts-expect-error
            return CONSIGNER_REQUEST.id == action.payload[1].id
              ? action.payload[1]
              : CONSIGNER_REQUEST
          }
        ),
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.DELETE_CONSIGNER_REQUEST_ITEMS:
      return {
        ...state,
        consignerrequestitemsstate: state.consignerrequestitemsstate.filter(
          (
            CONSIGNER_REQUEST //@ts-ignore
          ) => CONSIGNER_REQUEST.id != action.payload
        ),
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.FETCH_ALL_CONSIGNER_REQUEST_ITEMS:
      return {
        ...state,
        consignerrequestitemsstate: action.payload[0],
        total: action.payload[1],
      }
    case CONSIGNER_REQUEST_ACTION_TYPES.FETCH_CONSIGNER_REQUEST_ITEMS:
      return {
        ...state,
        consignerrequestitemsnamestate: action.payload,
      }
    default:
      return state
  }
}
