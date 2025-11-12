import { userRolePermissionApi } from "./Api";
import { Dispatch } from "redux";
import { USERROLEPERMISSION_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_USERROLEPERMISSION,
  USERROLEPERMISSION_STATE,
} from "../actions/actionUserRolePermission";
import { AnySchema } from "yup";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLEPERMISSION>) => {
    userRolePermissionApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: USERROLEPERMISSION_ACTION_TYPES.FETCH_ALL_USERROLEPERMISSION,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
       return onFetchAllError(err.message);
      });
  };

export const create =
  (data: USERROLEPERMISSION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLEPERMISSION>) => {
    userRolePermissionApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: USERROLEPERMISSION_ACTION_TYPES.CREATE_USERROLEPERMISSION,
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
  (
    id: any,
    data: USERROLEPERMISSION_STATE,
    onSuccess: any,
    onUpdateError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLEPERMISSION>) => {
    userRolePermissionApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: USERROLEPERMISSION_ACTION_TYPES.UPDATE_USERROLEPERMISSION,
          payload: [id, data],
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
  (permissionId: any,userAccountId:number,roleId:any, onSuccess: any, onDeleteerror: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLEPERMISSION>) => {
    userRolePermissionApi()
      .delete(permissionId,userAccountId,roleId)
      .then((response) => {
        useAuthDispatch({
          type: USERROLEPERMISSION_ACTION_TYPES.DELETE_USERROLEPERMISSION,
          payload: [permissionId],
        });
        onSuccess();
      })
      .catch((err) => {
        console.log(err);
      });
  };

export const fetchByRoleIdUserIdId =
  (roleId: any,userAccountId:any, onSuccess: any, onFetchByIderror: any,request:any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLEPERMISSION>) => {
    userRolePermissionApi()
      .fetchByRoleIdUserIdId(roleId,userAccountId,request)
      .then((response) => {
        useAuthDispatch({
          type: USERROLEPERMISSION_ACTION_TYPES.FETCH_BY_ID_USERROLEPERMISSION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        console.log(err);
      });
  };

  export const fetchById =
  (roleId: any, userId:any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLEPERMISSION>) => {
    userRolePermissionApi()
      .fetchById(roleId,userId)
      .then((response) => {
        useAuthDispatch({
          type: USERROLEPERMISSION_ACTION_TYPES.FETCH_BY_ID_USERROLEPERMISSION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => console.log(err));
  };
