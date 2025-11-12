import { GRN_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for GRNs.
export interface GRN_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  grnstate: GRN[] // Array of active GRNs.
  grntrashstate: GRN[] // Array of trashed GRNs.
  grnnamestate: GRN[] // Array of GRN names.
  grnliststate: GRN[] // Array of active GRNs.
  grnlisttrashstate: GRN[] // Array of trashed GRNs.
  grnlistnamestate: GRN[] // Array of GRN names.
}

// Define the structure of an individual GRN.
export interface GRN {
  id: number
  goodsReceivingId: number
  itemId: number
  unitId: number
  quantity: number
  unitPrice: any
  totalPrice: any
  storeNumber: string
}

// Action interfaces define the type and payload for each action.

// Action for creating a new GRN.
interface CREATE_GRN_ACTION {
  type: GRN_ACTION_TYPES.CREATE_GRN // Action type for creating an GRN.
  payload: GRN_STATE[] // Payload containing the state array for GRNs.
}

// Action for updating an existing GRN.
interface UPDATE_GRN_ACTION {
  type: GRN_ACTION_TYPES.UPDATE_GRN // Action type for updating an GRN.
  payload: GRN_STATE[] // Payload containing the updated state array for GRNs.
}

// Action for deleting an GRN.
interface DELETE_GRN_ACTION {
  type: GRN_ACTION_TYPES.DELETE_GRN // Action type for deleting an GRN.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for fetching all GRNs.
interface FETCH_ALL_GRN_ACTION {
  type: GRN_ACTION_TYPES.FETCH_ALL_GRN // Action type for fetching all GRNs.
  payload: GRN_STATE[] // Payload containing the fetched state array for GRNs.
}

// Action for fetching trashed GRNs.
interface FETCH_TRASH_GRN_ACTION {
  type: GRN_ACTION_TYPES.FETCH_TRASH_GRNS // Action type for fetching trashed GRNs.
  payload: GRN_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single GRN.
interface FETCH_GRN_ACTION {
  type: GRN_ACTION_TYPES.FETCH_GRN // Action type for fetching a single GRN.
  payload: GRN_STATE[] // Payload containing the fetched GRN state.
}

// Action for hard deleting multiple GRNs.
interface MULTIHARD_DELETE_GRN_ACTION {
  type: GRN_ACTION_TYPES.MULTIHARD_DELETE_GRN // Action type for hard deleting GRNs.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple GRNs.
interface MULTISOFT_DELETE_GRN_ACTION {
  type: GRN_ACTION_TYPES.MULTISOFT_DELETE_GRN // Action type for soft deleting GRNs.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple GRNs.
interface MULTI_RECOVER_GRN_ACTION {
  type: GRN_ACTION_TYPES.MULTI_RECOVER_GRN // Action type for recovering multiple GRNs.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for recovering a single GRN.
interface SINGLE_RECOVER_GRN_ACTION {
  type: GRN_ACTION_TYPES.SINGLE_RECOVER_GRN // Action type for recovering a single GRN.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for creating a new GRNLIST.
interface CREATE_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.CREATE_GRNLIST // Action type for creating an GRNLIST.
  payload: GRN_STATE[] // Payload containing the state array for GRNLISTs.
}

// Action for updating an existing GRNLIST.
interface UPDATE_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.UPDATE_GRNLIST // Action type for updating an GRNLIST.
  payload: GRN_STATE[] // Payload containing the updated state array for GRNLISTs.
}

// Action for deleting an GRNLIST.
interface DELETE_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.DELETE_GRNLIST // Action type for deleting an GRNLIST.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for fetching all GRNLISTs.
interface FETCH_ALL_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.FETCH_ALL_GRNLIST // Action type for fetching all GRNLISTs.
  payload: GRN_STATE[] // Payload containing the fetched state array for GRNLISTs.
}

// Action for fetching trashed GRNLISTs.
interface FETCH_TRASH_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.FETCH_TRASH_GRNLISTS // Action type for fetching trashed GRNLISTs.
  payload: GRN_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single GRNLIST.
interface FETCH_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.FETCH_GRNLIST // Action type for fetching a single GRNLIST.
  payload: GRN_STATE[] // Payload containing the fetched GRNLIST state.
}

// Action for hard deleting multiple GRNLISTs.
interface MULTIHARD_DELETE_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.MULTIHARD_DELETE_GRNLIST // Action type for hard deleting GRNLISTs.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple GRNLISTs.
interface MULTISOFT_DELETE_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.MULTISOFT_DELETE_GRNLIST // Action type for soft deleting GRNLISTs.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple GRNLISTs.
interface MULTI_RECOVER_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.MULTI_RECOVER_GRNLIST // Action type for recovering multiple GRNLISTs.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Action for recovering a single GRNLIST.
interface SINGLE_RECOVER_GRNLIST_ACTION {
  type: GRN_ACTION_TYPES.SINGLE_RECOVER_GRNLIST // Action type for recovering a single GRNLIST.
  payload?: GRN_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to GRNs.
export type ACTION_GRN =
  | CREATE_GRN_ACTION // Represents creating an GRN.
  | UPDATE_GRN_ACTION // Represents updating an GRN.
  | DELETE_GRN_ACTION // Represents deleting an GRN.
  | FETCH_ALL_GRN_ACTION // Represents fetching all GRNs.
  | MULTIHARD_DELETE_GRN_ACTION // Represents hard deleting multiple GRNs.
  | MULTISOFT_DELETE_GRN_ACTION // Represents soft deleting multiple GRNs.
  | MULTI_RECOVER_GRN_ACTION // Represents recovering multiple GRNs.
  | SINGLE_RECOVER_GRN_ACTION // Represents recovering a single GRN.
  | FETCH_GRN_ACTION // Represents fetching a single GRN.
  | FETCH_TRASH_GRN_ACTION // Represents fetching trashed GRNs.
  | CREATE_GRNLIST_ACTION // Represents creating an GRNLIST.
  | UPDATE_GRNLIST_ACTION // Represents updating an GRNLIST.
  | DELETE_GRNLIST_ACTION // Represents deleting an GRNLIST.
  | FETCH_ALL_GRNLIST_ACTION // Represents fetching all GRNLISTs.
  | MULTIHARD_DELETE_GRNLIST_ACTION // Represents hard deleting multiple GRNLISTs.
  | MULTISOFT_DELETE_GRNLIST_ACTION // Represents soft deleting multiple GRNLISTs.
  | MULTI_RECOVER_GRNLIST_ACTION // Represents recovering multiple GRNLISTs.
  | SINGLE_RECOVER_GRNLIST_ACTION // Represents recovering a single GRNLIST.
  | FETCH_GRNLIST_ACTION // Represents fetching a single GRNLIST.
  | FETCH_TRASH_GRNLIST_ACTION // Represents fetching trashed GRNLISTs.

