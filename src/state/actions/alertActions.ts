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
