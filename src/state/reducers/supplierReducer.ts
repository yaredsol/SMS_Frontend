import { ACTION_SUPPLIER, SUPPLIER_STATE } from '../actions/actionSupplier'
import { SUPPLIER_ACTION_TYPES } from '../actiontypes'

const initialState = {
  supplierstate: [],
  suppliernamestate: [],
  loading: false,
  total: 0,
}

export const SUPPLIER_REDUCER = (
  state: SUPPLIER_STATE = initialState,
  action: ACTION_SUPPLIER
) => {
  switch (action.type) {
    case SUPPLIER_ACTION_TYPES.CREATE_SUPPLIER:
      return {
        ...state,
        supplierstate: [...state.supplierstate, action.payload],
      }

    case SUPPLIER_ACTION_TYPES.UPDATE_SUPPLIER:
      return {
        ...state,
        supplierstate: state.supplierstate.map((SUPPLIER) => {
          //@ts-expect-error
          return SUPPLIER.id == action.payload[1].id
            ? action.payload[1]
            : SUPPLIER
        }),
      }
    case SUPPLIER_ACTION_TYPES.DELETE_SUPPLIER:
      return {
        ...state,
        supplierstate: state.supplierstate.filter(
          (
            SUPPLIER //@ts-ignore
          ) => SUPPLIER.id != action.payload
        ),
      }
    case SUPPLIER_ACTION_TYPES.FETCH_ALL_SUPPLIER:
      return {
        ...state,
        supplierstate: action.payload[0],
        total: action.payload[1],
      }

    case SUPPLIER_ACTION_TYPES.FETCH_SUPPLIER:
      return {
        ...state,
        suppliernamestate: action.payload,
      }
    default:
      return state
  }
}
