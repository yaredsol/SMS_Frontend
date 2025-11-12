import { roleApi } from "./Api";
import { Dispatch } from "redux";
import { ROLE_ACTION_TYPES } from "../actiontypes";
import { ACTION_ROLE, ROLE_STATE } from "../actions/actionRole";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.FETCH_ALL_ROLE,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };
export const fetchTrashRoles =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .fetchTrashRole(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.FETCH_TRASH_ROLES,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchTrashError(err.message);
      });
  };

export const fetchRole = () => (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
  roleApi()
    .fetchRole()
    .then((response) => {
      useAuthDispatch({
        type: ROLE_ACTION_TYPES.FETCH_ROLE,
        payload: response.data,
      });
    });
};

export const create =
  (data: ROLE_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.CREATE_ROLE,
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
  (id: any, data: ROLE_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.UPDATE_ROLE,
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

export const updateTotalCreditHour =
  (id: any, data: ROLE_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .updateTotalCreditHour(id, data)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.UPDATE_ROLE,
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
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.DELETE_ROLE,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

export const fetchById =
  (roleId: any, userId: any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .fetchById(roleId, userId)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.FETCH_BY_ID_ROLE,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
  };

export const fetchRoleByUserId =
  (id: any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .fetchByUserId(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.FETCH_ROLE_BYID,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
  };
export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE,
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
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE,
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
  (id: any, onRecovorySuccess: any, onRecovoryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE,
          payload: [id],
        });
        onRecovorySuccess();
      })
      .catch((err) => {
        return onRecovoryError(err.message);
      });
  };
export const singleRecovory =
  (id: any, onRecovorySuccess: any, onRecovoryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_ROLE>) => {
    roleApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE,
          payload: [id],
        });
        onRecovorySuccess();
      })
      .catch((err) => {
        return onRecovoryError(err.message);
      });
  };
