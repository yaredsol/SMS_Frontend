import { controllerActionApi } from "./Api";
import { Dispatch } from "redux";
import { CONTROLLERACTION_ACTION_TYPES } from "../actiontypes";
import { ACTION_CONTROLLERACTION, CONTROLLERACTION_STATE } from "../actions/actionControllerAction";

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
    controllerActionApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data;
        useAuthDispatch({
          type: CONTROLLERACTION_ACTION_TYPES.FETCH_ALL_CONTROLLERACTION,
          payload: [data],
        });
        onSuccess();
      })
      .catch((err) => {
        return onFetchAllError(err.message);
      });
  };

export const create =
  (data: CONTROLLERACTION_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
    controllerActionApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: CONTROLLERACTION_ACTION_TYPES.CREATE_CONTROLLERACTION,
          payload: response.data,
        });
        onSuccess();
      })
      .catch((err: any) => {
        if(err.response.data.message != undefined || null){
          return onCreateError(err.response.data.message);
        }else if(err.response.data != null){
          return onCreateError(err.response.data);
        }else{
          return onCreateError(err.message);
        }
      });
  };

export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
    controllerActionApi()
      .delete(id)
      .then((response) => {
        
        useAuthDispatch({
          type: CONTROLLERACTION_ACTION_TYPES.DELETE_CONTROLLERACTION,
          payload: [id],
        });
        onSuccess();
      })
      .catch((err) => {
        return onDeleteError(err.message);
      });
  };

export const fetchById =
  (id: any) =>
  (useAuthDispatch: Dispatch<ACTION_CONTROLLERACTION>) => {
    controllerActionApi()
      .fetchById(id)
      .then((response) => {
        useAuthDispatch({
          type: CONTROLLERACTION_ACTION_TYPES.FETCH_BY_ID_CONTROLLERACTION,
          payload: response.data,
        });
      });
  };

