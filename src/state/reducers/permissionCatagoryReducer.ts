import {
  ACTION_PERMISSIONCATEGORY,
  PERMISSIONCATEGORY_STATE,
} from "../actions/actionPermissionCategory";
import { PERMISSIONCATEGORY_ACTION_TYPES } from "../actiontypes";

const initialState = {
  permissioncategorystate: [],
  permissioncatagorytrashstate: [],
  permissioncategorynamestate: [],
  loading: false,
  total: 0,
};

export const PERMISSIONCATEGORY_REDUCER = (
  state: PERMISSIONCATEGORY_STATE = initialState,
  action: ACTION_PERMISSIONCATEGORY
) => {
  switch (action.type) {
    case PERMISSIONCATEGORY_ACTION_TYPES.CREATE_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorystate: [
          ...state.permissioncategorystate,
          action.payload,
        ],
      };

    case PERMISSIONCATEGORY_ACTION_TYPES.UPDATE_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorystate: state.permissioncategorystate.map(
          (permissionCata) => {
            //@ts-expect-error
            return permissionCata.id == action.payload[1].id
              ? action.payload[1]
              : permissionCata;
          }
        ),
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.DELETE_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorystate: state.permissioncategorystate.filter(
          (
            permissionCata //@ts-ignore
          ) => permissionCata.id != action.payload
        ),
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.FETCH_ALL_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorystate: action.payload[0],
        total: action.payload[1],
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.FETCH_TRASH_PERMISSIONCATEGORYS:
      return {
        ...state,
        permissioncatagorytrashstate: action.payload[0],
        total: action.payload[1],
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.FETCH_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorynamestate: action.payload,
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.FETCH_BY_ID_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorystate: action.payload,
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.MULTIHARD_DELETE_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncatagorytrashstate: state.permissioncatagorytrashstate.filter(
          (
            permissionCata //@ts-ignore
          ) =>
            action.payload[0].every(function (e) {
              return permissionCata.id != e;
            })
        ),
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.MULTISOFT_DELETE_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncategorystate: state.permissioncategorystate.filter(
          (
            permissionCata //@ts-ignore
          ) =>
            action.payload[0].every(function (e) {
              return permissionCata.id != e;
            })
        ),
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.MULTI_RECOVER_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncatagorytrashstate: state.permissioncatagorytrashstate.filter(
          (
            permissionCata //@ts-ignore
          ) =>
            action.payload[0].every(function (e) {
              return permissionCata.id != e;
            })
        ),
      };
    case PERMISSIONCATEGORY_ACTION_TYPES.SINGLE_RECOVER_PERMISSIONCATEGORY:
      return {
        ...state,
        permissioncatagorytrashstate: state.permissioncatagorytrashstate.filter(
          (
            permissionCata //@ts-ignore
          ) => permissionCata.id != action.payload
        ),
      };

    default:
      return state;
  }
};
