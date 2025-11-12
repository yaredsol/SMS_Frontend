import { USER_ACTION_TYPES } from "../actiontypes";

export const USERS_REDUCER = (state = {}, action: any) => {
  switch (action.type) {
    case USER_ACTION_TYPES.GETALL_REQUEST:
      return {
        loading: true,
      };
      
    case USER_ACTION_TYPES.GETALL_SUCCESS:
      return {
        items: action.USERS,
      };

    case USER_ACTION_TYPES.GETALL_FAILURE:
      return {
        error: action.error,
      };

    case USER_ACTION_TYPES.DELETE_REQUEST:
      return {
        ...state, //@ts-ignore
        items: state.items.map((user) =>
          user.id === action.id ? { ...user, deleting: true } : user
        ),
      };

    case USER_ACTION_TYPES.DELETE_SUCCESS:
      return {
        //@ts-expect-error
        items: state.items.filter((user) => user.id !== action.id),
      };
    case USER_ACTION_TYPES.DELETE_FAILURE:
      return {
        ...state,
        //@ts-ignore
        items: state.items.map((user) => {
          if (user.id === action.id) {
            const { deleting, ...userCopy } = user;
            return { ...userCopy, deleteError: action.error };
          }

          return user;
        }),
      };
      case USER_ACTION_TYPES.UPLOAD_FILE:
        return {
          ...state,
          items: action.payload,
        };
  
    default:
      return state;
  }
};

