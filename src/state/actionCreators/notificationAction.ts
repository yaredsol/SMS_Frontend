import { notificationApi } from "./Api";
import { Dispatch } from "redux";
import { NOTIFICATION_ACTION_TYPES } from "../actiontypes";
import { NOTIFICATION_STATE, ACTION_NOTIFICATION } from "../actions/actionNotification";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any) =>
  (useAuthDispatch: Dispatch<ACTION_NOTIFICATION>) => {
    notificationApi()
      .fetchAll()
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: NOTIFICATION_ACTION_TYPES.FETCH_ALL_NOTIFICATION,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
       return onFetchAllError(err.message);
      });
  };

  export const fetchLatest =
  (onSuccess: any, onFetchAllError: any) =>
  (useAuthDispatch: Dispatch<ACTION_NOTIFICATION>) => {
    notificationApi()
      .fetchLatest()
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: NOTIFICATION_ACTION_TYPES.FETCH_LATEST_NOTIFICATION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
       return onFetchAllError(err.message);
      });
  };

  export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_NOTIFICATION>) => {
   notificationApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: NOTIFICATION_ACTION_TYPES.DELETE_NOTIFICATION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

  export const DeleteSelected =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_NOTIFICATION>) => {
   notificationApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: NOTIFICATION_ACTION_TYPES.DELETE_SELECTED_NOTIFICATION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };