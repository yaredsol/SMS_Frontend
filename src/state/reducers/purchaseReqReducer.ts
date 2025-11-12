import {
  ACTION_PURCHASEREQ,
  PURCHASEREQ_STATE,
} from '../actions/actionPurchaseReq'
import { PURCHASEREQ_ACTION_TYPES } from '../actiontypes'

const initialState = {
  purchasereqstate: [],
  purchasereqnamestate: [],
  purchasereqliststate: [],
  purchasereqlistnamestate: [],
  loading: false,
  total: 0,
}

export const PURCHASEREQ_REDUCER = (
  state: PURCHASEREQ_STATE = initialState,
  action: ACTION_PURCHASEREQ
) => {
  switch (action.type) {
    case PURCHASEREQ_ACTION_TYPES.CREATE_PURCHASEREQ:
      return {
        ...state,
        purchasereqstate: [...state.purchasereqstate, action.payload],
      }

    case PURCHASEREQ_ACTION_TYPES.UPDATE_PURCHASEREQ:
      return {
        ...state,
        purchasereqstate: state.purchasereqstate.map((PURCHASEREQ) => {
          //@ts-expect-error
          return PURCHASEREQ.id == action.payload[1].id
            ? action.payload[1]
            : PURCHASEREQ
        }),
      }
    case PURCHASEREQ_ACTION_TYPES.DELETE_PURCHASEREQ:
      return {
        ...state,
        purchasereqstate: state.purchasereqstate.filter(
          (
            PURCHASEREQ //@ts-ignore
          ) => PURCHASEREQ.id != action.payload
        ),
      }
    case PURCHASEREQ_ACTION_TYPES.FETCH_ALL_PURCHASEREQ:
      return {
        ...state,
        purchasereqstate: action.payload[0],
        total: action.payload[1],
      }
    case PURCHASEREQ_ACTION_TYPES.FETCH_PURCHASEREQ:
      return {
        ...state,
        purchasereqnamestate: action.payload,
      }


      case PURCHASEREQ_ACTION_TYPES.CREATE_PURCHASEREQLIST:
        return {
          ...state,
          purchasereqliststate: [...state.purchasereqliststate, action.payload],
        }
  
      case PURCHASEREQ_ACTION_TYPES.UPDATE_PURCHASEREQLIST:
        return {
          ...state,
          purchasereqliststate: state.purchasereqliststate.map((PURCHASEREQLIST) => {
            //@ts-expect-error
            return PURCHASEREQLIST.id == action.payload[1].id
              ? action.payload[1]
              : PURCHASEREQLIST
          }),
        }
      case PURCHASEREQ_ACTION_TYPES.DELETE_PURCHASEREQLIST:
        return {
          ...state,
          purchasereqliststate: state.purchasereqliststate.filter(
            (
              PURCHASEREQLIST //@ts-ignore
            ) => PURCHASEREQLIST.id != action.payload
          ),
        }
      case PURCHASEREQ_ACTION_TYPES.FETCH_ALL_PURCHASEREQLIST:
        return {
          ...state,
          purchasereqliststate: action.payload[0],
          total: action.payload[1],
        }
    
      case PURCHASEREQ_ACTION_TYPES.FETCH_PURCHASEREQLIST:
        return {
          ...state,
          purchasereqlistnamestate: action.payload,
        }
  
    default:
      return state
  }
}
