import {
  ACTION_UNITOFMEASURMENT,
  UNITOFMEASURMENT_STATE,
} from '../actions/actionUnitOfMeasurement'
import { UNITOFMEASURMENT_ACTION_TYPES } from '../actiontypes'

const initialState = {
  unitOfMeasurementstate: [],
  unitOfMeasurementtrashstate: [],
  unitOfMeasurementnamestate: [],
  loading: false,
  total: 0,
}

export const UNITOFMEASURMENT_REDUCER = (
  state: UNITOFMEASURMENT_STATE = initialState,
  action: ACTION_UNITOFMEASURMENT
) => {
  switch (action.type) {
    case UNITOFMEASURMENT_ACTION_TYPES.CREATE_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementstate: [
          ...state.unitOfMeasurementstate,
          action.payload,
        ],
      }

    case UNITOFMEASURMENT_ACTION_TYPES.UPDATE_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementstate: state.unitOfMeasurementstate.map(
          (UNITOFMEASURMENT) => {
            //@ts-expect-error
            return UNITOFMEASURMENT.id == action.payload[1].id
              ? action.payload[1]
              : UNITOFMEASURMENT
          }
        ),
      }
    case UNITOFMEASURMENT_ACTION_TYPES.DELETE_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementstate: state.unitOfMeasurementstate.filter(
          (
            UNITOFMEASURMENT //@ts-ignore
          ) => UNITOFMEASURMENT.id != action.payload
        ),
      }
    case UNITOFMEASURMENT_ACTION_TYPES.FETCH_ALL_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementstate: action.payload[0],
        total: action.payload[1],
      }
    case UNITOFMEASURMENT_ACTION_TYPES.FETCH_TRASH_UNITOFMEASURMENTS:
      return {
        ...state,
        unitOfMeasurementtrashstate: action.payload[0],
        total: action.payload[1],
      }
    case UNITOFMEASURMENT_ACTION_TYPES.FETCH_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementnamestate: action.payload,
      }
    case UNITOFMEASURMENT_ACTION_TYPES.MULTIHARD_DELETE_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementtrashstate: state.unitOfMeasurementtrashstate.filter(
          (UNITOFMEASURMENT) =>
            //@ts-ignore
            action.payload[0].every(function (e) {
              return UNITOFMEASURMENT.id != e
            })
        ),
      }
    case UNITOFMEASURMENT_ACTION_TYPES.MULTISOFT_DELETE_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementstate: state.unitOfMeasurementstate.filter(
          (UNITOFMEASURMENT) =>
            //@ts-ignore
            action.payload[0].every(function (e) {
              return UNITOFMEASURMENT.id != e
            })
        ),
      }
    case UNITOFMEASURMENT_ACTION_TYPES.MULTI_RECOVER_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementtrashstate: state.unitOfMeasurementtrashstate.filter(
          (UNITOFMEASURMENT) =>
            //@ts-ignore
            action.payload[0].every(function (e) {
              return UNITOFMEASURMENT.id != e
            })
        ),
      }
    case UNITOFMEASURMENT_ACTION_TYPES.SINGLE_RECOVER_UNITOFMEASURMENT:
      return {
        ...state,
        unitOfMeasurementtrashstate: state.unitOfMeasurementtrashstate.filter(
          (
            UNITOFMEASURMENT //@ts-ignore
          ) => UNITOFMEASURMENT.id != action.payload
        ),
      }

    default:
      return state
  }
}
