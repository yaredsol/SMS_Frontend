import { taskActionApi } from "./Api";
import { Dispatch } from "redux";
import { TASKACTION_ACTION_TYPES } from "../actiontypes";
import {
  ACTION_TASKACTION,
  TASKACTION_STATE,
} from "../actions/actionTaskActions";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.FETCH_ALL_TASKACTION,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };

export const fetchTrashTaskActions =
  (onSuccess: any, onFetchTrashError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .fetchTrashTaskAction(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.FETCH_TRASH_TASKACTIONS,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchTrashError(err.message);
      });
  };

export const fetchActionName =
  () => (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .fetchTaskAction()
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.FETCH_TASKACTION,
          payload: response.data,
        });
      });
  };

export const create =
  (data: TASKACTION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.CREATE_TASKACTION,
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
  (id: any, data: TASKACTION_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.UPDATE_TASKACTION,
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
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.DELETE_TASKACTION,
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
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .fetchById(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.FETCH_BY_ID_TASKACTION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchByIderror(err.message);
      });
  };

export const multiSoftDelete =
  (id: any, onDeleteSuccess: any, onMultiError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .multiSoftDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.MULTISOFT_DELETE_TASKACTION,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onMultiError(err.message);
      });
  };

export const multiHardDelete =
  (id: any, onDeleteSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .multiHardDelete(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.MULTIHARD_DELETE_TASKACTION,
          payload: [id],
        });
        onDeleteSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

export const multiRecovory =
  (id: any, onSuccess: any, onRecoverError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .multiRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.MULTI_RECOVER_TASKACTION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onRecoverError(err.message);
      });
  };

export const singleRecovory =
  (id: any, onSuccess: any, onRecoverError: any) =>
  (useAuthDispatch: Dispatch<ACTION_TASKACTION>) => {
    taskActionApi()
      .singleRecovery(id)
      .then((response) => {
        useAuthDispatch({
          type: TASKACTION_ACTION_TYPES.SINGLE_RECOVER_TASKACTION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onRecoverError(err.message);
      });
  };
