import {
  ACTION_PROJECT_REQUEST,
  PROJECT_REQUEST_STATE,
} from '../actions/actionProjectRequest'
import { PROJECT_REQUEST_ACTION_TYPES } from '../actiontypes'

const initialState = {
  projectrequeststate: [],
  projectrequestnamestate: [],
  projectrequestitemsstate: [],
  projectrequestitemsnamestate: [],
  loading: false,
  total: 0,
}

export const PROJECT_REQUEST_REDUCER = (
  state: PROJECT_REQUEST_STATE = initialState,
  action: ACTION_PROJECT_REQUEST
) => {
  switch (action.type) {
    case PROJECT_REQUEST_ACTION_TYPES.CREATE_PROJECT_REQUEST:
      return {
        ...state,
        projectrequeststate: [...state.projectrequeststate, action.payload],
      }

    case PROJECT_REQUEST_ACTION_TYPES.UPDATE_PROJECT_REQUEST:
      return {
        ...state,
        projectrequeststate: state.projectrequeststate.map(
          (PROJECT_REQUEST) => {
            //@ts-expect-error
            return PROJECT_REQUEST.id == action.payload[1].id
              ? action.payload[1]
              : PROJECT_REQUEST
          }
        ),
      }
    case PROJECT_REQUEST_ACTION_TYPES.DELETE_PROJECT_REQUEST:
      return {
        ...state,
        projectrequeststate: state.projectrequeststate.filter(
          (
            PROJECT_REQUEST //@ts-ignore
          ) => PROJECT_REQUEST.id != action.payload
        ),
      }
    case PROJECT_REQUEST_ACTION_TYPES.FETCH_ALL_PROJECT_REQUEST:
      return {
        ...state,
        projectrequeststate: action.payload[0],
        total: action.payload[1],
      }
    case PROJECT_REQUEST_ACTION_TYPES.FETCH_PROJECT_REQUEST:
      return {
        ...state,
        projectrequestnamestate: action.payload,
      }
    case PROJECT_REQUEST_ACTION_TYPES.CREATE_PROJECT_REQUEST_ITEMS:
      return {
        ...state,
        projectrequestitemsstate: [
          ...state.projectrequestitemsstate,
          action.payload,
        ],
      }

    case PROJECT_REQUEST_ACTION_TYPES.UPDATE_PROJECT_REQUEST_ITEMS:
      return {
        ...state,
        projectrequestitemsstate: state.projectrequestitemsstate.map(
          (PROJECT_REQUEST) => {
            //@ts-expect-error
            return PROJECT_REQUEST.id == action.payload[1].id
              ? action.payload[1]
              : PROJECT_REQUEST
          }
        ),
      }
    case PROJECT_REQUEST_ACTION_TYPES.DELETE_PROJECT_REQUEST_ITEMS:
      return {
        ...state,
        projectrequestitemsstate: state.projectrequestitemsstate.filter(
          (
            PROJECT_REQUEST //@ts-ignore
          ) => PROJECT_REQUEST.id != action.payload
        ),
      }
    case PROJECT_REQUEST_ACTION_TYPES.FETCH_ALL_PROJECT_REQUEST_ITEMS:
      return {
        ...state,
        projectrequestitemsstate: action.payload[0],
        total: action.payload[1],
      }
    case PROJECT_REQUEST_ACTION_TYPES.FETCH_PROJECT_REQUEST_ITEMS:
      return {
        ...state,
        projectrequestitemsnamestate: action.payload,
      }
    default:
      return state
  }
}
