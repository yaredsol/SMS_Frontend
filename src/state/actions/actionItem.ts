import { ITEM_ACTION_TYPES } from '../actiontypes' 

// Define the structure of the application's state for items.
export interface ITEM_STATE {
  loading?: boolean // Indicates whether the application is loading data.
  itemstate: ITEM[] // Array of active items.
  itemtrashstate: ITEM[] // Array of trashed items.
  itemnamestate: ITEM[] // Array of item names.
  accessoryitemstate: ITEM[] // Array of item names.
}

// Define the structure of an individual item.
export interface ITEM {
  id: number
  name: string
  description: string
  itemTypeId: string
}

// Action interfaces define the type and payload for each action.

// Action for creating a new item.
interface CREATE_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.CREATE_ITEM // Action type for creating an item.
  payload: ITEM_STATE[] // Payload containing the state array for items.
}

// Action for updating an existing item.
interface UPDATE_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.UPDATE_ITEM // Action type for updating an item.
  payload: ITEM_STATE[] // Payload containing the updated state array for items.
}

// Action for deleting an item.
interface DELETE_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.DELETE_ITEM // Action type for deleting an item.
  payload?: ITEM_STATE[] // Optional payload for state changes.
}

// Action for fetching all items.
interface FETCH_ALL_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.FETCH_ALL_ITEM // Action type for fetching all items.
  payload: ITEM_STATE[] // Payload containing the fetched state array for items.
}

// Action for fetching all items.
interface FETCH_ACCESSORY_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.FETCH_ACCESSORY_ITEM // Action type for fetching all items.
  payload: ITEM_STATE[] // Payload containing the fetched state array for items.
}

// Action for fetching trashed items.
interface FETCH_TRASH_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.FETCH_TRASH_ITEMS // Action type for fetching trashed items.
  payload: ITEM_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single item.
interface FETCH_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.FETCH_ITEM // Action type for fetching a single item.
  payload: ITEM_STATE[] // Payload containing the fetched item state.
}

// Action for hard deleting multiple items.
interface MULTIHARD_DELETE_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.MULTIHARD_DELETE_ITEM // Action type for hard deleting items.
  payload?: ITEM_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple items.
interface MULTISOFT_DELETE_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.MULTISOFT_DELETE_ITEM // Action type for soft deleting items.
  payload?: ITEM_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple items.
interface MULTI_RECOVER_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.MULTI_RECOVER_ITEM // Action type for recovering multiple items.
  payload?: ITEM_STATE[] // Optional payload for state changes.
}

// Action for recovering a single item.
interface SINGLE_RECOVER_ITEM_ACTION {
  type: ITEM_ACTION_TYPES.SINGLE_RECOVER_ITEM // Action type for recovering a single item.
  payload?: ITEM_STATE[] // Optional payload for state changes.
}

// Union type for all possible actions related to items.
export type ACTION_ITEM =
  | CREATE_ITEM_ACTION // Represents creating an item.
  | UPDATE_ITEM_ACTION // Represents updating an item.
  | DELETE_ITEM_ACTION // Represents deleting an item.
  | FETCH_ALL_ITEM_ACTION // Represents fetching all items.
  | MULTIHARD_DELETE_ITEM_ACTION // Represents hard deleting multiple items.
  | MULTISOFT_DELETE_ITEM_ACTION // Represents soft deleting multiple items.
  | MULTI_RECOVER_ITEM_ACTION // Represents recovering multiple items.
  | SINGLE_RECOVER_ITEM_ACTION // Represents recovering a single item.
  | FETCH_ITEM_ACTION // Represents fetching a single item.
  | FETCH_TRASH_ITEM_ACTION // Represents fetching trashed items.
  |FETCH_ACCESSORY_ITEM_ACTION
