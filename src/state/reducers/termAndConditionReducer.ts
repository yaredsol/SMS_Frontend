import {
  ACTION_TERMANDCONDITION,
  TERMANDCONDITION_STATE,
} from '../actions/actionTermAndConditions'
import {TERMANDCONDITION_ACTION_TYPES } from '../actiontypes'

const initialState = {
  termandconditionstate: [],
  termandconditionnamestate: [],
  loading: false,
  total: 0,
}

export const TERMANDCONDITION_REDUCER = (
  state: TERMANDCONDITION_STATE = initialState,
  action: ACTION_TERMANDCONDITION
) => {
  switch (action.type) {
    case TERMANDCONDITION_ACTION_TYPES.CREATE_TERMANDCONDITION:
      return {
        ...state,
        termandconditionstate: [
          ...state.termandconditionstate,
          action.payload,
        ],
      }

    case TERMANDCONDITION_ACTION_TYPES.UPDATE_TERMANDCONDITION:
      return {
        ...state,
        termandconditionstate: state.termandconditionstate.map(
          (TERMANDCONDITION) => {
            //@ts-expect-error
            return TERMANDCONDITION.id == action.payload[1].id
              ? action.payload[1]
              : TERMANDCONDITION
          }
        ),
      }
    case TERMANDCONDITION_ACTION_TYPES.DELETE_TERMANDCONDITION:
      return {
        ...state,
        termandconditionstate: state.termandconditionstate.filter(
          (
            TERMANDCONDITION //@ts-ignore
          ) => TERMANDCONDITION.id != action.payload
        ),
      }
    case TERMANDCONDITION_ACTION_TYPES.FETCH_ALL_TERMANDCONDITION:
      return {
        ...state,
        termandconditionstate: action.payload[0],
        total: action.payload[1],
      }
   
    case TERMANDCONDITION_ACTION_TYPES.FETCH_TERMANDCONDITION:
      return {
        ...state,
        termandconditionnamestate: action.payload,
      }
   
    default:
      return state
  }
}
