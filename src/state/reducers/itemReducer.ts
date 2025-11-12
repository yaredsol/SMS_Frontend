import { ACTION_ITEM, ITEM_STATE } from '../actions/actionItem' 
import { ITEM_ACTION_TYPES } from '../actiontypes' 

const initialState = {
  itemstate: [], // Holds the list of active items.
  itemtrashstate: [], // Holds the list of trashed items.
  itemnamestate: [], // Holds the list of item names.
  accessoryitemstate:[],
  loading: false, // Indicates if data is being loaded.
  total: 0, // Total count of items.
}

export const ITEM_REDUCER = (
  state: ITEM_STATE = initialState, 
  action: ACTION_ITEM 
) => {
  switch (action.type) {
    case ITEM_ACTION_TYPES.CREATE_ITEM:
      return {
        ...state,
        itemstate: [...state.itemstate, action.payload], // Add a new item to the list.
      }

    case ITEM_ACTION_TYPES.UPDATE_ITEM:
      return {
        ...state,
        itemstate: state.itemstate.map((ITEM) => {
          // Update an existing item based on its id.
          //@ts-expect-error Ensure the type of action.payload[1] matches the expected ITEM structure.
          return ITEM.id == action.payload[1].id ? action.payload[1] : ITEM
        }),
      }

    case ITEM_ACTION_TYPES.DELETE_ITEM:
      return {
        ...state,
        itemstate: state.itemstate.filter(
          (
            ITEM //@ts-ignore Ensure ITEM.id exists and matches the expected structure.
          ) => ITEM.id != action.payload
        ),
      }

    case ITEM_ACTION_TYPES.FETCH_ALL_ITEM:
      return {
        ...state,
        itemstate: action.payload[0], // Set the list of items.
        total: action.payload[1], // Update the total count of items.
      }
      case ITEM_ACTION_TYPES.FETCH_ACCESSORY_ITEM:
        return {
          ...state,
          accessoryitemstate: action.payload[0], // Set the list of items.
          total: action.payload[1], // Update the total count of items.
        }
    case ITEM_ACTION_TYPES.FETCH_TRASH_ITEMS:
      return {
        ...state,
        itemtrashstate: action.payload[0], // Set the list of trashed items.
        total: action.payload[1], // Update the total count of trashed items.
      }

    case ITEM_ACTION_TYPES.FETCH_ITEM:
      return {
        ...state,
        itemnamestate: action.payload, // Set the list of item names.
      }

    case ITEM_ACTION_TYPES.MULTIHARD_DELETE_ITEM:
      return {
        ...state,
        itemtrashstate: state.itemtrashstate.filter((ITEM) =>
          // Remove multiple items from the trash based on their ids.
          //@ts-ignore Ensure ITEM.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return ITEM.id != e
          })
        ),
      }

    case ITEM_ACTION_TYPES.MULTISOFT_DELETE_ITEM:
      return {
        ...state,
        itemstate: state.itemstate.filter((ITEM) =>
          // Soft-delete multiple items by filtering them out of active state.
          //@ts-ignore Ensure ITEM.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return ITEM.id != e
          })
        ),
      }

    case ITEM_ACTION_TYPES.MULTI_RECOVER_ITEM:
      return {
        ...state,
        itemtrashstate: state.itemtrashstate.filter((ITEM) =>
          // Recover multiple items by filtering them out of the trash state.
          //@ts-ignore Ensure ITEM.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return ITEM.id != e
          })
        ),
      }

    case ITEM_ACTION_TYPES.SINGLE_RECOVER_ITEM:
      return {
        ...state,
        itemtrashstate: state.itemtrashstate.filter(
          (
            ITEM //@ts-ignore Ensure ITEM.id matches the structure and type of action.payload.
          ) => ITEM.id != action.payload
        ),
      }

    default:
      return state // Return the current state if the action type is not recognized.
  }
}
