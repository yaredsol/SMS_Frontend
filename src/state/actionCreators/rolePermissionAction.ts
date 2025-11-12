import { rolePermissionApi } from "./Api";
import { Dispatch } from "redux";
import { ROLEPERMISSION_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_ROLEPERMISSION,
  ROLEPERMISSION_STATE,
} from "../actions/actionRolePermission";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLEPERMISSION>) => {
    rolePermissionApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: ROLEPERMISSION_ACTION_TYPES.FETCH_ALL_ROLEPERMISSION,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };

export const create =
  (data: ROLEPERMISSION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLEPERMISSION>) => {
    rolePermissionApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: ROLEPERMISSION_ACTION_TYPES.CREATE_ROLEPERMISSION,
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

export const addPermission =
  (data: ROLEPERMISSION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLEPERMISSION>) => {
    rolePermissionApi()
      .addPermission(data)
      .then((response) => {
        useAuthDispatch({
          type: ROLEPERMISSION_ACTION_TYPES.CREATE_ROLEPERMISSION,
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

export const Delete =
  (id:any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLEPERMISSION>) => {
    rolePermissionApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLEPERMISSION_ACTION_TYPES.DELETE_ROLEPERMISSION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLEPERMISSION>) => {
    rolePermissionApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLEPERMISSION_ACTION_TYPES.MULTIHARD_DELETE_ROLEPERMISSION,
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

export const fetchById =
  (id: any, onSuccess: any, onFetchByIderror: any,request:any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLEPERMISSION>) => {
    rolePermissionApi()
      .fetchById(id,request)
      .then((response) => {
        useAuthDispatch({
          type: ROLEPERMISSION_ACTION_TYPES.FETCH_BY_ID_ROLEPERMISSION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
  };
