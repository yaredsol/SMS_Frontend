import {
  ACTION_ITEMTYPE,
  ITEMTYPE_STATE,
} from '../actions/actionItemType'
import { ITEMTYPE_ACTION_TYPES } from '../actiontypes'

const initialState = {
  itemtypestate: [],
  itemtypetrashstate: [],
  itemtypenamestate: [],
  loading: false,
  total: 0,
}

export const ITEMTYPE_REDUCER = (
  state: ITEMTYPE_STATE = initialState,
  action: ACTION_ITEMTYPE
) => {
  switch (action.type) {
    case ITEMTYPE_ACTION_TYPES.CREATE_ITEMTYPE:
      return {
        ...state,
        itemtypestate: [
          ...state.itemtypestate,
          action.payload,
        ],
      }

    case ITEMTYPE_ACTION_TYPES.UPDATE_ITEMTYPE:
      return {
        ...state,
        itemtypestate: state.itemtypestate.map(
          (ITEMTYPE) => {
            //@ts-expect-error
            return ITEMTYPE.id == action.payload[1].id
              ? action.payload[1]
              : ITEMTYPE
          }
        ),
      }
    case ITEMTYPE_ACTION_TYPES.DELETE_ITEMTYPE:
      return {
        ...state,
        itemtypestate: state.itemtypestate.filter(
          (
            ITEMTYPE //@ts-ignore
          ) => ITEMTYPE.id != action.payload
        ),
      }
    case ITEMTYPE_ACTION_TYPES.FETCH_ALL_ITEMTYPE:
      return {
        ...state,
        itemtypestate: action.payload[0],
        total: action.payload[1],
      }
    case ITEMTYPE_ACTION_TYPES.FETCH_TRASH_ITEMTYPES:
      return {
        ...state,
        itemtypetrashstate: action.payload[0],
        total: action.payload[1],
      }
    case ITEMTYPE_ACTION_TYPES.FETCH_ITEMTYPE:
      return {
        ...state,
        itemtypenamestate: action.payload,
      }
    case ITEMTYPE_ACTION_TYPES.MULTIHARD_DELETE_ITEMTYPE:
      return {
        ...state,
        itemtypetrashstate: state.itemtypetrashstate.filter(
          (ITEMTYPE) =>
            //@ts-ignore
            action.payload[0].every(function (e) {
              return ITEMTYPE.id != e
            })
        ),
      }
    case ITEMTYPE_ACTION_TYPES.MULTISOFT_DELETE_ITEMTYPE:
      return {
        ...state,
        itemtypestate: state.itemtypestate.filter(
          (ITEMTYPE) =>
            //@ts-ignore
            action.payload[0].every(function (e) {
              return ITEMTYPE.id != e
            })
        ),
      }
    case ITEMTYPE_ACTION_TYPES.MULTI_RECOVER_ITEMTYPE:
      return {
        ...state,
        itemtypetrashstate: state.itemtypetrashstate.filter(
          (ITEMTYPE) =>
            //@ts-ignore
            action.payload[0].every(function (e) {
              return ITEMTYPE.id != e
            })
        ),
      }
    case ITEMTYPE_ACTION_TYPES.SINGLE_RECOVER_ITEMTYPE:
      return {
        ...state,
        itemtypetrashstate: state.itemtypetrashstate.filter(
          (
            ITEMTYPE //@ts-ignore
          ) => ITEMTYPE.id != action.payload
        ),
      }

    default:
      return state
  }
}
