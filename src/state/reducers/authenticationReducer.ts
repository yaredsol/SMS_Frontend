import { USER_ACTION_TYPES } from "../actiontypes";
import React, { useReducer } from "react";
import { ACCOUNTSTATE, ACTION_USER } from "../actions/actionAccount";
import { alertActions } from "../actions/alertActions";
// import { userService } from "../../components/UserManagment/_services";
import { boolean } from "yup";

export const initialState = {
  userAccountState: {},
};

export const AUTHENTICATION_REDUCER = (
  state = initialState,
  action: ACTION_USER
) => {
  switch (action.type) {
    case USER_ACTION_TYPES.AUTHENTICATE_REQUEST:
      return {
        ...state,
        userAccountState: { state, ...action.payload },
      };
    case USER_ACTION_TYPES.AUTHENTICATE_SUCCESS:
      return {
        ...state,
        userAccountState: { state, ...action.payload },
      };
    case USER_ACTION_TYPES.AUTHENTICATE_FAILURE:
      return {
        ...state,
        userAccountState: { state },
      };
    case USER_ACTION_TYPES.LOGOUT:
      return {};
    default:
      return state;
  }
};

export default AUTHENTICATION_REDUCER;
