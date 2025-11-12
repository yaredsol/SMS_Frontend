import {
  ACTION_SELS_ON_CONSIGNMENT,
  SELS_ON_CONSIGNMENT_STATE,
} from '../actions/actionSalesConRet'
import { SELS_ON_CONSIGNMENT_ACTION_TYPES } from '../actiontypes'

const initialState = {
  salesonconsignmentstate: [],
  salesonconsignmenttrashstate: [],
  salesonconsignmentnamestate: [],
  salesonconsignmentliststate: [], // Array of active SELS_ON_CONSIGNMENTs.
  salesonconsignmentlisttrashstate: [], // Array of trashed SELS_ON_CONSIGNMENTs.
  salesonconsignmentlistnamestate: [], // Array of SELS_ON_CONSIGNMENT names.
  loading: false,
  total: 0,
}

export const SELS_ON_CONSIGNMENT_REDUCER = (
  state: SELS_ON_CONSIGNMENT_STATE = initialState,
  action: ACTION_SELS_ON_CONSIGNMENT
) => {
  switch (action.type) {
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.CREATE_SELS_ON_CONSIGNMENT:
      return {
        ...state,
        salesonconsignmentstate: [
          ...state.salesonconsignmentstate,
          action.payload,
        ],
      }

    case SELS_ON_CONSIGNMENT_ACTION_TYPES.UPDATE_SELS_ON_CONSIGNMENT:
      return {
        ...state,
        salesonconsignmentstate: state.salesonconsignmentstate.map(
          (SELS_ON_CONSIGNMENT) => {
            //@ts-expect-error
            return SELS_ON_CONSIGNMENT.id == action.payload[1].id
              ? action.payload[1]
              : SELS_ON_CONSIGNMENT
          }
        ),
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.DELETE_SELS_ON_CONSIGNMENT:
      return {
        ...state,
        salesonconsignmentstate: state.salesonconsignmentstate.filter(
          (
            SELS_ON_CONSIGNMENT //@ts-ignore
          ) => SELS_ON_CONSIGNMENT.id != action.payload
        ),
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_ALL_SELS_ON_CONSIGNMENT:
      return {
        ...state,
        salesonconsignmentstate: action.payload[0],
        total: action.payload[1],
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.CREATE_SELS_ON_CONSIGNMENTLIST:
      return {
        ...state,
        salesonconsignmentliststate: [
          ...state.salesonconsignmentliststate,
          action.payload,
        ],
      }

    case SELS_ON_CONSIGNMENT_ACTION_TYPES.UPDATE_SELS_ON_CONSIGNMENTLIST:
      return {
        ...state,
        salesonconsignmentliststate: state.salesonconsignmentliststate.map(
          (SELS_ON_CONSIGNMENTLIST) => {
            //@ts-expect-error
            return SELS_ON_CONSIGNMENTLIST.id == action.payload[1].id
              ? action.payload[1]
              : SELS_ON_CONSIGNMENTLIST
          }
        ),
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.DELETE_SELS_ON_CONSIGNMENTLIST:
      return {
        ...state,
        salesonconsignmentliststate: state.salesonconsignmentliststate.filter(
          (
            SELS_ON_CONSIGNMENTLIST //@ts-ignore
          ) => SELS_ON_CONSIGNMENTLIST.id != action.payload
        ),
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_ALL_SELS_ON_CONSIGNMENTLIST:
      return {
        ...state,
        salesonconsignmentliststate: action.payload[0],
        total: action.payload[1],
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_TRASH_SELS_ON_CONSIGNMENTLISTS:
      return {
        ...state,
        salesonconsignmentlisttrashstate: action.payload[0],
        total: action.payload[1],
      }
    case SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_SELS_ON_CONSIGNMENTLIST:
      return {
        ...state,
        salesonconsignmentlistnamestate: action.payload,
      }

    default:
      return state
  }
}
