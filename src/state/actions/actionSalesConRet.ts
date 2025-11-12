import { SELS_ON_CONSIGNMENT_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for SELS_ON_CONSIGNMENTs.
export interface SELS_ON_CONSIGNMENT_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  salesonconsignmentstate: SELS_ON_CONSIGNMENT[] // Array of active SELS_ON_CONSIGNMENTs.
  salesonconsignmenttrashstate: SELS_ON_CONSIGNMENT[] // Array of trashed SELS_ON_CONSIGNMENTs.
  salesonconsignmentnamestate: SELS_ON_CONSIGNMENT[] // Array of SELS_ON_CONSIGNMENT names.
  salesonconsignmentliststate: SELS_ON_CONSIGNMENT[] // Array of active SELS_ON_CONSIGNMENTs.
  salesonconsignmentlisttrashstate: SELS_ON_CONSIGNMENT[] // Array of trashed SELS_ON_CONSIGNMENTs.
  salesonconsignmentlistnamestate: SELS_ON_CONSIGNMENT[] // Array of SELS_ON_CONSIGNMENT names.
}

// Define the structure of an individual SELS_ON_CONSIGNMENT.
export interface SELS_ON_CONSIGNMENT {
  id: number
  consignee: string
  total: string
  date: any
  deliveredBy: any
  receivedBy: any
}

// Action interfaces define the type and payload for each action.

// Action for creating a new SELS_ON_CONSIGNMENT.
interface CREATE_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.CREATE_SELS_ON_CONSIGNMENT // Action type for creating an SELS_ON_CONSIGNMENT.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the state array for SELS_ON_CONSIGNMENTs.
}

// Action for updating an existing SELS_ON_CONSIGNMENT.
interface UPDATE_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.UPDATE_SELS_ON_CONSIGNMENT // Action type for updating an SELS_ON_CONSIGNMENT.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the updated state array for SELS_ON_CONSIGNMENTs.
}

// Action for deleting an SELS_ON_CONSIGNMENT.
interface DELETE_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.DELETE_SELS_ON_CONSIGNMENT // Action type for deleting an SELS_ON_CONSIGNMENT.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for fetching all SELS_ON_CONSIGNMENTs.
interface FETCH_ALL_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_ALL_SELS_ON_CONSIGNMENT // Action type for fetching all SELS_ON_CONSIGNMENTs.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the fetched state array for SELS_ON_CONSIGNMENTs.
}

// Action for fetching trashed SELS_ON_CONSIGNMENTs.
interface FETCH_TRASH_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_TRASH_SELS_ON_CONSIGNMENTS // Action type for fetching trashed SELS_ON_CONSIGNMENTs.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single SELS_ON_CONSIGNMENT.
interface FETCH_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_SELS_ON_CONSIGNMENT // Action type for fetching a single SELS_ON_CONSIGNMENT.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the fetched SELS_ON_CONSIGNMENT state.
}

// Action for hard deleting multiple SELS_ON_CONSIGNMENTs.
interface MULTIHARD_DELETE_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.MULTIHARD_DELETE_SELS_ON_CONSIGNMENT // Action type for hard deleting SELS_ON_CONSIGNMENTs.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple SELS_ON_CONSIGNMENTs.
interface MULTISOFT_DELETE_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.MULTISOFT_DELETE_SELS_ON_CONSIGNMENT // Action type for soft deleting SELS_ON_CONSIGNMENTs.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple SELS_ON_CONSIGNMENTs.
interface MULTI_RECOVER_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.MULTI_RECOVER_SELS_ON_CONSIGNMENT // Action type for recovering multiple SELS_ON_CONSIGNMENTs.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for recovering a single SELS_ON_CONSIGNMENT.
interface SINGLE_RECOVER_SELS_ON_CONSIGNMENT_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.SINGLE_RECOVER_SELS_ON_CONSIGNMENT // Action type for recovering a single SELS_ON_CONSIGNMENT.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for creating a new SELS_ON_CONSIGNMENTLIST.
interface CREATE_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.CREATE_SELS_ON_CONSIGNMENTLIST // Action type for creating an SELS_ON_CONSIGNMENTLIST.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the state array for SELS_ON_CONSIGNMENTLISTs.
}

// Action for updating an existing SELS_ON_CONSIGNMENTLIST.
interface UPDATE_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.UPDATE_SELS_ON_CONSIGNMENTLIST // Action type for updating an SELS_ON_CONSIGNMENTLIST.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the updated state array for SELS_ON_CONSIGNMENTLISTs.
}

// Action for deleting an SELS_ON_CONSIGNMENTLIST.
interface DELETE_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.DELETE_SELS_ON_CONSIGNMENTLIST // Action type for deleting an SELS_ON_CONSIGNMENTLIST.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for fetching all SELS_ON_CONSIGNMENTLISTs.
interface FETCH_ALL_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_ALL_SELS_ON_CONSIGNMENTLIST // Action type for fetching all SELS_ON_CONSIGNMENTLISTs.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the fetched state array for SELS_ON_CONSIGNMENTLISTs.
}

// Action for fetching trashed SELS_ON_CONSIGNMENTLISTs.
interface FETCH_TRASH_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_TRASH_SELS_ON_CONSIGNMENTLISTS // Action type for fetching trashed SELS_ON_CONSIGNMENTLISTs.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single SELS_ON_CONSIGNMENTLIST.
interface FETCH_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.FETCH_SELS_ON_CONSIGNMENTLIST // Action type for fetching a single SELS_ON_CONSIGNMENTLIST.
  payload: SELS_ON_CONSIGNMENT_STATE[] // Payload containing the fetched SELS_ON_CONSIGNMENTLIST state.
}

// Action for hard deleting multiple SELS_ON_CONSIGNMENTLISTs.
interface MULTIHARD_DELETE_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.MULTIHARD_DELETE_SELS_ON_CONSIGNMENTLIST // Action type for hard deleting SELS_ON_CONSIGNMENTLISTs.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple SELS_ON_CONSIGNMENTLISTs.
interface MULTISOFT_DELETE_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.MULTISOFT_DELETE_SELS_ON_CONSIGNMENTLIST // Action type for soft deleting SELS_ON_CONSIGNMENTLISTs.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple SELS_ON_CONSIGNMENTLISTs.
interface MULTI_RECOVER_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.MULTI_RECOVER_SELS_ON_CONSIGNMENTLIST // Action type for recovering multiple SELS_ON_CONSIGNMENTLISTs.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Action for recovering a single SELS_ON_CONSIGNMENTLIST.
interface SINGLE_RECOVER_SELS_ON_CONSIGNMENTLIST_ACTION {
  type: SELS_ON_CONSIGNMENT_ACTION_TYPES.SINGLE_RECOVER_SELS_ON_CONSIGNMENTLIST // Action type for recovering a single SELS_ON_CONSIGNMENTLIST.
  payload?: SELS_ON_CONSIGNMENT_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to SELS_ON_CONSIGNMENTs.
export type ACTION_SELS_ON_CONSIGNMENT =
  | CREATE_SELS_ON_CONSIGNMENT_ACTION // Represents creating an SELS_ON_CONSIGNMENT.
  | UPDATE_SELS_ON_CONSIGNMENT_ACTION // Represents updating an SELS_ON_CONSIGNMENT.
  | DELETE_SELS_ON_CONSIGNMENT_ACTION // Represents deleting an SELS_ON_CONSIGNMENT.
  | FETCH_ALL_SELS_ON_CONSIGNMENT_ACTION // Represents fetching all SELS_ON_CONSIGNMENTs.
  | MULTIHARD_DELETE_SELS_ON_CONSIGNMENT_ACTION // Represents hard deleting multiple SELS_ON_CONSIGNMENTs.
  | MULTISOFT_DELETE_SELS_ON_CONSIGNMENT_ACTION // Represents soft deleting multiple SELS_ON_CONSIGNMENTs.
  | MULTI_RECOVER_SELS_ON_CONSIGNMENT_ACTION // Represents recovering multiple SELS_ON_CONSIGNMENTs.
  | SINGLE_RECOVER_SELS_ON_CONSIGNMENT_ACTION // Represents recovering a single SELS_ON_CONSIGNMENT.
  | FETCH_SELS_ON_CONSIGNMENT_ACTION // Represents fetching a single SELS_ON_CONSIGNMENT.
  | FETCH_TRASH_SELS_ON_CONSIGNMENT_ACTION // Represents fetching trashed SELS_ON_CONSIGNMENTs.
  | CREATE_SELS_ON_CONSIGNMENTLIST_ACTION // Represents creating an SELS_ON_CONSIGNMENTLIST.
  | UPDATE_SELS_ON_CONSIGNMENTLIST_ACTION // Represents updating an SELS_ON_CONSIGNMENTLIST.
  | DELETE_SELS_ON_CONSIGNMENTLIST_ACTION // Represents deleting an SELS_ON_CONSIGNMENTLIST.
  | FETCH_ALL_SELS_ON_CONSIGNMENTLIST_ACTION // Represents fetching all SELS_ON_CONSIGNMENTLISTs.
  | MULTIHARD_DELETE_SELS_ON_CONSIGNMENTLIST_ACTION // Represents hard deleting multiple SELS_ON_CONSIGNMENTLISTs.
  | MULTISOFT_DELETE_SELS_ON_CONSIGNMENTLIST_ACTION // Represents soft deleting multiple SELS_ON_CONSIGNMENTLISTs.
  | MULTI_RECOVER_SELS_ON_CONSIGNMENTLIST_ACTION // Represents recovering multiple SELS_ON_CONSIGNMENTLISTs.
  | SINGLE_RECOVER_SELS_ON_CONSIGNMENTLIST_ACTION // Represents recovering a single SELS_ON_CONSIGNMENTLIST.
  | FETCH_SELS_ON_CONSIGNMENTLIST_ACTION // Represents fetching a single SELS_ON_CONSIGNMENTLIST.
  | FETCH_TRASH_SELS_ON_CONSIGNMENTLIST_ACTION // Represents fetching trashed SELS_ON_CONSIGNMENTLISTs.
