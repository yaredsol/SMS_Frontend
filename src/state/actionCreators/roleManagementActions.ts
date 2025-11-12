import {
  ACTOIN_ROLE_MANAGEMENT,
  ROLE_MANAGEMENT_STATE,
} from "../actions/actionRoleManagement";
import { Dispatch } from "redux";
import { ROLE_MANAGEMENT_ACTION_TYPES } from "../actiontypes";
import { roleManagementApi } from "./Api";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.GET_ALL_USER,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        if (err.response != undefined || null) {
          return onFetchAllError(err.response.data.message);
        } else {
          return onFetchAllError(err.message);
        }
      });
  };

export const GetAll =
  () => (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .getAll()
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.GET_ALL_USER,
          payload: [data],
        });
      });
  };

export const fetchByUserId =
  (id: any) => (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .fetchByUserId(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.DETAIL_USER_ROLE_MANAGEMENT,
          payload: response.data,
        });
      });
  };

export const fetchById =
  (id: any) => (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .fetchById(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.FETCH_BY_ID_ROLE_MANAGEMENT,
          payload: response.data,
        });
      });
  };

export const updateRequiredOtp =
  (onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .updaterequiredOtp()
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.UPDATE_REQUIRED_OTP,
          payload: response.data,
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

export const activeUser =
  (id: any, onSuccess: any, onActiveError: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .activeUser(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.ACTIVATE_ACCOUNT,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onActiveError(err.message);
      });
  };
export const swithUser =
  (id: any, onSuccess: any, onActiveError: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .swithUser(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.ACTIVATE_ACCOUNT,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onActiveError(err.message);
      });
  };

export const blockUser =
  (id: any, onSuccess: any, onBloackError: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .blockedUser(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.BLOACKED_ACCOUNT,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onBloackError(err.message);
      });
  };

export const updateAccount =
  (
    id: any,
    data: ROLE_MANAGEMENT_STATE,
    onSuccess: any,
    onFetchAllError: any
  ) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.UPDATE_ROLE_MANAGEMENT,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onFetchAllError(err.response.data.message);
        } else if (err.response.data != null) {
          return onFetchAllError(err.response.data);
        } else {
          return onFetchAllError(err.message);
        }
      });
  };

export const deleteAccount =
  (id: any, onSuccess: any, onDeleteerror: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.DELETE_ROLE_MANAGEMENT,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteerror(err.message);
      });
  };

export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTOIN_ROLE_MANAGEMENT>) => {
    roleManagementApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_MANAGEMENT_ACTION_TYPES.MULTIHARD_DELETE_ROLE_MANAGEMENT,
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
