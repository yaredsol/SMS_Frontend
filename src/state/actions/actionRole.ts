import { ROLE_ACTION_TYPES } from "../actiontypes";

// State For ROLE
export interface ROLE_STATE {
  loading?: boolean;
  rolestate: ROLE[];
  roletrashstate: ROLE[];
  rolenamestate: ROLE[];
}

// Attributs For ROLE
export interface ROLE {
  id: number;
  roleName: string;
  roleDescription: any;
  permissionId: any;
  departmentCategory: any;
}

//Actions For ROLE
interface CREATE_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.CREATE_ROLE;
  payload: ROLE_STATE[];
}

interface UPDATE_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.UPDATE_ROLE;
  payload: ROLE_STATE[];
}

interface DELETE_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.DELETE_ROLE;
  payload?: ROLE_STATE[];
}

interface FETCH_ALL_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.FETCH_ALL_ROLE;
  payload: ROLE_STATE[];
}
interface FETCH_TRASH_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.FETCH_TRASH_ROLES;
  payload: ROLE_STATE[];
}

interface FETCH_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.FETCH_ROLE;
  payload: ROLE_STATE[];
}

interface FETCH_BY_ID_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.FETCH_BY_ID_ROLE;
  payload: ROLE_STATE[];
}

interface FETCH_BY_USERID_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.FETCH_ROLE_BYID;
  payload: ROLE_STATE[];
}
interface MULTIHARD_DELETE_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.MULTIHARD_DELETE_ROLE;
  payload?: ROLE_STATE[];
}

interface MULTISOFT_DELETE_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.MULTISOFT_DELETE_ROLE;
  payload?: ROLE_STATE[];
}
interface MULTI_RECOVER_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.MULTI_RECOVER_ROLE;
  payload?: ROLE_STATE[];
}
interface SINGLE_RECOVER_ROLE_ACTION {
  type: ROLE_ACTION_TYPES.SINGLE_RECOVER_ROLE;
  payload?: ROLE_STATE[];
}

//Export Actions For ROLE
export type ACTION_ROLE =
  | CREATE_ROLE_ACTION
  | UPDATE_ROLE_ACTION
  | DELETE_ROLE_ACTION
  | FETCH_ALL_ROLE_ACTION
  | FETCH_ROLE_ACTION
  | FETCH_BY_USERID_ROLE_ACTION
  | FETCH_BY_ID_ROLE_ACTION
  | MULTIHARD_DELETE_ROLE_ACTION
  | MULTISOFT_DELETE_ROLE_ACTION
  | MULTI_RECOVER_ROLE_ACTION
  | SINGLE_RECOVER_ROLE_ACTION
  | FETCH_TRASH_ROLE_ACTION;
