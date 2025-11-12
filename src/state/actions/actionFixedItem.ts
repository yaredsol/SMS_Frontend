import { FIXED_ITEM_ACTION_TYPES } from '../actiontypes'

// Define the structure of the application's state for fixed itemss.
export interface FIXED_ITEM_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  fixeditemstate: FIXED_ITEM[] // Array of active fixed fixeditemsss.
  fixeditemtrashstate: FIXED_ITEM[] // Array of trashed fixed fixeditemsss.
  fixeditemnamestate: FIXED_ITEM[] // Array of fixed items names.
}

// Define the structure of an individual fixed items.
export interface FIXED_ITEM {
  id: number
  name: string
  description: string
  itemTypeId: string
  unitOfMesurment:any
}

// Action interfaces define the type and payload for each action.

// Action for creating a new fixed items.
interface CREATE_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.CREATE_FIXED_ITEM // Action type for creating an fixed items.
  payload: FIXED_ITEM_STATE[] // Payload containing the state array for fixed itemss.
}

// Action for updating an existing fixed items.
interface UPDATE_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.UPDATE_FIXED_ITEM // Action type for updating an fixed items.
  payload: FIXED_ITEM_STATE[] // Payload containing the updated state array for fixed itemss.
}

// Action for deleting an fixed items.
interface DELETE_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.DELETE_FIXED_ITEM // Action type for deleting an fixed items.
  payload?: FIXED_ITEM_STATE[] // Optional payload for state changes.
}

// Action for fetching all fixed itemss.
interface FETCH_ALL_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.FETCH_ALL_FIXED_ITEM // Action type for fetching all fixed itemss.
  payload: FIXED_ITEM_STATE[] // Payload containing the fetched state array for fixed itemss.
}

// Action for fetching trashed fixed itemss.
interface FETCH_TRASH_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.FETCH_TRASH_FIXED_ITEMS // Action type for fetching trashed fixed itemss.
  payload: FIXED_ITEM_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single fixed items.
interface FETCH_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.FETCH_FIXED_ITEM // Action type for fetching a single fixed items.
  payload: FIXED_ITEM_STATE[] // Payload containing the fetched fixed items state.
}

// Action for hard deleting multiple fixed itemss.
interface MULTIHARD_DELETE_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.MULTIHARD_DELETE_FIXED_ITEM // Action type for hard deleting items.
  payload?: FIXED_ITEM_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple fixed itemss.
interface MULTISOFT_DELETE_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.MULTISOFT_DELETE_FIXED_ITEM // Action type for soft deleting fixed itemss.
  payload?: FIXED_ITEM_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple fixed itemss.
interface MULTI_RECOVER_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.MULTI_RECOVER_FIXED_ITEM // Action type for recovering multiple fixed itemss.
  payload?: FIXED_ITEM_STATE[] // Optional payload for state changes.
}

// Action for recovering a single fixed items.
interface SINGLE_RECOVER_FIXED_ITEM_ACTION {
  type: FIXED_ITEM_ACTION_TYPES.SINGLE_RECOVER_FIXED_ITEM // Action type for recovering a single fixed items.
  payload?: FIXED_ITEM_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to fixed itemss.
export type ACTION_FIXED_ITEM =
  | CREATE_FIXED_ITEM_ACTION // Represents creating an fixed items.
  | UPDATE_FIXED_ITEM_ACTION // Represents updating an fixed items.
  | DELETE_FIXED_ITEM_ACTION // Represents deleting an fixed items.
  | FETCH_ALL_FIXED_ITEM_ACTION // Represents fetching all fixed itemss.
  | MULTIHARD_DELETE_FIXED_ITEM_ACTION // Represents hard deleting multiple fixed itemss.
  | MULTISOFT_DELETE_FIXED_ITEM_ACTION // Represents soft deleting multiple fixed itemss.
  | MULTI_RECOVER_FIXED_ITEM_ACTION // Represents recovering multiple fixed itemss.
  | SINGLE_RECOVER_FIXED_ITEM_ACTION // Represents recovering a single fixed items.
  | FETCH_FIXED_ITEM_ACTION // Represents fetching a single fixed items.
  | FETCH_TRASH_FIXED_ITEM_ACTION // Represents fetching trashed fixed itemss.
