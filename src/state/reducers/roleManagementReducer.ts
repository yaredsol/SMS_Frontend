import {
  ACTOIN_ROLE_MANAGEMENT,
  ROLE_MANAGEMENT_STATE,
} from "../actions/actionRoleManagement";
import { ROLE_MANAGEMENT_ACTION_TYPES } from "../actiontypes";

const initialState: ROLE_MANAGEMENT_STATE = {
  loading: false,
  userState: [],
  selectedUserState: undefined,
  permissionState: [],
};

export const ROLE_MANAGEMENT_REDUCER = (
  state: ROLE_MANAGEMENT_STATE = initialState,
  action: ACTOIN_ROLE_MANAGEMENT
) => {
  switch (action.type) {
    case ROLE_MANAGEMENT_ACTION_TYPES.GET_ALL_USER:
      return {
        ...state,
        userState: action.payload[0],
        total: action.payload[1],
      };

      case ROLE_MANAGEMENT_ACTION_TYPES.UPDATE_REQUIRED_OTP:
        return {
          ...state,
          userState: state.userState.map((userAccount) =>
            {
            //@ts-expect-error
              return userAccount.id == action.payload.id
                ? action.payload
                : userAccount;
            }
          ),
        };
      case ROLE_MANAGEMENT_ACTION_TYPES.DELETE_ROLE_MANAGEMENT:
        return {
          ...state,
          userState: state.userState.filter(
            (
              userAccount //@ts-ignore
            ) => userAccount.id != action.payload
          ),
        };

    case ROLE_MANAGEMENT_ACTION_TYPES.ACTIVATE_ACCOUNT:
      return {
        ...state,
        permissionState: state.permissionState.map((active) =>
        {
          return active.id == action.payload[1].id ? action.payload[1] : active;
        }
      ),
      };

    case ROLE_MANAGEMENT_ACTION_TYPES.BLOACKED_ACCOUNT:
      return {
        ...state,
        permissionState: state.permissionState.map((rolema) =>
        {
          return rolema.id == action.payload[1].id ? action.payload[1] : rolema;
        }
        ),
      };

    case ROLE_MANAGEMENT_ACTION_TYPES.DETAIL_USER_ROLE_MANAGEMENT:
      return {
        ...state,
        selectedUserState: action.payload,
      };
      case ROLE_MANAGEMENT_ACTION_TYPES.FETCH_BY_ID_ROLE_MANAGEMENT:
        return {
          ...state,
          userState: action.payload,
        }; 
        case ROLE_MANAGEMENT_ACTION_TYPES.MULTIHARD_DELETE_ROLE_MANAGEMENT:
          return {
            ...state,
            userState: state.userState.filter(
              (
                rolema //@ts-ignore
              ) => action.payload[0].every(function (e) {
                return rolema.id != e;
              })
            ),
          }; 
    default:
      return state;
  }
};
