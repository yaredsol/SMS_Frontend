import { userRoleApi } from "./Api";
import { Dispatch } from "redux";
import { USERROLE_ACTION_TYPES } from "../actiontypes";
import { ACTION_USERROLE, USERROLE_STATE } from "../actions/actionUserRole";

//@ts-ignore
const formatData = (data) => ({
  ...data,
  sections: parseInt(data.sections),
  roleIds: data.roleIds.map(function (x: any) {
    return parseInt(x, 10);
  }),
});

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.FETCH_ALL_USERROLE,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };
export const fetchTrashUserRoles =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .fetchTrashUserRole(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.FETCH_TRASH_USERROLES,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchTrashError(err.message);
      });
  };
export const create =
  (data: USERROLE_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.CREATE_USERROLE,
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
  (id: any, data: USERROLE_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.UPDATE_USERROLE,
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
  (userId: any, roleId: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .delete(userId, roleId)
      .then((response) => {
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.DELETE_USERROLE,
          payload: [roleId],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

export const fetchById =
  (id: any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .fetchById(id)
      .then((response) => {
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.FETCH_BY_ID_USERROLE,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
  };

export const fetchByUserId =
  (id: any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_USERROLE>) => {
    userRoleApi()
      .fetchByUserId(id)
      .then((response) => {
        useAuthDispatch({
          type: USERROLE_ACTION_TYPES.FETCH_BY_USERID,
          payload: response.data,
        });
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
  };
