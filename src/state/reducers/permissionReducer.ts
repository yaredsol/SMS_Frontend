import {
  ACTION_PERMISSION,
  PERMISSION_STATE,
} from "../actions/actionPermission";
import { PERMISSION_ACTION_TYPES } from "../actiontypes";

const initialState = {
  permissionstate: [],
  permissiontrashstate: [],
  permissionnamestate: [],
  loading: false,
  total: 0,
};

export const PERMISSION_REDUCER = (
  state: PERMISSION_STATE = initialState,
  action: ACTION_PERMISSION
) => {
  switch (action.type) {
    case PERMISSION_ACTION_TYPES.CREATE_PERMISSION:
      return {
        ...state,
        permissionstate: [...state.permissionstate, action.payload[0]],
      };

    case PERMISSION_ACTION_TYPES.UPDATE_PERMISSION:
      return {
        ...state,
        permissionstate: state.permissionstate.map((permissions: any) => {
          //@ts-expect-error
          return permissions.id == action.payload[1].id
            ? action.payload[1]
            : permissions;
        }),
      };
    case PERMISSION_ACTION_TYPES.DELETE_PERMISSION:
      return {
        ...state,
        permissionstate: state.permissionstate.filter(
          (
            permissions //@ts-ignore
          ) => permissions.id != action.payload
        ),
      };
    case PERMISSION_ACTION_TYPES.FETCH_ALL_PERMISSION:
      return {
        ...state,
        permissionstate: action.payload[0],
        total: action.payload[1],
      };

    case PERMISSION_ACTION_TYPES.FETCH_TRASH_PERMISTIONS:
      return {
        ...state,
        permissiontrashstate: action.payload[0],
        total: action.payload[1],
      };

    case PERMISSION_ACTION_TYPES.FETCH_PERMISSION:
      return {
        ...state,
        permissionnamestate: action.payload,
      };
    case PERMISSION_ACTION_TYPES.FETCH_PERMISSION_BYPRIV:
      return {
        ...state,
        permissionnamestate: action.payload,
      };
    case PERMISSION_ACTION_TYPES.FETCH_BY_ID_PERMISSION:
      return {
        ...state,
        permissionstate: action.payload,
      };
    case PERMISSION_ACTION_TYPES.MULTIHARD_DELETE_PERMISSION:
      return {
        ...state,
        permissiontrashstate: state.permissiontrashstate.filter(
          (
            permissions //@ts-ignore
          ) =>
            action.payload[0].every(function (e) {
              return permissions.id != e;
            })
        ),
      };
    case PERMISSION_ACTION_TYPES.MULTISOFT_DELETE_PERMISSION:
      return {
        ...state,
        permissionstate: state.permissionstate.filter(
          (
            permissions //@ts-ignore
          ) =>
            action.payload[0].every(function (e) {
              return permissions.id != e;
            })
        ),
      };
    case PERMISSION_ACTION_TYPES.MULTI_RECOVER_PERMISSION:
      return {
        ...state,
        permissiontrashstate: state.permissiontrashstate.filter(
          (
            permissions //@ts-ignore
          ) =>
            action.payload[0].every(function (e) {
              return permissions.id != e;
            })
        ),
      };
    case PERMISSION_ACTION_TYPES.SINGLE_RECOVER_PERMISSION:
      return {
        ...state,
        permissiontrashstate: state.permissiontrashstate.filter(
          (
            permissions //@ts-ignore
          ) => permissions.id != action.payload
        ),
      };

    default:
      return state;
  }
};
