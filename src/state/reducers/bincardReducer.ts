import { ACTION_BINCARD, BINCARD_STATE } from '../actions/actionBinCard'
import { BINCARD_ACTION_TYPES } from '../actiontypes'

const initialState = {
  bincardstate: [],
  bincardnamestate: [],
  bincardliststate: [], // Array of active BINCARDs.
  bincardlistnamestate: [], // Array of BINCARD names.
  bincardlisttrashstate: [], // Array of BINCARD names.
  loading: false,
  total: 0,
}

export const BINCARD_REDUCER = (
  state: BINCARD_STATE = initialState,
  action: ACTION_BINCARD
) => {
  switch (action.type) {
    case BINCARD_ACTION_TYPES.UPDATE_BINCARD:
      return {
        ...state,
        bincardstate: state.bincardstate.map((BINCARD) => {
          //@ts-expect-error
          return BINCARD.id == action.payload[1].id
            ? action.payload[1]
            : BINCARD
        }),
      }

    case BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD:
      return {
        ...state,
        bincardstate: action.payload[0],
        total: action.payload[1],
      }

    case BINCARD_ACTION_TYPES.FETCH_BINCARD:
      return {
        ...state,
        bincardnamestate: action.payload,
      }
 case BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD_LIST:
      return {
        ...state,
        bincardliststate: action.payload[0],
        total: action.payload[1],
      }

    case BINCARD_ACTION_TYPES.FETCH_BINCARD_LIST:
      return {
        ...state,
        bincardlistnamestate: action.payload,
      }
    default:
      return state
  }
}
