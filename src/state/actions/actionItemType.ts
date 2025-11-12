import { ITEMTYPE_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for ITEMTYPEs.
export interface ITEMTYPE_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  itemtypestate: ITEMTYPE[] // Array of active ITEMTYPEs.
  itemtypetrashstate: ITEMTYPE[] // Array of trashed ITEMTYPEs.
  itemtypenamestate: ITEMTYPE[] // Array of ITEMTYPE names.
}

// Define the structure of an individual ITEMTYPE.
export interface ITEMTYPE {
  id: number
  name: string
  description: number
}

// Action interfaces define the type and payload for each action.

// Action for creating a new ITEMTYPE.
interface CREATE_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.CREATE_ITEMTYPE // Action type for creating an ITEMTYPE.
  payload: ITEMTYPE_STATE[] // Payload containing the state array for ITEMTYPEs.
}

// Action for updating an existing ITEMTYPE.
interface UPDATE_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.UPDATE_ITEMTYPE // Action type for updating an ITEMTYPE.
  payload: ITEMTYPE_STATE[] // Payload containing the updated state array for ITEMTYPEs.
}

// Action for deleting an ITEMTYPE.
interface DELETE_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.DELETE_ITEMTYPE // Action type for deleting an ITEMTYPE.
  payload?: ITEMTYPE_STATE[] // Optional payload for state changes.
}

// Action for fetching all ITEMTYPEs.
interface FETCH_ALL_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.FETCH_ALL_ITEMTYPE // Action type for fetching all ITEMTYPEs.
  payload: ITEMTYPE_STATE[] // Payload containing the fetched state array for ITEMTYPEs.
}

// Action for fetching trashed ITEMTYPEs.
interface FETCH_TRASH_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.FETCH_TRASH_ITEMTYPES // Action type for fetching trashed ITEMTYPEs.
  payload: ITEMTYPE_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single ITEMTYPE.
interface FETCH_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.FETCH_ITEMTYPE // Action type for fetching a single ITEMTYPE.
  payload: ITEMTYPE_STATE[] // Payload containing the fetched ITEMTYPE state.
}

// Action for hard deleting multiple ITEMTYPEs.
interface MULTIHARD_DELETE_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.MULTIHARD_DELETE_ITEMTYPE // Action type for hard deleting ITEMTYPEs.
  payload?: ITEMTYPE_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple ITEMTYPEs.
interface MULTISOFT_DELETE_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.MULTISOFT_DELETE_ITEMTYPE // Action type for soft deleting ITEMTYPEs.
  payload?: ITEMTYPE_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple ITEMTYPEs.
interface MULTI_RECOVER_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.MULTI_RECOVER_ITEMTYPE // Action type for recovering multiple ITEMTYPEs.
  payload?: ITEMTYPE_STATE[] // Optional payload for state changes.
}

// Action for recovering a single ITEMTYPE.
interface SINGLE_RECOVER_ITEMTYPE_ACTION {
  type: ITEMTYPE_ACTION_TYPES.SINGLE_RECOVER_ITEMTYPE // Action type for recovering a single ITEMTYPE.
  payload?: ITEMTYPE_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to ITEMTYPEs.
export type ACTION_ITEMTYPE =
  | CREATE_ITEMTYPE_ACTION // Represents creating an ITEMTYPE.
  | UPDATE_ITEMTYPE_ACTION // Represents updating an ITEMTYPE.
  | DELETE_ITEMTYPE_ACTION // Represents deleting an ITEMTYPE.
  | FETCH_ALL_ITEMTYPE_ACTION // Represents fetching all ITEMTYPEs.
  | MULTIHARD_DELETE_ITEMTYPE_ACTION // Represents hard deleting multiple ITEMTYPEs.
  | MULTISOFT_DELETE_ITEMTYPE_ACTION // Represents soft deleting multiple ITEMTYPEs.
  | MULTI_RECOVER_ITEMTYPE_ACTION // Represents recovering multiple ITEMTYPEs.
  | SINGLE_RECOVER_ITEMTYPE_ACTION // Represents recovering a single ITEMTYPE.
  | FETCH_ITEMTYPE_ACTION // Represents fetching a single ITEMTYPE.
  | FETCH_TRASH_ITEMTYPE_ACTION // Represents fetching trashed ITEMTYPEs.
