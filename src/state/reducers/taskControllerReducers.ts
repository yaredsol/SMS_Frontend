import {
  ACTION_TASKCONTROLLER,
  TASKCONTROLLER_STATE,
} from "../actions/actionTaskController";
import { TASKCONTROLLER_ACTION_TYPES } from "../actiontypes";

const initialState = {
  taskcontrollerstate: [],
  taskcontrollertrashstate: [],
  taskcontrollernamestate:[],
  loading: false,
  total: 0,
};

export const TASKCONTROLLER_REDUCER = (
  state: TASKCONTROLLER_STATE = initialState,
  action: ACTION_TASKCONTROLLER
) => {
  switch (action.type) {
    case TASKCONTROLLER_ACTION_TYPES.CREATE_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollerstate: [...state.taskcontrollerstate, action.payload],
      };

    case TASKCONTROLLER_ACTION_TYPES.UPDATE_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollerstate: state.taskcontrollerstate.map((taskCon) =>
          {
          //@ts-expect-error
            return taskCon.id == action.payload[1].id
              ? action.payload[1]
              : taskCon;
          }
        ),
      };
    case TASKCONTROLLER_ACTION_TYPES.DELETE_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollerstate: state.taskcontrollerstate.filter(
          (
            taskCon //@ts-ignore
          ) => taskCon.id != action.payload
        ),
      };
    case TASKCONTROLLER_ACTION_TYPES.FETCH_ALL_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollerstate: action.payload[0],
        total: action.payload[1],
      };
    case TASKCONTROLLER_ACTION_TYPES.FETCH_TRASH_TASKCONTROLLERS:
      return {
        ...state,
        taskcontrollertrashstate: action.payload[0],
        total: action.payload[1],
      };
    case TASKCONTROLLER_ACTION_TYPES.FETCH_BY_ID_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollerstate: action.payload,
      };
    case TASKCONTROLLER_ACTION_TYPES.FETCH_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollernamestate: action.payload,
      };
      case TASKCONTROLLER_ACTION_TYPES.MULTIHARD_DELETE_TASKCONTROLLER:
        return {
          ...state,
          taskcontrollertrashstate: state.taskcontrollertrashstate.filter(
            (
              taskCon //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return taskCon.id != e;
            })
          ),
        };
    case TASKCONTROLLER_ACTION_TYPES.MULTISOFT_DELETE_TASKCONTROLLER:
        return {
          ...state,
          taskcontrollerstate: state.taskcontrollerstate.filter(
            (
              taskCon //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return taskCon.id != e;
            })
          ),
        };
    case TASKCONTROLLER_ACTION_TYPES.MULTI_RECOVER_TASKCONTROLLER:
        return {
          ...state,
          taskcontrollertrashstate: state.taskcontrollertrashstate.filter(
            (
              taskCon //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return taskCon.id != e;
            })
          ),
        };
    case TASKCONTROLLER_ACTION_TYPES.SINGLE_RECOVER_TASKCONTROLLER:
      return {
        ...state,
        taskcontrollertrashstate: state.taskcontrollertrashstate.filter(
          (
            taskCon //@ts-ignore
          ) => taskCon.id != action.payload
        ),
      };

    default:
      return state;
  }
};
