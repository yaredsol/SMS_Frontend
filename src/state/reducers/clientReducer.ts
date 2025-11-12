import { ACTION_CLIENT, CLIENT_STATE } from '../actions/actionClient'
import { CLIENT_ACTION_TYPES } from '../actiontypes'

const initialState = {
  clientstate: [],
  clientnamestate: [],
  loading: false,
  total: 0,
}

export const CLIENT_REDUCER = (
  state: CLIENT_STATE = initialState,
  action: ACTION_CLIENT
) => {
  switch (action.type) {
    case CLIENT_ACTION_TYPES.CREATE_CLIENT:
      return {
        ...state,
        clientstate: [...state.clientstate, action.payload],
      }

    case CLIENT_ACTION_TYPES.UPDATE_CLIENT:
      return {
        ...state,
        clientstate: state.clientstate.map((CLIENT) => {
          //@ts-expect-error
          return CLIENT.id == action.payload[1].id
            ? action.payload[1]
            : CLIENT
        }),
      }
    case CLIENT_ACTION_TYPES.DELETE_CLIENT:
      return {
        ...state,
        clientstate: state.clientstate.filter(
          (
            CLIENT //@ts-ignore
          ) => CLIENT.id != action.payload
        ),
      }
    case CLIENT_ACTION_TYPES.FETCH_ALL_CLIENT:
      return {
        ...state,
        clientstate: action.payload[0],
        total: action.payload[1],
      }

    case CLIENT_ACTION_TYPES.FETCH_CLIENT:
      return {
        ...state,
        clientnamestate: action.payload,
      }
    default:
      return state
  }
}
