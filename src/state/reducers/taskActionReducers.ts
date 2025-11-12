import {
  ACTION_TASKACTION,
  TASKACTION_STATE,
} from "../actions/actionTaskActions";
import { TASKACTION_ACTION_TYPES } from "../actiontypes";

const initialState = {
  taskactionstate: [],
  taskactiontrashstate: [],
  taskactionnamestate: [],
  loading: false,
  total: 0,
};

export const TASKACTION_REDUCER = (
  state: TASKACTION_STATE = initialState,
  action: ACTION_TASKACTION
) => {
  switch (action.type) {
    case TASKACTION_ACTION_TYPES.CREATE_TASKACTION:
      return {
        ...state,
        taskactionstate: [...state.taskactionstate, action.payload],
      };

    case TASKACTION_ACTION_TYPES.UPDATE_TASKACTION:
      return {
        ...state,
        taskactionstate: state.taskactionstate.map((taskAc) => {
          //@ts-expect-error

          return taskAc.id == action.payload[1].id ? action.payload[1] : taskAc;
        }),
      };
    case TASKACTION_ACTION_TYPES.DELETE_TASKACTION:
      return {
        ...state,
        taskactionstate: state.taskactionstate.filter(
          (
            taskAc //@ts-ignore
          ) => taskAc.id != action.payload
        ),
      };
    case TASKACTION_ACTION_TYPES.FETCH_ALL_TASKACTION:
      return {
        ...state,
        taskactionstate: action.payload[0],
        total: action.payload[1],
      };

    case TASKACTION_ACTION_TYPES.FETCH_TRASH_TASKACTIONS:
      return {
        ...state,
        taskactiontrashstate: action.payload[0],
        total: action.payload[1],
      };
    case TASKACTION_ACTION_TYPES.FETCH_BY_ID_TASKACTION:
      return {
        ...state,
        taskactionstate: action.payload,
      };

    case TASKACTION_ACTION_TYPES.FETCH_TASKACTION:
      return {
        ...state,
        taskactionnamestate: action.payload,
      };
      case TASKACTION_ACTION_TYPES.MULTIHARD_DELETE_TASKACTION:
        return {
          ...state,
          taskactiontrashstate: state.taskactiontrashstate.filter(
            (
              taskAc //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return taskAc.id != e;
            })
          ),
        };
    case TASKACTION_ACTION_TYPES.MULTISOFT_DELETE_TASKACTION:
        return {
          ...state,
          taskactionstate: state.taskactionstate.filter(
            (
              taskAc //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return taskAc.id != e;
            })
          ),
        };
    case TASKACTION_ACTION_TYPES.MULTI_RECOVER_TASKACTION:
        return {
          ...state,
          taskactiontrashstate: state.taskactiontrashstate.filter(
            (
              taskAc //@ts-ignore
            ) => action.payload[0].every(function (e) {
              return taskAc.id != e;
            })
          ),
        };
    case TASKACTION_ACTION_TYPES.SINGLE_RECOVER_TASKACTION:
      return {
        ...state,
        taskactiontrashstate: state.taskactiontrashstate.filter(
          (
            taskAc //@ts-ignore
          ) => taskAc.id != action.payload
        ),
      };

    default:
      return state;
  }
};
