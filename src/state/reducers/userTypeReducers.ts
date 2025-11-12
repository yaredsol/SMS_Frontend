import { ACTION_USERTYPE, USERTYPE_STATE } from "../actions/actionUserType";
import { USERTYPE_ACTION_TYPES } from "../actiontypes";

const initialState = {
  usertypestate: [],
  usertypetrashstate:[],
  loading: false,
  total: 0,
};

export const USERTYPE_REDUCER = (
  state: USERTYPE_STATE = initialState,
  action: ACTION_USERTYPE
) => {
  switch (action.type) {
    case USERTYPE_ACTION_TYPES.CREATE_USERTYPE:
      return {
        ...state,
        usertypestate: [...state.usertypestate, action.payload],
      };

    case USERTYPE_ACTION_TYPES.UPDATE_USERTYPE:
      return {
        ...state,
        usertypestate: state.usertypestate.map((usertype) => {
          //@ts-expect-error
          return usertype.id == action.payload[1].id
            ? action.payload[1]
            : usertype;
        }),
      };
    case USERTYPE_ACTION_TYPES.DELETE_USERTYPE:
      return {
        ...state,
        usertypestate: state.usertypestate.filter(
          (
            usertype //@ts-ignore
          ) => usertype.id != action.payload
        ),
      };
      case USERTYPE_ACTION_TYPES.FETCH_ALL_USERTYPE:
        return {
          ...state,
          usertypestate: action.payload[0],
          total: action.payload[1],
        };
      case USERTYPE_ACTION_TYPES.FETCH_TRASH_USERTYPES:
          return {
            ...state,
            usertypetrashstate: action.payload[0],
            total: action.payload[1],
          };

    case USERTYPE_ACTION_TYPES.FETCH_USER_TYPE:
      return {
        ...state,
        usertypestate: action.payload,
      };

    case USERTYPE_ACTION_TYPES.FETCH_BY_ID_USERTYPE:
      return {
        ...state,
        usertypestate: action.payload,
      };

    case USERTYPE_ACTION_TYPES.FETCHUSERTYPE_BY_USERID:
      return {
        ...state,
        usertypestate: action.payload,
      };
      case USERTYPE_ACTION_TYPES.MULTIHARD_DELETE_USERTYPE:
        return {
          ...state,
          usertypetrashstate: state.usertypetrashstate.filter(
            (
              usertype //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return usertype.id != e;
            })
          ),
        };
    case USERTYPE_ACTION_TYPES.MULTISOFT_DELETE_USERTYPE:
        return {
          ...state,
          usertypestate: state.usertypestate.filter(
            (
              usertype //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return usertype.id != e;
            })
          ),
        };
    case USERTYPE_ACTION_TYPES.MULTI_RECOVER_USERTYPE:
        return {
          ...state,
          usertypetrashstate: state.usertypetrashstate.filter(
            (
              usertype //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return usertype.id != e;
            })
          ),
        };
    case USERTYPE_ACTION_TYPES.SINGLE_RECOVER_USERTYPE:
        return {
          ...state,
          usertypetrashstate: state.usertypetrashstate.filter(
            (
              usertype //@ts-ignore
            ) => usertype.id != action.payload
          ),
        };
    default:
      return state;
  }
};
