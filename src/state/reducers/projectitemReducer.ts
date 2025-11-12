import {
  ACTION_PROJECT_ITEMS,
  PROJECT_ITEMS_STATE,
} from '../actions/actionProjectItems'
import { PROJECT_ITEMS_ACTION_TYPES } from '../actiontypes'

const initialState = {
  projectitemstate: [],
  projectitemnamestate: [],
  loading: false,
  total: 0,
}

export const PROJECT_ITEMS_REDUCER = (
  state: PROJECT_ITEMS_STATE = initialState,
  action: ACTION_PROJECT_ITEMS
) => {
  switch (action.type) {
    case PROJECT_ITEMS_ACTION_TYPES.CREATE_PROJECT_ITEMS:
      return {
        ...state,
        projectitemstate: [...state.projectitemstate, action.payload],
      }

    case PROJECT_ITEMS_ACTION_TYPES.UPDATE_PROJECT_ITEMS:
      return {
        ...state,
        projectitemstate: state.projectitemstate.map((PROJECT_ITEMS) => {
          //@ts-expect-error
          return PROJECT_ITEMS.id == action.payload[1].id
            ? action.payload[1]
            : PROJECT_ITEMS
        }),
      }
    case PROJECT_ITEMS_ACTION_TYPES.DELETE_PROJECT_ITEMS:
      return {
        ...state,
        projectitemstate: state.projectitemstate.filter(
          (
            PROJECT_ITEMS //@ts-ignore
          ) => PROJECT_ITEMS.id != action.payload
        ),
      }
    case PROJECT_ITEMS_ACTION_TYPES.FETCH_ALL_PROJECT_ITEMS:
      return {
        ...state,
        projectitemstate: action.payload[0],
        total: action.payload[1],
      }
   
    case PROJECT_ITEMS_ACTION_TYPES.FETCH_PROJECT_ITEMS:
      return {
        ...state,
        projectitemnamestate: action.payload,
      }
    default:
      return state
  }
}
