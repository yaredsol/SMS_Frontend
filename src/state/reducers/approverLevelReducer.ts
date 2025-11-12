import { ACTION_APPROVERLEVEL, APPROVERLEVEL_STATE } from '../actions/actionAprroverLevel'
import { APPROVERLEVEL_ACTION_TYPES } from '../actiontypes'

const initialState = {
  approverlevelstate: [], // Holds the list of active APPROVERLEVELs.
  approverleveltrashstate: [], // Holds the list of trashed APPROVERLEVELs.
  approverlevelnamestate: [], // Holds the list of APPROVERLEVEL names.
  loading: false, // Indicates if data is being loaded.
  total: 0, // Total count of APPROVERLEVELs.
}

export const APPROVERLEVEL_REDUCER = (
  state: APPROVERLEVEL_STATE = initialState,
  action: ACTION_APPROVERLEVEL
) => {
  switch (action.type) {
    case APPROVERLEVEL_ACTION_TYPES.CREATE_APPROVERLEVEL:
      return {
        ...state,
        approverlevelstate: [...state.approverlevelstate, action.payload], // Add a new APPROVERLEVEL to the list.
      }

    case APPROVERLEVEL_ACTION_TYPES.UPDATE_APPROVERLEVEL:
      return {
        ...state,
        approverlevelstate: state.approverlevelstate.map((APPROVERLEVEL) => {
          // Update an existing APPROVERLEVEL based on its id.
          //@ts-expect-error Ensure the type of action.payload[1] matches the expected APPROVERLEVEL structure.
          return APPROVERLEVEL.id == action.payload[1].id ? action.payload[1] : APPROVERLEVEL
        }),
      }

    case APPROVERLEVEL_ACTION_TYPES.DELETE_APPROVERLEVEL:
      return {
        ...state,
        approverlevelstate: state.approverlevelstate.filter(
          (
            APPROVERLEVEL //@ts-ignore Ensure APPROVERLEVEL.id exists and matches the expected structure.
          ) => APPROVERLEVEL.id != action.payload
        ),
      }

    case APPROVERLEVEL_ACTION_TYPES.FETCH_ALL_APPROVERLEVEL:
      return {
        ...state,
        approverlevelstate: action.payload[0], // Set the list of APPROVERLEVELs.
        total: action.payload[1], // Update the total count of APPROVERLEVELs.
      }

    case APPROVERLEVEL_ACTION_TYPES.FETCH_TRASH_APPROVERLEVELS:
      return {
        ...state,
        approverleveltrashstate: action.payload[0], // Set the list of trashed APPROVERLEVELs.
        total: action.payload[1], // Update the total count of trashed APPROVERLEVELs.
      }

    case APPROVERLEVEL_ACTION_TYPES.FETCH_APPROVERLEVEL:
      return {
        ...state,
        approverlevelnamestate: action.payload, // Set the list of APPROVERLEVEL names.
      }

    case APPROVERLEVEL_ACTION_TYPES.MULTIHARD_DELETE_APPROVERLEVEL:
      return {
        ...state,
        approverleveltrashstate: state.approverleveltrashstate.filter((APPROVERLEVEL) =>
          // Remove multiple APPROVERLEVELs from the trash based on their ids.
          //@ts-ignore Ensure APPROVERLEVEL.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return APPROVERLEVEL.id != e
          })
        ),
      }

    case APPROVERLEVEL_ACTION_TYPES.MULTISOFT_DELETE_APPROVERLEVEL:
      return {
        ...state,
        approverlevelstate: state.approverlevelstate.filter((APPROVERLEVEL) =>
          // Soft-delete multiple APPROVERLEVELs by filtering them out of active state.
          //@ts-ignore Ensure APPROVERLEVEL.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return APPROVERLEVEL.id != e
          })
        ),
      }

    case APPROVERLEVEL_ACTION_TYPES.MULTI_RECOVER_APPROVERLEVEL:
      return {
        ...state,
        approverleveltrashstate: state.approverleveltrashstate.filter((APPROVERLEVEL) =>
          // Recover multiple APPROVERLEVELs by filtering them out of the trash state.
          //@ts-ignore Ensure APPROVERLEVEL.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return APPROVERLEVEL.id != e
          })
        ),
      }

    case APPROVERLEVEL_ACTION_TYPES.SINGLE_RECOVER_APPROVERLEVEL:
      return {
        ...state,
        approverleveltrashstate: state.approverleveltrashstate.filter(
          (
            APPROVERLEVEL //@ts-ignore Ensure APPROVERLEVEL.id matches the structure and type of action.payload.
          ) => APPROVERLEVEL.id != action.payload
        ),
      }

    default:
      return state // Return the current state if the action type is not recognized.
  }
}
