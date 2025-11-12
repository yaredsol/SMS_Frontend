import { PROJECT_ITEMS_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for projects.
export interface PROJECT_ITEMS_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  projectitemstate: PROJECT_ITEMS[] // Array of active projects.
  projectitemnamestate: PROJECT_ITEMS[] // Array of project names.
}

// Define the structure of an individual project.
export interface PROJECT_ITEMS {
  id: number
  name: string
  description: string
  amount: string
}

// Action interfaces define the type and payload for each action.

// Action for creating a new project.
interface CREATE_PROJECT_ITEMS_ACTION {
  type: PROJECT_ITEMS_ACTION_TYPES.CREATE_PROJECT_ITEMS // Action type for creating an PROJECT_ITEMS.
  payload: PROJECT_ITEMS_STATE[] // Payload containing the state array for PROJECT_ITEMSs.
}

// Action for updating an existing PROJECT_ITEMS.
interface UPDATE_PROJECT_ITEMS_ACTION {
  type: PROJECT_ITEMS_ACTION_TYPES.UPDATE_PROJECT_ITEMS // Action type for updating an PROJECT_ITEMS.
  payload: PROJECT_ITEMS_STATE[] // Payload containing the updated state array for PROJECT_ITEMSs.
}

// Action for deleting an PROJECT_ITEMS.
interface DELETE_PROJECT_ITEMS_ACTION {
  type: PROJECT_ITEMS_ACTION_TYPES.DELETE_PROJECT_ITEMS // Action type for deleting an PROJECT_ITEMS.
  payload?: PROJECT_ITEMS_STATE[] // Optional payload for state changes.
}

// Action for fetching all PROJECT_ITEMSs.
interface FETCH_ALL_PROJECT_ITEMS_ACTION {
  type: PROJECT_ITEMS_ACTION_TYPES.FETCH_ALL_PROJECT_ITEMS // Action type for fetching all PROJECT_ITEMSs.
  payload: PROJECT_ITEMS_STATE[] // Payload containing the fetched state array for PROJECT_ITEMSs.
}
// Action for fetching a single PROJECT_ITEMS.
interface FETCH_PROJECT_ITEMS_ACTION {
  type: PROJECT_ITEMS_ACTION_TYPES.FETCH_PROJECT_ITEMS // Action type for fetching a single PROJECT_ITEMS.
  payload: PROJECT_ITEMS_STATE[] // Payload containing the fetched PROJECT_ITEMS state.
}

// Union type for all possible actions related to projects.
export type ACTION_PROJECT_ITEMS =
  | CREATE_PROJECT_ITEMS_ACTION // Represents creating an PROJECT_ITEMS.
  | UPDATE_PROJECT_ITEMS_ACTION // Represents updating an PROJECT_ITEMS.
  | DELETE_PROJECT_ITEMS_ACTION // Represents deleting an PROJECT_ITEMS.
  | FETCH_ALL_PROJECT_ITEMS_ACTION // Represents fetching all PROJECT_ITEMSs.
  | FETCH_PROJECT_ITEMS_ACTION // Represents fetching a single PROJECT_ITEMS.
 