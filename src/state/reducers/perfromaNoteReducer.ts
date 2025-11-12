import {
  ACTION_PERFORMA_NOTE,
  PERFORMA_NOTE_STATE,
} from '../actions/actionPerformaNote'
import { PERFORMA_NOTE_ACTION_TYPES } from '../actiontypes'

const initialState = {
  performanotestate: [],
  performanotenamestate: [],
  loading: false,
  total: 0,
}

export const PERFORMA_NOTE_REDUCER = (
  state: PERFORMA_NOTE_STATE = initialState,
  action: ACTION_PERFORMA_NOTE
) => {
  switch (action.type) {
    case PERFORMA_NOTE_ACTION_TYPES.CREATE_PERFORMA_NOTE:
      return {
        ...state,
        performanotestate: [
          ...state.performanotestate,
          action.payload,
        ],
      }

    case PERFORMA_NOTE_ACTION_TYPES.UPDATE_PERFORMA_NOTE:
      return {
        ...state,
        performanotestate: state.performanotestate.map(
          (PERFORMA_NOTE) => {
            //@ts-expect-error
            return PERFORMA_NOTE.id == action.payload[1].id
              ? action.payload[1]
              : PERFORMA_NOTE
          }
        ),
      }
    case PERFORMA_NOTE_ACTION_TYPES.DELETE_PERFORMA_NOTE:
      return {
        ...state,
        performanotestate: state.performanotestate.filter(
          (
            PERFORMA_NOTE //@ts-ignore
          ) => PERFORMA_NOTE.id != action.payload
        ),
      }
    case PERFORMA_NOTE_ACTION_TYPES.FETCH_ALL_PERFORMA_NOTE:
      return {
        ...state,
        performanotestate: action.payload[0],
        total: action.payload[1],
      }
   
    case PERFORMA_NOTE_ACTION_TYPES.FETCH_PERFORMA_NOTE:
      return {
        ...state,
        performanotenamestate: action.payload,
      }
   
    default:
      return state
  }
}
