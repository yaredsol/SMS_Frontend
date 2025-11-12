import { ACCOUNT_NUM_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for ACCOUNT_NUMs.
export interface ACCOUNT_NUM_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  accountnumstate: ACCOUNT_NUM[] // Array of active ACCOUNT_NUMs.
  accountnumnamestate: ACCOUNT_NUM[] // Array of ACCOUNT_NUM names.
}

// Define the structure of an individual ACCOUNT_NUM.
export interface ACCOUNT_NUM {
  id: number
  bankAccountNumber: string
}

// Action interfaces define the type and payload for each action.

// Action for creating a new ACCOUNT_NUM.
interface CREATE_ACCOUNT_NUM_ACTION {
  type: ACCOUNT_NUM_ACTION_TYPES.CREATE_ACCOUNT_NUM // Action type for creating an ACCOUNT_NUM.
  payload: ACCOUNT_NUM_STATE[] // Payload containing the state array for ACCOUNT_NUMs.
}

// Action for updating an existing ACCOUNT_NUM.
interface UPDATE_ACCOUNT_NUM_ACTION {
  type: ACCOUNT_NUM_ACTION_TYPES.UPDATE_ACCOUNT_NUM // Action type for updating an ACCOUNT_NUM.
  payload: ACCOUNT_NUM_STATE[] // Payload containing the updated state array for ACCOUNT_NUMs.
}

// Action for deleting an ACCOUNT_NUM.
interface DELETE_ACCOUNT_NUM_ACTION {
  type: ACCOUNT_NUM_ACTION_TYPES.DELETE_ACCOUNT_NUM // Action type for deleting an ACCOUNT_NUM.
  payload?: ACCOUNT_NUM_STATE[] // Optional payload for state changes.
}

// Action for fetching all ACCOUNT_NUMs.
interface FETCH_ALL_ACCOUNT_NUM_ACTION {
  type: ACCOUNT_NUM_ACTION_TYPES.FETCH_ALL_ACCOUNT_NUM // Action type for fetching all ACCOUNT_NUMs.
  payload: ACCOUNT_NUM_STATE[] // Payload containing the fetched state array for ACCOUNT_NUMs.
}

// Action for fetching a single ACCOUNT_NUM.
interface FETCH_ACCOUNT_NUM_ACTION {
  type: ACCOUNT_NUM_ACTION_TYPES.FETCH_ACCOUNT_NUM // Action type for fetching a single ACCOUNT_NUM.
  payload: ACCOUNT_NUM_STATE[] // Payload containing the fetched ACCOUNT_NUM state.
}


// Union type for all possible actions related to ACCOUNT_NUMs.
export type ACTION_ACCOUNT_NUM =
  | CREATE_ACCOUNT_NUM_ACTION // Represents creating an ACCOUNT_NUM.
  | UPDATE_ACCOUNT_NUM_ACTION // Represents updating an ACCOUNT_NUM.
  | DELETE_ACCOUNT_NUM_ACTION // Represents deleting an ACCOUNT_NUM.
  | FETCH_ALL_ACCOUNT_NUM_ACTION // Represents fetching all ACCOUNT_NUMs.
  | FETCH_ACCOUNT_NUM_ACTION // Represents fetching a single ACCOUNT_NUM.
