import { portalSettingApi } from "./Api";
import { Dispatch } from "redux";
import { PORTAL_SETTING_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_PORTAL_SETTING,
  PORTAL_SETTING_STATE,
} from "../actions/actionPortalSetting";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .fetchAll()
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.FETCH_ALL_PORTAL_SETTING,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };
export const fetchTrashPortalSetting =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .fetchTrashPortalSetting(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.FETCH_TRASH_PORTAL_SETTING,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchTrashError(err.message);
      });
  };

export const fetchPortalSetting =
  () => (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .fetchPortalSetting()
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.FETCH_PORTAL_SETTING,
          payload: response.data,
        });
      });
  };

export const create =
  (data: PORTAL_SETTING_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.CREATE_PORTAL_SETTING,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message);
        } else if (err.response.data != null) {
          return onCreateError(err.response.data);
        } else {
          return onCreateError(err.message);
        }
      });
  };

export const update =
  (id: any, data: PORTAL_SETTING_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.UPDATE_PORTAL_SETTING,
          payload: [id, response.data],
        });
        onSuccess();
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message);
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data);
        } else {
          return onUpdateError(err.message);
        }
      });
  };

export const Delete =
  (id: any, onSuccess: any, onDeleteerror: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.DELETE_PORTAL_SETTING,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteerror(err.message);
      });
  };

export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.MULTISOFT_DELETE_PORTAL_SETTING,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.MULTIHARD_DELETE_PORTAL_SETTING,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message);
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data);
        } else {
          return onDeleteError(err.message);
        }
      });
  };

export const multiRecovory =
  (id: any, onDeleteSuccess: any, onRecoverError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.MULTI_RECOVER_PORTAL_SETTING,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onRecoverError(err);
      });
  };
export const singleRecovory =
  (id: any, onDeleteSuccess: any, onRecoverError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PORTAL_SETTING>) => {
    portalSettingApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: PORTAL_SETTING_ACTION_TYPES.SINGLE_RECOVER_PORTAL_SETTING,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onRecoverError(err.message);
      });
  };
