import {
  ACTION_STOREISSUEVOC,
  STOREISSUEVOC_STATE,
} from '../actions/actionStoreIssueVoc'
import { STOREISSUEVOC_ACTION_TYPES } from '../actiontypes'

const initialState = {
  storeissuevocstate: [],
  storeissuevocnamestate: [],
  storeissuevocitemstate: [],
  storeissueprojectstate: [],
  storeissueitemstate: [],
  storeissueconsignerstate: [],
  loading: false,
  total: 0,
}

export const STOREISSUEVOC_REDUCER = (
  state: STOREISSUEVOC_STATE = initialState,
  action: ACTION_STOREISSUEVOC
) => {
  switch (action.type) {
    case STOREISSUEVOC_ACTION_TYPES.CREATE_STOREISSUEVOC:
      return {
        ...state,
        storeissuevocstate: [...state.storeissuevocstate, action.payload],
      }

    case STOREISSUEVOC_ACTION_TYPES.UPDATE_STOREISSUEVOC:
      return {
        ...state,
        storeissuevocstate: state.storeissuevocstate.map((STOREISSUEVOC) => {
          //@ts-expect-error
          return STOREISSUEVOC.id == action.payload[1].id
            ? action.payload[1]
            : STOREISSUEVOC
        }),
      }
    case STOREISSUEVOC_ACTION_TYPES.DELETE_STOREISSUEVOC:
      return {
        ...state,
        storeissuevocstate: state.storeissuevocstate.filter(
          (
            STOREISSUEVOC //@ts-ignore
          ) => STOREISSUEVOC.id != action.payload
        ),
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC:
      return {
        ...state,
        storeissuevocstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_ALL_STOREISSUEVOC_ITEMS:
      return {
        ...state,
        storeissuevocitemstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_STOREISSUEVOC:
      return {
        ...state,
        storeissuevocnamestate: action.payload,
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_PROJECT_SIV:
      return {
        ...state,
        storeissueprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_PROJECT_APPROVED_SIV:
      return {
        ...state,
        storeissueprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_FIXED_ITEM_SIV:
      return {
        ...state,
        storeissueitemstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_FIXED_ITEM_APPROVED_SIV:
      return {
        ...state,
        storeissueitemstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_COSIGNOR_SIV:
      return {
        ...state,
        storeissueconsignerstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_COSIGNOR_APPROVED_SIV:
      return {
        ...state,
        storeissueconsignerstate: action.payload[0],
        total: action.payload[1],
      }
    case STOREISSUEVOC_ACTION_TYPES.FETCH_PERFORMA_APPROVED_SIV:
      return {
        ...state,
        storeissuevoucherstate: action.payload[0],
        total: action.payload[1],
      }
    default:
      return state
  }
}
