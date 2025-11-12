import { ROLE_MANAGEMENT_ACTION_TYPES } from "../actiontypes";

// State For USER
export interface ROLE_MANAGEMENT_STATE {
  loading: boolean;
  userState: USER[];
  selectedUserState?: USER[];
  permissionState: USER[];
  
}

//Attributs For USER
export interface USER {
  id: string;
  title: string;
  firstName: string;
  fullName:string;
  email: string;
  sex:string;
  phone:string;
  isActive:string;
  isVerified: true;
  created: Date;
  updated: Date;
  lastLogOn:Date;
  bolckEndDate:Date;
}

interface GET_ALL_USER_ACTION {
  type: ROLE_MANAGEMENT_ACTION_TYPES.GET_ALL_USER;
  payload: ROLE_MANAGEMENT_STATE[];
}

interface FETCH_BY_ID_ACTION {
  type: ROLE_MANAGEMENT_ACTION_TYPES.FETCH_BY_ID_ROLE_MANAGEMENT;
  payload: ROLE_MANAGEMENT_STATE[];
}

interface UPDATE_USERACCOUNT_ACTION {
  type: ROLE_MANAGEMENT_ACTION_TYPES.UPDATE_ROLE_MANAGEMENT;
  payload: ROLE_MANAGEMENT_STATE[];
}

interface DELETE_USERACCOUNT_ACTION {
  type: ROLE_MANAGEMENT_ACTION_TYPES.DELETE_ROLE_MANAGEMENT;
  payload: ROLE_MANAGEMENT_STATE[];
}

interface DETAIL_USER_ACTION {
  type: ROLE_MANAGEMENT_ACTION_TYPES.DETAIL_USER_ROLE_MANAGEMENT;
  payload: USER;
}

interface ACTIVATE_ACCOUNT {
  type: ROLE_MANAGEMENT_ACTION_TYPES.ACTIVATE_ACCOUNT;
  payload: USER[];
}

interface BLOCKED_ACCOUNT {
  type: ROLE_MANAGEMENT_ACTION_TYPES.BLOACKED_ACCOUNT;
  payload: USER[];
}

interface UPDATE_REQUIRED_OTP {
  type: ROLE_MANAGEMENT_ACTION_TYPES.UPDATE_REQUIRED_OTP;
  payload: USER[];
}

interface MULTIHARD_DELETE_USERACCOUNT_ACTION {
  type: ROLE_MANAGEMENT_ACTION_TYPES.MULTIHARD_DELETE_ROLE_MANAGEMENT;
  payload: ROLE_MANAGEMENT_STATE[];
}

//Export Actions For role Management
export type ACTOIN_ROLE_MANAGEMENT =
  | GET_ALL_USER_ACTION
  | FETCH_BY_ID_ACTION
  | DETAIL_USER_ACTION
  | UPDATE_USERACCOUNT_ACTION
  | DELETE_USERACCOUNT_ACTION
  | ACTIVATE_ACCOUNT
  | BLOCKED_ACCOUNT
  | MULTIHARD_DELETE_USERACCOUNT_ACTION
  | UPDATE_REQUIRED_OTP;
