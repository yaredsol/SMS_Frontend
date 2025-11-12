import { ACTION_PERFORMA, PERFORMA_STATE } from '../actions/actionPerforma'
import { PERFORMA_ACTION_TYPES } from '../actiontypes'

const initialState = {
  performastate: [],
  performanamestate: [],
  performaitemsstate: [],
  performaitemsnamestate: [],
  performatermsstate: [],
  performatermsnamestate: [],
  performanotesstate: [],
  performanotesnamestate: [],
  performaaccessorystate:[],
  loading: false,
  total: 0,
}

export const PERFORMA_REDUCER = (
  state: PERFORMA_STATE = initialState,
  action: ACTION_PERFORMA
) => {
  switch (action.type) {
    case PERFORMA_ACTION_TYPES.CREATE_PERFORMA:
      return {
        ...state,
        performastate: [...state.performastate, action.payload],
      }

    case PERFORMA_ACTION_TYPES.UPDATE_PERFORMA:
      return {
        ...state,
        performastate: state.performastate.map((PERFORMA) => {
          //@ts-expect-error
          return PERFORMA.id == action.payload[1].id
            ? action.payload[1]
            : PERFORMA
        }),
      }
    case PERFORMA_ACTION_TYPES.DELETE_PERFORMA:
      return {
        ...state,
        performastate: state.performastate.filter(
          (
            PERFORMA //@ts-ignore
          ) => PERFORMA.id != action.payload
        ),
      }
    case PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA:
      return {
        ...state,
        performastate: action.payload[0],
        total: action.payload[1],
      }
    case PERFORMA_ACTION_TYPES.FETCH_PERFORMA:
      return {
        ...state,
        performanamestate: action.payload,
      }
    case PERFORMA_ACTION_TYPES.CREATE_PERFORMA_ITEMS:
      return {
        ...state,
        performaitemsstate: [...state.performaitemsstate, action.payload],
      }
      case PERFORMA_ACTION_TYPES.CREATE_PERFORMA_ACCESSORY:
        return {
          ...state,
          performaaccessorystate: [...state.performaaccessorystate, action.payload],
        }

    case PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_ITEMS:
      return {
        ...state,
        performaitemsstate: state.performaitemsstate.map((PERFORMA) => {
          //@ts-expect-error
          return PERFORMA.id == action.payload[1].id
            ? action.payload[1]
            : PERFORMA
        }),
      }
      case PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_ACCESSORY:
        return {
          ...state,
          performaaccessorystate: state.performaaccessorystate.map((PERFORMA) => {
            //@ts-expect-error
            return PERFORMA.id == action.payload[1].id
              ? action.payload[1]
              : PERFORMA
          }),
        }
    case PERFORMA_ACTION_TYPES.DELETE_PERFORMA_ITEMS:
      return {
        ...state,
        performaitemsstate: state.performaitemsstate.filter(
          (
            PERFORMA //@ts-ignore
          ) => PERFORMA.id != action.payload
        ),
      }
    case PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ITEMS:
      return {
        ...state,
        performaitemsstate: action.payload[0],
        total: action.payload[1],
      }
    case PERFORMA_ACTION_TYPES.FETCH_PERFORMA_ITEMS:
      return {
        ...state,
        performaitemsnamestate: action.payload,
      }

    case PERFORMA_ACTION_TYPES.CREATE_PERFORMA_TERMS:
      return {
        ...state,
        performatermsstate: [...state.performatermsstate, action.payload],
      }

    case PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_TERMS:
      return {
        ...state,
        performatermsstate: state.performatermsstate.map((PERFORMA) => {
          //@ts-expect-error
          return PERFORMA.id == action.payload[1].id
            ? action.payload[1]
            : PERFORMA
        }),
      }
    case PERFORMA_ACTION_TYPES.DELETE_PERFORMA_TERMS:
      return {
        ...state,
        performatermsstate: state.performatermsstate.filter(
          (
            PERFORMA //@ts-ignore
          ) => PERFORMA.id != action.payload
        ),
      }
      case PERFORMA_ACTION_TYPES.DELETE_PERFORMA_ACCESSORY:
        return {
          ...state,
          performaaccessorystate: state.performaaccessorystate.filter(
            (
              PERFORMA //@ts-ignore
            ) => PERFORMA.id != action.payload
          ),
        }
    case PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_TERMS:
      return {
        ...state,
        performatermsstate: action.payload[0],
        total: action.payload[1],
      }
    case PERFORMA_ACTION_TYPES.FETCH_PERFORMA_TERMS:
      return {
        ...state,
        performatermsnamestate: action.payload,
      }
    case PERFORMA_ACTION_TYPES.CREATE_PERFORMA_NOTES:
      return {
        ...state,
        performanotesstate: [...state.performanotesstate, action.payload],
      }

    case PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_NOTES:
      return {
        ...state,
        performanotesstate: state.performanotesstate.map((PERFORMA) => {
          //@ts-expect-error
          return PERFORMA.id == action.payload[1].id
            ? action.payload[1]
            : PERFORMA
        }),
      }
    case PERFORMA_ACTION_TYPES.DELETE_PERFORMA_NOTES:
      return {
        ...state,
        performanotesstate: state.performanotesstate.filter(
          (
            PERFORMA //@ts-ignore
          ) => PERFORMA.id != action.payload
        ),
      }
    case PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_NOTES:
      return {
        ...state,
        performanotesstate: action.payload[0],
        total: action.payload[1],
      }
    case PERFORMA_ACTION_TYPES.FETCH_PERFORMA_NOTES:
      return {
        ...state,
        performanotesnamestate: action.payload,
      }
      case PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ACCESSORY:
      return {
        ...state,
        performaaccessorystate: action.payload[0],
        total: action.payload[1],
      }
    default:
      return state
  }
}
