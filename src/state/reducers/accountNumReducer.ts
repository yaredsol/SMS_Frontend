import {
  ACTION_ACCOUNT_NUM,
  ACCOUNT_NUM_STATE,
} from '../actions/actionAccountNum'
import { ACCOUNT_NUM_ACTION_TYPES } from '../actiontypes'

const initialState = {
  accountnumstate: [],
  accountnumnamestate: [],
  loading: false,
  total: 0,
}

export const ACCOUNT_NUM_REDUCER = (
  state: ACCOUNT_NUM_STATE = initialState,
  action: ACTION_ACCOUNT_NUM
) => {
  switch (action.type) {
    case ACCOUNT_NUM_ACTION_TYPES.CREATE_ACCOUNT_NUM:
      return {
        ...state,
        accountnumstate: [
          ...state.accountnumstate,
          action.payload,
        ],
      }

    case ACCOUNT_NUM_ACTION_TYPES.UPDATE_ACCOUNT_NUM:
      return {
        ...state,
        accountnumstate: state.accountnumstate.map(
          (ACCOUNT_NUM) => {
            //@ts-expect-error
            return ACCOUNT_NUM.id == action.payload[1].id
              ? action.payload[1]
              : ACCOUNT_NUM
          }
        ),
      }
    case ACCOUNT_NUM_ACTION_TYPES.DELETE_ACCOUNT_NUM:
      return {
        ...state,
        accountnumstate: state.accountnumstate.filter(
          (
            ACCOUNT_NUM //@ts-ignore
          ) => ACCOUNT_NUM.id != action.payload
        ),
      }
    case ACCOUNT_NUM_ACTION_TYPES.FETCH_ALL_ACCOUNT_NUM:
      return {
        ...state,
        accountnumstate: action.payload[0],
        total: action.payload[1],
      }
   
    case ACCOUNT_NUM_ACTION_TYPES.FETCH_ACCOUNT_NUM:
      return {
        ...state,
        accountnumnamestate: action.payload,
      }
   
    default:
      return state
  }
}
