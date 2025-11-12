import {
 ACTION_PORTAL_SETTING,
 PORTAL_SETTING_STATE,
} from "../actions/actionPortalSetting";
import { PORTAL_SETTING_ACTION_TYPES } from "../actiontypes";

const initialState = {
 portalsettingstate: [],
 portalsettingtrashstate: [],
 portalsettingnamestate:[],
 loading: false,
 total: 0,
};

export const PORTAL_SETTING_REDUCER = (
 state: PORTAL_SETTING_STATE = initialState,
 action: ACTION_PORTAL_SETTING
) => {
 switch (action.type) {
   case PORTAL_SETTING_ACTION_TYPES.CREATE_PORTAL_SETTING:
     return {
       ...state,
       portalsettingstate: [...state.portalsettingstate, action.payload],
     };

   case PORTAL_SETTING_ACTION_TYPES.UPDATE_PORTAL_SETTING:
     return {
       ...state,
       portalsettingstate: state.portalsettingstate.map((portalsetting:any) => {
         //@ts-expect-error
         return portalsetting.id == action.payload[1].id
           ? action.payload[1]
           : portalsetting;
       }),
     };
   case PORTAL_SETTING_ACTION_TYPES.DELETE_PORTAL_SETTING:
     return {
       ...state,
       portalsettingstate: state.portalsettingstate.filter(
         (
           portalsetting //@ts-ignore
         ) => portalsetting.id != action.payload
       ),
     };
   case PORTAL_SETTING_ACTION_TYPES.FETCH_ALL_PORTAL_SETTING:
     return {
       ...state,
       portalsettingstate: action.payload[0],
       total: action.payload[1],
     };

   case PORTAL_SETTING_ACTION_TYPES.FETCH_TRASH_PORTAL_SETTING:
     return {
       ...state,
       portalsettingtrashstate: action.payload[0],
       total: action.payload[1],
     };

   case PORTAL_SETTING_ACTION_TYPES.FETCH_PORTAL_SETTING:
     return {
       ...state,
       portalsettingnamestate: action.payload,
     };
   case PORTAL_SETTING_ACTION_TYPES.FETCH_BY_ID_PORTAL_SETTING:
     return {
       ...state,
       portalsettingstate: action.payload,
     };
     case PORTAL_SETTING_ACTION_TYPES.MULTIHARD_DELETE_PORTAL_SETTING:
       return {
         ...state,
         portalsettingtrashstate: state.portalsettingtrashstate.filter(
           (
             portalsetting //@ts-ignore
           ) => action.payload[0].every(function (e) {
             return portalsetting.id != e;
           })
         ),
       };
   case PORTAL_SETTING_ACTION_TYPES.MULTISOFT_DELETE_PORTAL_SETTING:
       return {
         ...state,
         portalsettingstate: state.portalsettingstate.filter(
           (
             portalsetting //@ts-ignore
           ) => action.payload[0].every(function (e) {
             return portalsetting.id != e;
           })
         ),
       };
   case PORTAL_SETTING_ACTION_TYPES.MULTI_RECOVER_PORTAL_SETTING:
       return {
         ...state,
         portalsettingtrashstate: state.portalsettingtrashstate.filter(
           (
             portalsetting //@ts-ignore
           ) => action.payload[0].every(function (e) {
             return portalsetting.id != e;
           })
         ),
       };
   case PORTAL_SETTING_ACTION_TYPES.SINGLE_RECOVER_PORTAL_SETTING:
     return {
       ...state,
       portalsettingtrashstate: state.portalsettingtrashstate.filter(
         (
           portalsetting //@ts-ignore
         ) => portalsetting.id != action.payload
       ),
     };

   default:
     return state;
 }
};
