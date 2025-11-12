import {
  ACTION_DEPARTMENT,
  DEPARTMENT_STATE,
} from '../actions/actionDepartment'
import { DEPARTMENT_ACTION_TYPES } from '../actiontypes'

const initialState = {
  departmentstate: [],
  departmenttrashstate: [],
  departmentnamestate: [],
  loading: false,
  total: 0,
}

export const DEPARTMENT_REDUCER = (
  state: DEPARTMENT_STATE = initialState,
  action: ACTION_DEPARTMENT
) => {
  switch (action.type) {
    case DEPARTMENT_ACTION_TYPES.CREATE_DEPARTMENT:
      return {
        ...state,
        departmentstate: [...state.departmentstate, action.payload],
      }

    case DEPARTMENT_ACTION_TYPES.UPDATE_DEPARTMENT:
      return {
        ...state,
        departmentstate: state.departmentstate.map((DEPARTMENT) => {
          //@ts-expect-error
          return DEPARTMENT.id == action.payload[1].id
            ? action.payload[1]
            : DEPARTMENT
        }),
      }
    case DEPARTMENT_ACTION_TYPES.DELETE_DEPARTMENT:
      return {
        ...state,
        departmentstate: state.departmentstate.filter(
          (
            DEPARTMENT //@ts-ignore
          ) => DEPARTMENT.id != action.payload
        ),
      }
    case DEPARTMENT_ACTION_TYPES.FETCH_ALL_DEPARTMENT:
      return {
        ...state,
        departmentstate: action.payload[0],
        total: action.payload[1],
      }
    case DEPARTMENT_ACTION_TYPES.FETCH_TRASH_DEPARTMENTS:
      return {
        ...state,
        departmenttrashstate: action.payload[0],
        total: action.payload[1],
      }
    case DEPARTMENT_ACTION_TYPES.FETCH_DEPARTMENT:
      return {
        ...state,
        departmentnamestate: action.payload,
      }
    case DEPARTMENT_ACTION_TYPES.MULTIHARD_DELETE_DEPARTMENT:
      return {
        ...state,
        departmenttrashstate: state.departmenttrashstate.filter((DEPARTMENT) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return DEPARTMENT.id != e
          })
        ),
      }
    case DEPARTMENT_ACTION_TYPES.MULTISOFT_DELETE_DEPARTMENT:
      return {
        ...state,
        departmentstate: state.departmentstate.filter((DEPARTMENT) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return DEPARTMENT.id != e
          })
        ),
      }
    case DEPARTMENT_ACTION_TYPES.MULTI_RECOVER_DEPARTMENT:
      return {
        ...state,
        departmenttrashstate: state.departmenttrashstate.filter((DEPARTMENT) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return DEPARTMENT.id != e
          })
        ),
      }
    case DEPARTMENT_ACTION_TYPES.SINGLE_RECOVER_DEPARTMENT:
      return {
        ...state,
        departmenttrashstate: state.departmenttrashstate.filter(
          (
            DEPARTMENT //@ts-ignore
          ) => DEPARTMENT.id != action.payload
        ),
      }

    default:
      return state
  }
}
