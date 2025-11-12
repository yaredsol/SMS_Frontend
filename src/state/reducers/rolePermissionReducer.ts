import { ACTION_ROLEPERMISSION, ROLEPERMISSION_STATE } from "../actions/actionRolePermission";
import { ROLEPERMISSION_ACTION_TYPES } from "../actiontypes";

const initialState = {
 rolepermissionstate: [],
 rolepermissionnamestate: [],
  loading: false,
  total: 0,
};

export const ROLEPERMISSION_REDUCER = (
  state: ROLEPERMISSION_STATE = initialState,
  action: ACTION_ROLEPERMISSION
) => {
  switch (action.type) {
    case ROLEPERMISSION_ACTION_TYPES.CREATE_ROLEPERMISSION:
      return {
        ...state,
        rolepermissionstate: [...state.rolepermissionstate, action.payload],
      };

    case ROLEPERMISSION_ACTION_TYPES.DELETE_ROLEPERMISSION:
      return {
        ...state,
        rolepermissionstate: state.rolepermissionstate.filter(
          (
            rolepermission //@ts-ignore
          ) => rolepermission.id != action.payload
        ),
      };
    case ROLEPERMISSION_ACTION_TYPES.FETCH_ALL_ROLEPERMISSION:
      return {
        ...state,
        rolepermissionstate: action.payload[0],
        total: action.payload[1],
      };
    case ROLEPERMISSION_ACTION_TYPES.FETCH_BY_ID_ROLEPERMISSION:
      return {
        ...state,
        rolepermissionstate: action.payload,
      };
      case ROLEPERMISSION_ACTION_TYPES.MULTIHARD_DELETE_ROLEPERMISSION:
        return {
          ...state,
          rolepermissionstate: state.rolepermissionstate.filter(
            (
              rolepermission //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return rolepermission.id != e;
            })
          ),
        };
    default:
      return state;
  }
};