import {
  ACTION_STORE_RETURN_VOUCHER,
  STORE_RETURN_VOUCHER_STATE,
} from '../actions/actionStoreRetVoc'
import { STORE_RETURN_VOUCHER_ACTION_TYPES } from '../actiontypes'

const initialState = {
  storereturnvoucherstate: [],
  storereturnvouchertrashstate: [],
  storereturnvouchernamestate: [],
  storereturnvoucherliststate: [], // Array of active STORE_RETURN_VOUCHERs.
  storereturnvoucherlisttrashstate: [], // Array of trashed STORE_RETURN_VOUCHERs.
  storereturnvoucherlistnamestate: [], // Array of STORE_RETURN_VOUCHER names.
  storereturnprojectstate: [],
  storereturnitemstate: [],
  storereturnconsignerstate: [],
  loading: false,
  total: 0,
}

export const STORE_RETURN_VOUCHER_REDUCER = (
  state: STORE_RETURN_VOUCHER_STATE = initialState,
  action: ACTION_STORE_RETURN_VOUCHER
) => {
  switch (action.type) {
    case STORE_RETURN_VOUCHER_ACTION_TYPES.CREATE_STORE_RETURN_VOUCHER:
      return {
        ...state,
        storereturnvoucherstate: [
          ...state.storereturnvoucherstate,
          action.payload,
        ],
      }

    case STORE_RETURN_VOUCHER_ACTION_TYPES.UPDATE_STORE_RETURN_VOUCHER:
      return {
        ...state,
        storereturnvoucherstate: state.storereturnvoucherstate.map(
          (STORE_RETURN_VOUCHER) => {
            //@ts-expect-error
            return STORE_RETURN_VOUCHER.id == action.payload[1].id
              ? action.payload[1]
              : STORE_RETURN_VOUCHER
          }
        ),
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.DELETE_STORE_RETURN_VOUCHER:
      return {
        ...state,
        storereturnvoucherstate: state.storereturnvoucherstate.filter(
          (
            STORE_RETURN_VOUCHER //@ts-ignore
          ) => STORE_RETURN_VOUCHER.id != action.payload
        ),
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHER:
      return {
        ...state,
        storereturnvoucherstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.CREATE_STORE_RETURN_VOUCHERLIST:
      return {
        ...state,
        storereturnvoucherliststate: [
          ...state.storereturnvoucherliststate,
          action.payload,
        ],
      }

    case STORE_RETURN_VOUCHER_ACTION_TYPES.UPDATE_STORE_RETURN_VOUCHERLIST:
      return {
        ...state,
        storereturnvoucherliststate: state.storereturnvoucherliststate.map(
          (STORE_RETURN_VOUCHERLIST) => {
            //@ts-expect-error
            return STORE_RETURN_VOUCHERLIST.id == action.payload[1].id
              ? action.payload[1]
              : STORE_RETURN_VOUCHERLIST
          }
        ),
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.DELETE_STORE_RETURN_VOUCHERLIST:
      return {
        ...state,
        storereturnvoucherliststate: state.storereturnvoucherliststate.filter(
          (
            STORE_RETURN_VOUCHERLIST //@ts-ignore
          ) => STORE_RETURN_VOUCHERLIST.id != action.payload
        ),
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHERLIST:
      return {
        ...state,
        storereturnvoucherliststate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_TRASH_STORE_RETURN_VOUCHERLISTS:
      return {
        ...state,
        storereturnvoucherlisttrashstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_STORE_RETURN_VOUCHERLIST:
      return {
        ...state,
        storereturnvoucherlistnamestate: action.payload,
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PROJECT_SRV:
      return {
        ...state,
        storereturnprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PROJECT_APPROVED_SRV:
      return {
        ...state,
        storereturnprojectstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_FIXED_ITEM_SRV:
      return {
        ...state,
        storereturnitemstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_FIXED_ITEM_APPROVED_SRV:
      return {
        ...state,
        storereturnitemstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_COSIGNOR_SRV:
      return {
        ...state,
        storereturnconsignerstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_COSIGNOR_APPROVED_SRV:
      return {
        ...state,
        storereturnconsignerstate: action.payload[0],
        total: action.payload[1],
      }
    case STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PERFORMA_APPROVED_SRV:
      return {
        ...state,
        storereturnvoucherstate: action.payload[0],
        total: action.payload[1],
      }
    default:
      return state
  }
}
