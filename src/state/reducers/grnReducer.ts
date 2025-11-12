import {
  ACTION_GRN,
  GRN_STATE,
} from '../actions/actionGRN'
import { GRN_ACTION_TYPES } from '../actiontypes'

const initialState = {
  grnstate: [],
  grntrashstate: [],
  grnnamestate: [],
  grnliststate: [], // Array of active GRNs.
  grnlisttrashstate: [] ,// Array of trashed GRNs.
  grnlistnamestate: [], // Array of GRN names.
  loading: false,
  total: 0,
}

export const GRN_REDUCER = (
  state: GRN_STATE = initialState,
  action: ACTION_GRN
) => {
  switch (action.type) {
    case GRN_ACTION_TYPES.CREATE_GRN:
      return {
        ...state,
        grnstate: [...state.grnstate, action.payload],
      }

    case GRN_ACTION_TYPES.UPDATE_GRN:
      return {
        ...state,
        grnstate: state.grnstate.map((GRN) => {
          //@ts-expect-error
          return GRN.id == action.payload[1].id ? action.payload[1] : GRN
        }),
      }
    case GRN_ACTION_TYPES.DELETE_GRN:
      return {
        ...state,
        grnstate: state.grnstate.filter(
          (
            GRN //@ts-ignore
          ) => GRN.id != action.payload
        ),
      }
    case GRN_ACTION_TYPES.FETCH_ALL_GRN:
      return {
        ...state,
        grnstate: action.payload[0],
        total: action.payload[1],
      }
    case GRN_ACTION_TYPES.CREATE_GRNLIST:
      return {
        ...state,
        grnliststate: [...state.grnliststate, action.payload],
      }

    case GRN_ACTION_TYPES.UPDATE_GRNLIST:
      return {
        ...state,
        grnliststate: state.grnliststate.map((GRNLIST) => {
          //@ts-expect-error
          return GRNLIST.id == action.payload[1].id
            ? action.payload[1]
            : GRNLIST
        }),
      }
    case GRN_ACTION_TYPES.DELETE_GRNLIST:
      return {
        ...state,
        grnliststate: state.grnliststate.filter(
          (
            GRNLIST //@ts-ignore
          ) => GRNLIST.id != action.payload
        ),
      }
    case GRN_ACTION_TYPES.FETCH_ALL_GRNLIST:
      return {
        ...state,
        grnliststate: action.payload[0],
        total: action.payload[1],
      }
    case GRN_ACTION_TYPES.FETCH_TRASH_GRNLISTS:
      return {
        ...state,
        grnlisttrashstate: action.payload[0],
        total: action.payload[1],
      }
    case GRN_ACTION_TYPES.FETCH_GRNLIST:
      return {
        ...state,
        grnlistnamestate: action.payload,
      }

    default:
      return state
  }
}
