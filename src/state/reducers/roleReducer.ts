import { ACTION_ROLE, ROLE_STATE } from "../actions/actionRole";
import { ROLE_ACTION_TYPES } from "../actiontypes";

const initialState = {
  rolestate: [],
  roletrashstate: [],
  rolenamestate:[],
  loading: false,
  total: 0,
};

export const ROLE_REDUCER = (
  state: ROLE_STATE = initialState,
  action: ACTION_ROLE
) => {
  switch (action.type) {
    case ROLE_ACTION_TYPES.CREATE_ROLE:
      return {
        ...state,
        rolestate: [...state.rolestate, action.payload],
      };

    case ROLE_ACTION_TYPES.UPDATE_ROLE:
      return {
        ...state,
        rolestate: state.rolestate.map((role) => {
          //@ts-expect-error
          return role.id == action.payload[1].id ? action.payload[1] : role;
        }),
      };
    case ROLE_ACTION_TYPES.FETCH_ALL_ROLE:
      return {
        ...state,
        rolestate: action.payload[0],
        total: action.payload[1],
      };
    case ROLE_ACTION_TYPES.FETCH_TRASH_ROLES:
      return {
        ...state,
        roletrashstate: action.payload[0],
        total: action.payload[1],
      };
    case ROLE_ACTION_TYPES.FETCH_ROLE:
      return {
        ...state,
        rolenamestate: action.payload,
      };
    
      
    case ROLE_ACTION_TYPES.FETCH_BY_ID_ROLE:
      return {
        ...state,
        rolestate: action.payload,
      };
    case ROLE_ACTION_TYPES.FETCH_ROLE_BYID:
      return {
        ...state,
        rolestate: action.payload,
      };
    case ROLE_ACTION_TYPES.DELETE_ROLE:
      return {
        ...state,
        rolestate: state.rolestate.filter(
          (
            role //@ts-ignore
          ) => role.id != action.payload
        ),
      };
      case ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE:
        return {
          ...state,
          roletrashstate: state.roletrashstate.filter(
            (
              role //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return role.id != e;
            })
          ),
        };
    case ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE:
        return {
          ...state,
          rolestate: state.rolestate.filter(
            (
              role //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return role.id != e;
            })
          ),
        };
    case ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE:
        return {
          ...state,
          roletrashstate: state.roletrashstate.filter(
            (
              role //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return role.id != e;
            })
          ),
        };
    case ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE:
      return {
        ...state,
        roletrashstate: state.roletrashstate.filter(
          (
            role //@ts-ignore
          ) => role.id != action.payload
        ),
      };


    default:
      return state;
  }
};
