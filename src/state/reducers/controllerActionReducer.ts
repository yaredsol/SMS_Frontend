import { ACTION_CONTROLLERACTION, CONTROLLERACTION_STATE } from "../actions/actionControllerAction";
import { CONTROLLERACTION_ACTION_TYPES } from "../actiontypes";

const initialState = {
 controlleractionstate: [],
 controlleractionnamestate: [],
  loading: false,
  total: 0,
};

export const CONTROLLERACTION_REDUCER = (
  state: CONTROLLERACTION_STATE = initialState,
  action: ACTION_CONTROLLERACTION
) => {
  switch (action.type) {
    case CONTROLLERACTION_ACTION_TYPES.CREATE_CONTROLLERACTION:
      return {
        ...state,
        controlleractionstate: [...state.controlleractionstate, action.payload],
      };

    case CONTROLLERACTION_ACTION_TYPES.DELETE_CONTROLLERACTION:
      return {
        ...state,
        controlleractionstate: state.controlleractionstate.filter(
          (
            controlleraction //@ts-ignore
          ) => controlleraction.id != action.payload
        ),
      };
    case CONTROLLERACTION_ACTION_TYPES.FETCH_ALL_CONTROLLERACTION:
      return {
        ...state,
        controlleractionstate: action.payload[0],
        total: action.payload[1],
      };
    case CONTROLLERACTION_ACTION_TYPES.FETCH_BY_ID_CONTROLLERACTION:
      return {
        ...state,
        controlleractionstate: action.payload,
      };
    default:
      return state;
  }
};