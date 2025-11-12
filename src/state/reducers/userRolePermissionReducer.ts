import { ACTION_USERROLEPERMISSION, USERROLEPERMISSION_STATE } from "../actions/actionUserRolePermission";
import { USERROLEPERMISSION_ACTION_TYPES } from "../actiontypes";

const initialState = {
  userrolepermissionstate: [],
  userrolenamestate: [],
  loading: false,
  total: 0,
};

export const USERROLEPERMISSION_REDUCER = (
  state: USERROLEPERMISSION_STATE = initialState,
  action: ACTION_USERROLEPERMISSION
) => {
  switch (action.type) {
    case USERROLEPERMISSION_ACTION_TYPES.CREATE_USERROLEPERMISSION:
      return {
        ...state,
        userrolepermissionstate: state.userrolepermissionstate.filter(
          (
            userRolePermission //@ts-ignore
          ) => userRolePermission.permissionId != action.payload
        ),
        
      };

    case USERROLEPERMISSION_ACTION_TYPES.UPDATE_USERROLEPERMISSION:
      return {
        ...state,
        userrolepermissionstate: state.userrolepermissionstate.map((userRolePermission) =>
          {
          //@ts-expect-error
            return userRolePermission.permissionId == action.payload[1].permissionId
              ? action.payload[1]
              : userRolePermission;
          }
        ),
      };
    case USERROLEPERMISSION_ACTION_TYPES.DELETE_USERROLEPERMISSION:
      return {
        ...state,
        userrolepermissionstate: state.userrolepermissionstate.filter(
          (
            userRolePermission //@ts-ignore
          ) => userRolePermission.permissionId != action.payload
        ),
      };
    case USERROLEPERMISSION_ACTION_TYPES.FETCH_ALL_USERROLEPERMISSION:
      return {
        ...state,
        userrolepermissionstate: action.payload[0],
        total: action.payload[1],
      };
   
    case USERROLEPERMISSION_ACTION_TYPES.FETCH_BY_ID_USERROLEPERMISSION:
      return {
        ...state,
        userrolepermissionstate: action.payload,
      };
    default:
      return state;
  }
};
