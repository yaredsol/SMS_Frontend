import { ALERT_ACTION_TYPES } from "../actiontypes";

export interface ALERTSTATE {
  message: string;
}
export const alertActions = {
  success,
  error,
  clear,
};
//

function success(message: any) {
  return { type: ALERT_ACTION_TYPES.SUCCESS, message };
}

function error(message: any) {
  return { type: ALERT_ACTION_TYPES.ERROR, message };
}

function clear() {
  return { type: ALERT_ACTION_TYPES.CLEAR };
}

// interface ALERT_SUCCESS_ACTION {
//   type: ALERT_ACTION_TYPES.SUCCESS;
//   payload: ALERTSTATE;
// }

// interface ALERT_CLEAR_ACTION {
//   type: ALERT_ACTION_TYPES.CLEAR;
//   payload: ALERTSTATE;
// }

// interface ALERT_ERROR_ACTION {
//   type: ALERT_ACTION_TYPES.ERROR;
//   payload: ALERTSTATE;
// }

// export type ACTION_ALERT =
//   | ALERT_SUCCESS_ACTION
//   | ALERT_CLEAR_ACTION
//   | ALERT_ERROR_ACTION;
