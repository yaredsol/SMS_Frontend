import { BINCARD_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for BINCARDs.
export interface BINCARD_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  bincardstate: BINCARD[] // Array of active BINCARDs.
  bincardnamestate: BINCARD[] // Array of BINCARD names.
  bincardliststate: BINCARD[] // Array of active BINCARDs.
  bincardlistnamestate: BINCARD[] // Array of BINCARD names.
  bincardlisttrashstate: BINCARD[] // Array of BINCARD names.
}

// Define the structure of an individual BINCARD.
export interface BINCARD {
  id: number
  location: number
  storeNumber: any
  date: any
  preparedBy: any
  approveddBy: any
  category: string
  itemId: string
  unitOfMeasurementId: string
}

// Action interfaces define the type and payload for each action.

// Action for updating an existing BINCARD.
interface UPDATE_BINCARD_ACTION {
  type: BINCARD_ACTION_TYPES.UPDATE_BINCARD // Action type for updating an BINCARD.
  payload: BINCARD_STATE[] // Payload containing the updated state array for BINCARDs.
}

// Action for fetching all BINCARDs.
interface FETCH_ALL_BINCARD_ACTION {
  type: BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD // Action type for fetching all BINCARDs.
  payload: BINCARD_STATE[] // Payload containing the fetched state array for BINCARDs.
}

// Action for fetching a single BINCARD.
interface FETCH_BINCARD_ACTION {
  type: BINCARD_ACTION_TYPES.FETCH_BINCARD // Action type for fetching a single BINCARD.
  payload: BINCARD_STATE[] // Payload containing the fetched BINCARD state.
}

// Action for creating a new BINCARD_LIST.
interface CREATE_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.CREATE_BINCARD_LIST // Action type for creating an BINCARD_LIST.
  payload: BINCARD_STATE[] // Payload containing the state array for BINCARD_LISTs.
}

// Action for updating an existing BINCARD_LIST.
interface UPDATE_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.UPDATE_BINCARD_LIST // Action type for updating an BINCARD_LIST.
  payload: BINCARD_STATE[] // Payload containing the updated state array for BINCARD_LISTs.
}

// Action for deleting an BINCARD_LIST.
interface DELETE_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.DELETE_BINCARD_LIST // Action type for deleting an BINCARD_LIST.
  payload?: BINCARD_STATE[] // Optional payload for state changes.
}

// Action for fetching all BINCARD_LISTs.
interface FETCH_ALL_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.FETCH_ALL_BINCARD_LIST // Action type for fetching all BINCARD_LISTs.
  payload: BINCARD_STATE[] // Payload containing the fetched state array for BINCARD_LISTs.
}

// Action for fetching trashed BINCARD_LISTs.
interface FETCH_TRASH_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.FETCH_TRASH_BINCARD_LISTS // Action type for fetching trashed BINCARD_LISTs.
  payload: BINCARD_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single BINCARD_LIST.
interface FETCH_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.FETCH_BINCARD_LIST // Action type for fetching a single BINCARD_LIST.
  payload: BINCARD_STATE[] // Payload containing the fetched BINCARD_LIST state.
}

// Action for hard deleting multiple BINCARD_LISTs.
interface MULTIHARD_DELETE_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.MULTIHARD_DELETE_BINCARD_LIST // Action type for hard deleting BINCARD_LISTs.
  payload?: BINCARD_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple BINCARD_LISTs.
interface MULTISOFT_DELETE_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.MULTISOFT_DELETE_BINCARD_LIST // Action type for soft deleting BINCARD_LISTs.
  payload?: BINCARD_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple BINCARD_LISTs.
interface MULTI_RECOVER_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.MULTI_RECOVER_BINCARD_LIST // Action type for recovering multiple BINCARD_LISTs.
  payload?: BINCARD_STATE[] // Optional payload for state changes.
}

// Action for recovering a single BINCARD_LIST.
interface SINGLE_RECOVER_BINCARD_LIST_ACTION {
  type: BINCARD_ACTION_TYPES.SINGLE_RECOVER_BINCARD_LIST // Action type for recovering a single BINCARD_LIST.
  payload?: BINCARD_STATE[] // Optional payload for state changes.
}
// Union type for all possible actions related to BINCARDs.
export type ACTION_BINCARD =
  | UPDATE_BINCARD_ACTION // Represents updating an BINCARD.
  | FETCH_ALL_BINCARD_ACTION // Represents fetching all BINCARDs.
  | FETCH_BINCARD_ACTION // Represents fetching a single BINCARD.
  | UPDATE_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | DELETE_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | FETCH_ALL_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | FETCH_TRASH_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | FETCH_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | MULTIHARD_DELETE_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | MULTISOFT_DELETE_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | MULTI_RECOVER_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
  | SINGLE_RECOVER_BINCARD_LIST_ACTION // Represents fetching a single BINCARD.
