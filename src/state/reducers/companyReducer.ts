import {
  ACTION_COMPANY,
  COMPANY_STATE,
} from '../actions/actionCompany'
import { COMPANY_ACTION_TYPES } from '../actiontypes'

const initialState = {
  companystate: [],
  companytrashstate: [],
  companynamestate: [],
  loading: false,
  total: 0,
}

export const COMPANY_REDUCER = (
  state: COMPANY_STATE = initialState,
  action: ACTION_COMPANY
) => {
  switch (action.type) {
    case COMPANY_ACTION_TYPES.CREATE_COMPANY:
      return {
        ...state,
        companystate: [...state.companystate, action.payload],
      }

    case COMPANY_ACTION_TYPES.UPDATE_COMPANY:
      return {
        ...state,
        companystate: state.companystate.map((COMPANY) => {
          //@ts-expect-error
          return COMPANY.id == action.payload[1].id
            ? action.payload[1]
            : COMPANY
        }),
      }
    case COMPANY_ACTION_TYPES.DELETE_COMPANY:
      return {
        ...state,
        companystate: state.companystate.filter(
          (
            COMPANY //@ts-ignore
          ) => COMPANY.id != action.payload
        ),
      }
    case COMPANY_ACTION_TYPES.FETCH_ALL_COMPANY:
      return {
        ...state,
        companystate: action.payload[0],
        total: action.payload[1],
      }
    case COMPANY_ACTION_TYPES.FETCH_TRASH_COMPANYS:
      return {
        ...state,
        companytrashstate: action.payload[0],
        total: action.payload[1],
      }
    case COMPANY_ACTION_TYPES.FETCH_COMPANY:
      return {
        ...state,
        companynamestate: action.payload,
      }
    case COMPANY_ACTION_TYPES.MULTIHARD_DELETE_COMPANY:
      return {
        ...state,
        companytrashstate: state.companytrashstate.filter((COMPANY) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return COMPANY.id != e
          })
        ),
      }
    case COMPANY_ACTION_TYPES.MULTISOFT_DELETE_COMPANY:
      return {
        ...state,
        companystate: state.companystate.filter((COMPANY) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return COMPANY.id != e
          })
        ),
      }
    case COMPANY_ACTION_TYPES.MULTI_RECOVER_COMPANY:
      return {
        ...state,
        companytrashstate: state.companytrashstate.filter((COMPANY) =>
          //@ts-ignore
          action.payload[0].every(function (e) {
            return COMPANY.id != e
          })
        ),
      }
    case COMPANY_ACTION_TYPES.SINGLE_RECOVER_COMPANY:
      return {
        ...state,
        companytrashstate: state.companytrashstate.filter(
          (
            COMPANY //@ts-ignore
          ) => COMPANY.id != action.payload
        ),
      }

    default:
      return state
  }
}
