import { TERMANDCONDITION_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for TERMANDCONDITIONs.
export interface TERMANDCONDITION_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  termandconditionstate: TERMANDCONDITION[] // Array of active TERMANDCONDITIONs.
  termandconditionnamestate: TERMANDCONDITION[] // Array of TERMANDCONDITION names.
}

// Define the structure of an individual TERMANDCONDITION.
export interface TERMANDCONDITION {
  id: number
  name: string
}

// Action interfaces define the type and payload for each action.

// Action for creating a new TERMANDCONDITION.
interface CREATE_TERMANDCONDITION_ACTION {
  type: TERMANDCONDITION_ACTION_TYPES.CREATE_TERMANDCONDITION // Action type for creating an TERMANDCONDITION.
  payload: TERMANDCONDITION_STATE[] // Payload containing the state array for TERMANDCONDITIONs.
}

// Action for updating an existing TERMANDCONDITION.
interface UPDATE_TERMANDCONDITION_ACTION {
  type: TERMANDCONDITION_ACTION_TYPES.UPDATE_TERMANDCONDITION // Action type for updating an TERMANDCONDITION.
  payload: TERMANDCONDITION_STATE[] // Payload containing the updated state array for TERMANDCONDITIONs.
}

// Action for deleting an TERMANDCONDITION.
interface DELETE_TERMANDCONDITION_ACTION {
  type: TERMANDCONDITION_ACTION_TYPES.DELETE_TERMANDCONDITION // Action type for deleting an TERMANDCONDITION.
  payload?: TERMANDCONDITION_STATE[] // Optional payload for state changes.
}

// Action for fetching all TERMANDCONDITIONs.
interface FETCH_ALL_TERMANDCONDITION_ACTION {
  type: TERMANDCONDITION_ACTION_TYPES.FETCH_ALL_TERMANDCONDITION // Action type for fetching all TERMANDCONDITIONs.
  payload: TERMANDCONDITION_STATE[] // Payload containing the fetched state array for TERMANDCONDITIONs.
}

// Action for fetching a single TERMANDCONDITION.
interface FETCH_TERMANDCONDITION_ACTION {
  type: TERMANDCONDITION_ACTION_TYPES.FETCH_TERMANDCONDITION // Action type for fetching a single TERMANDCONDITION.
  payload: TERMANDCONDITION_STATE[] // Payload containing the fetched TERMANDCONDITION state.
}


// Union type for all possible actions related to TERMANDCONDITIONs.
export type ACTION_TERMANDCONDITION =
  | CREATE_TERMANDCONDITION_ACTION // Represents creating an TERMANDCONDITION.
  | UPDATE_TERMANDCONDITION_ACTION // Represents updating an TERMANDCONDITION.
  | DELETE_TERMANDCONDITION_ACTION // Represents deleting an TERMANDCONDITION.
  | FETCH_ALL_TERMANDCONDITION_ACTION // Represents fetching all TERMANDCONDITIONs.
  | FETCH_TERMANDCONDITION_ACTION // Represents fetching a single TERMANDCONDITION.
