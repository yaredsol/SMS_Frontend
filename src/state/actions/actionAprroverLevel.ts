import { APPROVERLEVEL_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for APPROVERLEVELs.
export interface APPROVERLEVEL_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  approverlevelstate: APPROVERLEVEL[] // Array of active APPROVERLEVELs.
  approverleveltrashstate: APPROVERLEVEL[] // Array of trashed APPROVERLEVELs.
  approverlevelnamestate: APPROVERLEVEL[] // Array of APPROVERLEVEL names.
}

// Define the structure of an individual APPROVERLEVEL.
export interface APPROVERLEVEL {
  id: number
  aprroverId: string
  isApproverForGRN: any
  isApproverForSIV: any
  isApproverForDelivaryOrder: any
}

// Action interfaces define the type and payload for each action.

// Action for creating a new APPROVERLEVEL.
interface CREATE_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.CREATE_APPROVERLEVEL // Action type for creating an APPROVERLEVEL.
  payload: APPROVERLEVEL_STATE[] // Payload containing the state array for APPROVERLEVELs.
}

// Action for updating an existing APPROVERLEVEL.
interface UPDATE_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.UPDATE_APPROVERLEVEL // Action type for updating an APPROVERLEVEL.
  payload: APPROVERLEVEL_STATE[] // Payload containing the updated state array for APPROVERLEVELs.
}

// Action for deleting an APPROVERLEVEL.
interface DELETE_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.DELETE_APPROVERLEVEL // Action type for deleting an APPROVERLEVEL.
  payload?: APPROVERLEVEL_STATE[] // Optional payload for state changes.
}

// Action for fetching all APPROVERLEVELs.
interface FETCH_ALL_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.FETCH_ALL_APPROVERLEVEL // Action type for fetching all APPROVERLEVELs.
  payload: APPROVERLEVEL_STATE[] // Payload containing the fetched state array for APPROVERLEVELs.
}

// Action for fetching trashed APPROVERLEVELs.
interface FETCH_TRASH_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.FETCH_TRASH_APPROVERLEVELS // Action type for fetching trashed APPROVERLEVELs.
  payload: APPROVERLEVEL_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single APPROVERLEVEL.
interface FETCH_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.FETCH_APPROVERLEVEL // Action type for fetching a single APPROVERLEVEL.
  payload: APPROVERLEVEL_STATE[] // Payload containing the fetched APPROVERLEVEL state.
}

// Action for hard deleting multiple APPROVERLEVELs.
interface MULTIHARD_DELETE_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.MULTIHARD_DELETE_APPROVERLEVEL // Action type for hard deleting APPROVERLEVELs.
  payload?: APPROVERLEVEL_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple APPROVERLEVELs.
interface MULTISOFT_DELETE_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.MULTISOFT_DELETE_APPROVERLEVEL // Action type for soft deleting APPROVERLEVELs.
  payload?: APPROVERLEVEL_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple APPROVERLEVELs.
interface MULTI_RECOVER_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.MULTI_RECOVER_APPROVERLEVEL // Action type for recovering multiple APPROVERLEVELs.
  payload?: APPROVERLEVEL_STATE[] // Optional payload for state changes.
}

// Action for recovering a single APPROVERLEVEL.
interface SINGLE_RECOVER_APPROVERLEVEL_ACTION {
  type: APPROVERLEVEL_ACTION_TYPES.SINGLE_RECOVER_APPROVERLEVEL // Action type for recovering a single APPROVERLEVEL.
  payload?: APPROVERLEVEL_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to APPROVERLEVELs.
export type ACTION_APPROVERLEVEL =
  | CREATE_APPROVERLEVEL_ACTION // Represents creating an APPROVERLEVEL.
  | UPDATE_APPROVERLEVEL_ACTION // Represents updating an APPROVERLEVEL.
  | DELETE_APPROVERLEVEL_ACTION // Represents deleting an APPROVERLEVEL.
  | FETCH_ALL_APPROVERLEVEL_ACTION // Represents fetching all APPROVERLEVELs.
  | MULTIHARD_DELETE_APPROVERLEVEL_ACTION // Represents hard deleting multiple APPROVERLEVELs.
  | MULTISOFT_DELETE_APPROVERLEVEL_ACTION // Represents soft deleting multiple APPROVERLEVELs.
  | MULTI_RECOVER_APPROVERLEVEL_ACTION // Represents recovering multiple APPROVERLEVELs.
  | SINGLE_RECOVER_APPROVERLEVEL_ACTION // Represents recovering a single APPROVERLEVEL.
  | FETCH_APPROVERLEVEL_ACTION // Represents fetching a single APPROVERLEVEL.
  | FETCH_TRASH_APPROVERLEVEL_ACTION // Represents fetching trashed APPROVERLEVELs.
