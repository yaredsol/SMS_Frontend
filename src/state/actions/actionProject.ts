import { PROJECT_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for projects.
export interface PROJECT_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  projectstate: PROJECT[] // Array of active projects.
  projecttrashstate: PROJECT[] // Array of trashed projects.
  projectnamestate: PROJECT[] // Array of project names.
}

// Define the structure of an individual project.
export interface PROJECT {
  id: number
  clientId: number
  name: string
  description: string
  amount: string
  file: any
  startDate: any
  endDate: any
}

// Action interfaces define the type and payload for each action.

// Action for creating a new project.
interface CREATE_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.CREATE_PROJECT // Action type for creating an project.
  payload: PROJECT_STATE[] // Payload containing the state array for projects.
}

// Action for updating an existing project.
interface UPDATE_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.UPDATE_PROJECT // Action type for updating an project.
  payload: PROJECT_STATE[] // Payload containing the updated state array for projects.
}

// Action for deleting an project.
interface DELETE_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.DELETE_PROJECT // Action type for deleting an project.
  payload?: PROJECT_STATE[] // Optional payload for state changes.
}

// Action for fetching all projects.
interface FETCH_ALL_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.FETCH_ALL_PROJECT // Action type for fetching all projects.
  payload: PROJECT_STATE[] // Payload containing the fetched state array for projects.
}

// Action for fetching trashed projects.
interface FETCH_TRASH_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.FETCH_TRASH_PROJECTS // Action type for fetching trashed projects.
  payload: PROJECT_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single project.
interface FETCH_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.FETCH_PROJECT // Action type for fetching a single project.
  payload: PROJECT_STATE[] // Payload containing the fetched project state.
}

// Action for hard deleting multiple projects.
interface MULTIHARD_DELETE_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.MULTIHARD_DELETE_PROJECT // Action type for hard deleting projects.
  payload?: PROJECT_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple projects.
interface MULTISOFT_DELETE_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.MULTISOFT_DELETE_PROJECT // Action type for soft deleting projects.
  payload?: PROJECT_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple projects.
interface MULTI_RECOVER_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.MULTI_RECOVER_PROJECT // Action type for recovering multiple projects.
  payload?: PROJECT_STATE[] // Optional payload for state changes.
}

// Action for recovering a single project.
interface SINGLE_RECOVER_PROJECT_ACTION {
  type: PROJECT_ACTION_TYPES.SINGLE_RECOVER_PROJECT // Action type for recovering a single project.
  payload?: PROJECT_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to projects.
export type ACTION_PROJECT =
  | CREATE_PROJECT_ACTION // Represents creating an project.
  | UPDATE_PROJECT_ACTION // Represents updating an project.
  | DELETE_PROJECT_ACTION // Represents deleting an project.
  | FETCH_ALL_PROJECT_ACTION // Represents fetching all projects.
  | MULTIHARD_DELETE_PROJECT_ACTION // Represents hard deleting multiple projects.
  | MULTISOFT_DELETE_PROJECT_ACTION // Represents soft deleting multiple projects.
  | MULTI_RECOVER_PROJECT_ACTION // Represents recovering multiple projects.
  | SINGLE_RECOVER_PROJECT_ACTION // Represents recovering a single project.
  | FETCH_PROJECT_ACTION // Represents fetching a single project.
  | FETCH_TRASH_PROJECT_ACTION // Represents fetching trashed projects.
