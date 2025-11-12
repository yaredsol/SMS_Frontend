import { ACTION_EMPLOYEE, EMPLOYEE_STATE } from '../actions/actionEmployee'
import { EMPLOYEE_ACTION_TYPES } from '../actiontypes'

const initialState = {
  employeestate: [],
  employeetrashstate: [],
  employeenamestate: [],
  loading: false,
  total: 0,
}

export const EMPLOYEE_REDUCER = (
  state: EMPLOYEE_STATE = initialState,
  action: ACTION_EMPLOYEE
) => {
  switch (action.type) {
    case EMPLOYEE_ACTION_TYPES.CREATE_EMPLOYEE:
      return {
        ...state,
        employeestate: [...state.employeestate, action.payload],
      }

    case EMPLOYEE_ACTION_TYPES.UPDATE_EMPLOYEE:
      return {
        ...state,
        employeestate: state.employeestate.map((EMPLOYEE) => {
          //@ts-expect-error
          return EMPLOYEE.id == action.payload[1].id
            ? action.payload[1]
            : EMPLOYEE
        }),
      }
    case EMPLOYEE_ACTION_TYPES.DELETE_EMPLOYEE:
      return {
        ...state,
        employeestate: state.employeestate.filter(
          (
            EMPLOYEE //@ts-ignore
          ) => EMPLOYEE.id != action.payload
        ),
      }
    case EMPLOYEE_ACTION_TYPES.FETCH_ALL_EMPLOYEE:
      return {
        ...state,
        employeestate: action.payload[0],
        total: action.payload[1],
      }
    case EMPLOYEE_ACTION_TYPES.FETCH_TRASH_EMPLOYEES:
      return {
        ...state,
        employeetrashstate: action.payload[0],
        total: action.payload[1],
      }
    case EMPLOYEE_ACTION_TYPES.FETCH_EMPLOYEE:
      return {
        ...state,
        employeenamestate: action.payload,
      }
    case EMPLOYEE_ACTION_TYPES.MULTIHARD_DELETE_EMPLOYEE:
      return {
        ...state,
        employeetrashstate: state.employeetrashstate.filter((EMPLOYEE) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return EMPLOYEE.id != e
          })
        ),
      }
    case EMPLOYEE_ACTION_TYPES.MULTISOFT_DELETE_EMPLOYEE:
      return {
        ...state,
        employeestate: state.employeestate.filter((EMPLOYEE) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return EMPLOYEE.id != e
          })
        ),
      }
    case EMPLOYEE_ACTION_TYPES.MULTI_RECOVER_EMPLOYEE:
      return {
        ...state,
        employeetrashstate: state.employeetrashstate.filter((EMPLOYEE) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return EMPLOYEE.id != e
          })
        ),
      }
    case EMPLOYEE_ACTION_TYPES.SINGLE_RECOVER_EMPLOYEE:
      return {
        ...state,
        employeetrashstate: state.employeetrashstate.filter(
          (
            EMPLOYEE //@ts-ignore
          ) => EMPLOYEE.id != action.payload
        ),
      }

    default:
      return state
  }
}
