import { permissionApi } from "./Api";
import { Dispatch } from "redux";
import { PERMISSION_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_PERMISSION,
  PERMISSION_STATE,
} from "../actions/actionPermission";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.FETCH_ALL_PERMISSION,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };

export const fetchPermission =
  (onSuccess: any, onFetchAllError: any, request: any) => 
    (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .fetchPermission(request)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.FETCH_PERMISSION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };

export const fetchRolePermission =
  (id: any) => (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .fetchRolePermission(id)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.FETCH_PERMISSION,
          payload: response.data,
        });
      });
  };

export const fetchTrashPermissions =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .fetchTrashPermissions(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.FETCH_TRASH_PERMISTIONS,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchTrashError(err.message);
      });
  };
export const create =
  (data: PERMISSION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.CREATE_PERMISSION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        if (err.response != undefined || null) {
          return onCreateError(err.response.data.message);
        } else {
          return onCreateError(err.message);
        }
      });
  };

export const update =
  (id: any, data: PERMISSION_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.UPDATE_PERMISSION,
          payload: [id, response.data],
        });
        onSuccess();
      })
      .catch((err) => {
        if (err.response != undefined || null) {
          return onUpdateError(err.response.data.message);
        } else {
          return onUpdateError(err.message);
        }
      });
  };

export const Delete =
  (id: any, onSuccess: any, onDeleteerror: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.DELETE_PERMISSION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteerror(err.message);
      });
  };

export const fetchById =
  (id: any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERMISSION>) => {
    permissionApi()
      .fetchById(id)
      .then((response) => {
        useAuthDispatch({
          type: PERMISSION_ACTION_TYPES.FETCH_BY_ID_PERMISSION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
    };
  