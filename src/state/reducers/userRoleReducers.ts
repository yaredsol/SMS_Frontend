import { ACTION_USERROLE, USERROLE_STATE } from "../actions/actionUserRole";
import { USERROLE_ACTION_TYPES } from "../actiontypes";

const initialState = {
  userrolestate: [],
  userroletrashstate: [],
  loading: false,
  total: 0,
};

export const USERROLE_REDUCER = (
  state: USERROLE_STATE = initialState,
  action: ACTION_USERROLE
) => {
  switch (action.type) {
    case USERROLE_ACTION_TYPES.CREATE_USERROLE:
      return {
        ...state,
        userrolestate: [...state.userrolestate,action.payload],
      };

    case USERROLE_ACTION_TYPES.UPDATE_USERROLE:
      return {
        ...state,
        userrolestate: state.userrolestate.map((userRole) =>
          {
          //@ts-expect-error
            return userRole.id == action.payload[1].id
              ? action.payload[1]
              : userRole;
          }
        ),
      };
    case USERROLE_ACTION_TYPES.DELETE_USERROLE:
      return {
        ...state,
        userrolestate: state.userrolestate.filter(
          (
            userRole //@ts-ignore
          ) => userRole.roleId != action.payload
        ),
      };
    case USERROLE_ACTION_TYPES.FETCH_ALL_USERROLE:
      return {
        ...state,
        userrolestate: action.payload[0],
        total: action.payload[1],
      };
    case USERROLE_ACTION_TYPES.FETCH_TRASH_USERROLES:
      return {
        ...state,
        userroletrashstate: action.payload[0],
        total: action.payload[1],
      };
    case USERROLE_ACTION_TYPES.FETCH_BY_ID_USERROLE:
      return {
        ...state,
        userrolestate: action.payload,
      };
    case USERROLE_ACTION_TYPES.FETCH_USER_ROLE:
      return {
        ...state,
        userrolestate: action.payload[0],
      };

    case USERROLE_ACTION_TYPES.FETCH_BY_USERID:
      return {
        ...state,
        userrolestate: action.payload,
      };
      case USERROLE_ACTION_TYPES.MULTIHARD_DELETE_USERROLE:
        return {
          ...state,
          userroletrashstate: state.userroletrashstate.filter(
            (
              userRole //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return userRole.id != e;
            })
          ),
        };
    case USERROLE_ACTION_TYPES.MULTISOFT_DELETE_USERROLE:
        return {
          ...state,
          userrolestate: state.userrolestate.filter(
            (
              userRole //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return userRole.id != e;
            })
          ),
        };
    case USERROLE_ACTION_TYPES.MULTI_RECOVER_USERROLE:
        return {
          ...state,
          userroletrashstate: state.userroletrashstate.filter(
            (
              userRole //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return userRole.id != e;
            })
          ),
        };
    case USERROLE_ACTION_TYPES.SINGLE_RECOVER_USERROLE:
      return {
        ...state,
        userroletrashstate: state.userroletrashstate.filter(
          (
            userRole //@ts-ignore
          ) => userRole.id != action.payload
        ),
      };

    default:
      return state;
  }
};
