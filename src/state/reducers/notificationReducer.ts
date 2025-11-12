import {
 ACTION_NOTIFICATION,
 NOTIFICATION_STATE,
} from "../actions/actionNotification";
import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";

const initialState = {
 notificationState: [],
 notificationdeleteState: [],
 loading: false,
 total: 0,
};

export const NOTIFICATION_REDUCER = (
 state: NOTIFICATION_STATE = initialState,
 action: ACTION_NOTIFICATION
) => {
 switch (action.type) {
   case NOTIFICATION_ACTION_TYPES.FETCH_ALL_NOTIFICATION:
     return {
       ...state,
       notificationState: action.payload[0],
       total: action.payload[1],
     };
     case NOTIFICATION_ACTION_TYPES.FETCH_LATEST_NOTIFICATION:
      return {
        ...state,
        notificationdeleteState: action.payload,
      };
     case NOTIFICATION_ACTION_TYPES.DELETE_NOTIFICATION:
      return {
        ...state,
        notificationState: state.notificationState.filter(
          (
            notification //@ts-ignore
          ) => notification.id != action.payload
        ),
      };
      case NOTIFICATION_ACTION_TYPES.DELETE_SELECTED_NOTIFICATION:
      return {
        ...state,
        notificationdeleteState: state.notificationdeleteState.filter(
          (
            notification //@ts-ignore
          ) => notification.id != action.payload
        ),
      };  
   default:
     return state;
 }
};
