import { taskControllerApi } from "./Api";
import { Dispatch } from "redux";
import { TASKCONTROLLER_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_TASKCONTROLLER,
  TASKCONTROLLER_STATE,
} from "../actions/actionTaskController";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.FETCH_ALL_TASKCONTROLLER,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message);
      });
  };
export const fetchTrashTaskControllerActions =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .fetchTrashTaskController(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.FETCH_TRASH_TASKCONTROLLERS,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchTrashError(err.response.data.message);
      });
  };

export const fetchControllerName =
  () => (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .fetchTaskController()
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.FETCH_TASKCONTROLLER,
          payload: response.data,
        });
      });
  };

export const create =
  (data: TASKCONTROLLER_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.CREATE_TASKCONTROLLER,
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
  (id: any, data: TASKCONTROLLER_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.UPDATE_TASKCONTROLLER,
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
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.DELETE_TASKCONTROLLER,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message);
      });
  };

export const fetchById =
  (id: any, onSuccess: any, onFetchByIderror: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .fetchById(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.FETCH_BY_ID_TASKCONTROLLER,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.response.data.message);
      });
  };

export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.MULTISOFT_DELETE_TASKCONTROLLER,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message);
      });
  };

export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.MULTIHARD_DELETE_TASKCONTROLLER,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.response.data.message);
      });
  };

export const multiRecovory =
  (id: any, onRecovorySuccess: any, onRecovoryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.MULTI_RECOVER_TASKCONTROLLER,
          payload: [id],
        });
        onRecovorySuccess();
      })
      .catch((err) => {
        return onRecovoryError(err.response.data.message);
      });
  };
export const singleRecovory =
  (id: any, onRecovorySuccess: any, onRecovoryError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKCONTROLLER>) => {
    taskControllerApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKCONTROLLER_ACTION_TYPES.SINGLE_RECOVER_TASKCONTROLLER,
          payload: [id],
        });
        onRecovorySuccess();
      })
      .catch((err) => {
        return onRecovoryError(err.response.data.message);
      });
  };
