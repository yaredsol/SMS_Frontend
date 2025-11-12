import { PERFORMA_NOTE_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for PERFORMA_NOTEs.
export interface PERFORMA_NOTE_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  performanotestate: PERFORMA_NOTE[] // Array of active PERFORMA_NOTEs.
  performanotenamestate: PERFORMA_NOTE[] // Array of PERFORMA_NOTE names.
}

// Define the structure of an individual PERFORMA_NOTE.
export interface PERFORMA_NOTE {
  id: number
  name: string
}

// Action interfaces define the type and payload for each action.

// Action for creating a new PERFORMA_NOTE.
interface CREATE_PERFORMA_NOTE_ACTION {
  type: PERFORMA_NOTE_ACTION_TYPES.CREATE_PERFORMA_NOTE // Action type for creating an PERFORMA_NOTE.
  payload: PERFORMA_NOTE_STATE[] // Payload containing the state array for PERFORMA_NOTEs.
}

// Action for updating an existing PERFORMA_NOTE.
interface UPDATE_PERFORMA_NOTE_ACTION {
  type: PERFORMA_NOTE_ACTION_TYPES.UPDATE_PERFORMA_NOTE // Action type for updating an PERFORMA_NOTE.
  payload: PERFORMA_NOTE_STATE[] // Payload containing the updated state array for PERFORMA_NOTEs.
}

// Action for deleting an PERFORMA_NOTE.
interface DELETE_PERFORMA_NOTE_ACTION {
  type: PERFORMA_NOTE_ACTION_TYPES.DELETE_PERFORMA_NOTE // Action type for deleting an PERFORMA_NOTE.
  payload?: PERFORMA_NOTE_STATE[] // Optional payload for state changes.
}

// Action for fetching all PERFORMA_NOTEs.
interface FETCH_ALL_PERFORMA_NOTE_ACTION {
  type: PERFORMA_NOTE_ACTION_TYPES.FETCH_ALL_PERFORMA_NOTE // Action type for fetching all PERFORMA_NOTEs.
  payload: PERFORMA_NOTE_STATE[] // Payload containing the fetched state array for PERFORMA_NOTEs.
}

// Action for fetching a single PERFORMA_NOTE.
interface FETCH_PERFORMA_NOTE_ACTION {
  type: PERFORMA_NOTE_ACTION_TYPES.FETCH_PERFORMA_NOTE // Action type for fetching a single PERFORMA_NOTE.
  payload: PERFORMA_NOTE_STATE[] // Payload containing the fetched PERFORMA_NOTE state.
}


// Union type for all possible actions related to PERFORMA_NOTEs.
export type ACTION_PERFORMA_NOTE =
  | CREATE_PERFORMA_NOTE_ACTION // Represents creating an PERFORMA_NOTE.
  | UPDATE_PERFORMA_NOTE_ACTION // Represents updating an PERFORMA_NOTE.
  | DELETE_PERFORMA_NOTE_ACTION // Represents deleting an PERFORMA_NOTE.
  | FETCH_ALL_PERFORMA_NOTE_ACTION // Represents fetching all PERFORMA_NOTEs.
  | FETCH_PERFORMA_NOTE_ACTION // Represents fetching a single PERFORMA_NOTE.
