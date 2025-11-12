import { ACTION_FIXED_ITEM, FIXED_ITEM_STATE } from '../actions/actionFixedItem' 
import { FIXED_ITEM_ACTION_TYPES } from '../actiontypes' 

const initialState = {
  fixeditemstate: [], // Holds the list of active fixeditems.
  fixeditemtrashstate: [], // Holds the list of trashed fixeditems.
  fixeditemnamestate: [], // Holds the list of fixeditem names.
  loading: false, // Indicates if data is being loaded.
  total: 0, // Total count of fixeditems.
}

export const FIXED_ITEM_REDUCER = (
  state: FIXED_ITEM_STATE = initialState, 
  action: ACTION_FIXED_ITEM 
) => {
  switch (action.type) {
    case FIXED_ITEM_ACTION_TYPES.CREATE_FIXED_ITEM:
      return {
        ...state,
        fixeditemstate: [...state.fixeditemstate, action.payload], // Add a new fixeditem to the list.
      }

    case FIXED_ITEM_ACTION_TYPES.UPDATE_FIXED_ITEM:
      return {
        ...state,
        fixeditemstate: state.fixeditemstate.map((FIXED_ITEM) => {
          // Update an existing fixeditem based on its id.
          //@ts-expect-error Ensure the type of action.payload[1] matches the expected FIXED_ITEM structure.
          return FIXED_ITEM.id == action.payload[1].id ? action.payload[1] : FIXED_ITEM
        }),
      }

    case FIXED_ITEM_ACTION_TYPES.DELETE_FIXED_ITEM:
      return {
        ...state,
        fixeditemstate: state.fixeditemstate.filter(
          (
            FIXED_ITEM //@ts-ignore Ensure FIXED_ITEM.id exists and matches the expected structure.
          ) => FIXED_ITEM.id != action.payload
        ),
      }

    case FIXED_ITEM_ACTION_TYPES.FETCH_ALL_FIXED_ITEM:
      return {
        ...state,
        fixeditemstate: action.payload[0], // Set the list of fixeditems.
        total: action.payload[1], // Update the total count of fixeditems.
      }

    case FIXED_ITEM_ACTION_TYPES.FETCH_TRASH_FIXED_ITEMS:
      return {
        ...state,
        fixeditemtrashstate: action.payload[0], // Set the list of trashed fixeditems.
        total: action.payload[1], // Update the total count of trashed fixeditems.
      }

    case FIXED_ITEM_ACTION_TYPES.FETCH_FIXED_ITEM:
      return {
        ...state,
        fixeditemnamestate: action.payload, // Set the list of fixeditem names.
      }

    case FIXED_ITEM_ACTION_TYPES.MULTIHARD_DELETE_FIXED_ITEM:
      return {
        ...state,
        fixeditemtrashstate: state.fixeditemtrashstate.filter((FIXED_ITEM) =>
          // Remove multiple fixeditems from the trash based on their ids.
          //@ts-ignore Ensure FIXED_ITEM.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return FIXED_ITEM.id != e
          })
        ),
      }

    case FIXED_ITEM_ACTION_TYPES.MULTISOFT_DELETE_FIXED_ITEM:
      return {
        ...state,
        fixeditemstate: state.fixeditemstate.filter((FIXED_ITEM) =>
          // Soft-delete multiple fixeditems by filtering them out of active state.
          //@ts-ignore Ensure FIXED_ITEM.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return FIXED_ITEM.id != e
          })
        ),
      }

    case FIXED_ITEM_ACTION_TYPES.MULTI_RECOVER_FIXED_ITEM:
      return {
        ...state,
        fixeditemtrashstate: state.fixeditemtrashstate.filter((FIXED_ITEM) =>
          // Recover multiple fixeditems by filtering them out of the trash state.
          //@ts-ignore Ensure FIXED_ITEM.id matches the structure and type of elements in action.payload[0].
          action.payload[0].every(function (e) {
            return FIXED_ITEM.id != e
          })
        ),
      }

    case FIXED_ITEM_ACTION_TYPES.SINGLE_RECOVER_FIXED_ITEM:
      return {
        ...state,
        fixeditemtrashstate: state.fixeditemtrashstate.filter(
          (
            FIXED_ITEM //@ts-ignore Ensure FIXED_ITEM.id matches the structure and type of action.payload.
          ) => FIXED_ITEM.id != action.payload
        ),
      }

    default:
      return state // Return the current state if the action type is not recognized.
  }
}
