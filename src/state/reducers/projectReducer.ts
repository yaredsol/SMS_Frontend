import { ACTION_PROJECT, PROJECT_STATE } from '../actions/actionProject' 
import { PROJECT_ACTION_TYPES } from '../actiontypes' 

const initialState = {
  projectstate: [], // Holds the list of active projects.
  projecttrashstate: [], // Holds the list of trashed projects.
  projectnamestate: [], // Holds the list of project names.
  loading: false, // Indicates if data is being loaded.
  total: 0, // Total count of projects.
}

export const PROJECT_REDUCER = (
  state: PROJECT_STATE = initialState, 
  action: ACTION_PROJECT 
) => {
  switch (action.type) {
    case PROJECT_ACTION_TYPES.CREATE_PROJECT:
      return {
        ...state,
        projectstate: [...state.projectstate, action.payload], // Add a new project to the list.
      }

    case PROJECT_ACTION_TYPES.UPDATE_PROJECT:
      return {
        ...state,
        projectstate: state.projectstate.map((PROJECT) => {
          // Update an existing project based on its id.
          //@ts-expect-error Ensure the type of action.payload[1] matches the expected PROJECT structure.
          return PROJECT.id == action.payload[1].id ? action.payload[1] : PROJECT
        }),
      }

    case PROJECT_ACTION_TYPES.DELETE_PROJECT:
      return {
        ...state,
        projectstate: state.projectstate.filter(
          (
            PROJECT //@ts-ignore Ensure PROJECT.id exists and matches the expected structure.
          ) => PROJECT.id != action.payload
        ),
      }

    case PROJECT_ACTION_TYPES.FETCH_ALL_PROJECT:
      return {
        ...state,
        projectstate: action.payload[0], // Set the list of projects.
        total: action.payload[1], // Update the total count of projects.
      }

    case PROJECT_ACTION_TYPES.FETCH_TRASH_PROJECTS:
      return {
        ...state,
        projecttrashstate: action.payload[0], // Set the list of trashed projects.
        total: action.payload[1], // Update the total count of trashed projects.
      }

    case PROJECT_ACTION_TYPES.FETCH_PROJECT:
      return {
        ...state,
        projectnamestate: action.payload, // Set the list of project names.
      }

    case PROJECT_ACTION_TYPES.MULTIHARD_DELETE_PROJECT:
      return {
        ...state,
        projecttrashstate: state.projecttrashstate.filter((PROJECT) =>
          // Remove multiple projects from the trash based on their ids.
          //@ts-ignore Ensure PROJECT.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return PROJECT.id != e
          })
        ),
      }

    case PROJECT_ACTION_TYPES.MULTISOFT_DELETE_PROJECT:
      return {
        ...state,
        projectstate: state.projectstate.filter((PROJECT) =>
          // Soft-delete multiple projects by filtering them out of active state.
          //@ts-ignore Ensure PROJECT.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return PROJECT.id != e
          })
        ),
      }

    case PROJECT_ACTION_TYPES.MULTI_RECOVER_PROJECT:
      return {
        ...state,
        projecttrashstate: state.projecttrashstate.filter((PROJECT) =>
          // Recover multiple projects by filtering them out of the trash state.
          //@ts-ignore Ensure PROJECT.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return PROJECT.id != e
          })
        ),
      }

    case PROJECT_ACTION_TYPES.SINGLE_RECOVER_PROJECT:
      return {
        ...state,
        projecttrashstate: state.projecttrashstate.filter(
          (
            PROJECT //@ts-ignore Ensure PROJECT.id matches the structure and type of action.payload.
          ) => PROJECT.id != action.payload
        ),
      }

    default:
      return state // Return the current state if the action type is not recognized.
  }
}
