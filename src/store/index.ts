// Importing all exports from the Reducer file as REDUCER.
import { AUTHENTICATION_REDUCER } from '../state/reducers/authenticationReducer'
import * as TASKACTION_REDUCER from '../state/reducers/taskActionReducers'
import * as TASKCONTROLLER_REDUCER from '../state/reducers/taskControllerReducers'
import * as PERMISSION_REDUCER from '../state/reducers/permissionReducer'
import * as PERMISSIONCATEGORY_REDUCER from '../state/reducers/permissionCatagoryReducer'
import * as USERTYPE_REDUCER from '../state/reducers/userTypeReducers'
import * as USERACCOUNT_REDUCER from '../state/reducers/usersReducers'
import * as USERROLE_REDUCER from '../state/reducers/userRoleReducers'
import * as USERROLEPERMISSION_REDUCER from '../state/reducers/userRolePermissionReducer'
import * as ROLE_MANAGEMENT_REDUCER from '../state/reducers/roleManagementReducer'
import * as ROLE_REDUCER from '../state/reducers/roleReducer'
import * as CONTROLLERACTION_REDUCER from '../state/reducers/controllerActionReducer'
import * as ROLEPERMISSION_REDUCER from '../state/reducers/rolePermissionReducer'
import * as PORTAL_SETTING_REDUCER from '../state/reducers/portalSettingReducer'
import * as NOTIFICATION_REDUCER from '../state/reducers/notificationReducer'
import * as EMPLOYEE_REDUCER from '../state/reducers/employeeReducer'
import * as DEPARTMENT_REDUCER from '../state/reducers/departmentReducer'
import * as UNITOFMEASURMENT_REDUCER from '../state/reducers/unitOfMeasurementReducer'
import * as COMPANY_REDUCER from '../state/reducers/companyReducer'
import * as ITEM_REDUCER from '../state/reducers/itemReducer'
import * as APPROVERLEVEL_REDUCER from '../state/reducers/approverLevelReducer'
import * as BINCARD_REDUCER from '../state/reducers/bincardReducer'
import * as DELIVERYORDER_REDUCER from '../state/reducers/deliveryOrderReducer'
import * as PERFORMA_REDUCER from '../state/reducers/performaReducer'
import * as PURCHASEORDER_REDUCER from '../state/reducers/purchaseOrderReducer'
import * as PURCHASEREQ_REDUCER from '../state/reducers/purchaseReqReducer'
import * as SALESCONDEL_REDUCER from '../state/reducers/salesConDelReducer'
import * as SELS_ON_CONSIGNMENT_REDUCER from '../state/reducers/salesConRetReducer'
import * as STOREISSUEVOC_REDUCER from '../state/reducers/storeIssueVocReducer'
import * as GRN_REDUCER from '../state/reducers/grnReducer'
import * as ITEMTYPE_REDUCER from '../state/reducers/itemTypeReducer'
import * as WAREHOUSE_REDUCER from '../state/reducers/warehouseReducer'
import * as CLIENT_REDUCER from '../state/reducers/clientReducer'
import * as CONSIGNOR_REDUCER from '../state/reducers/consignorReducer'
import * as SUPPLIER_REDUCER from '../state/reducers/supplierReducer'
import * as WAREHOUSEREQ_REDUCER from '../state/reducers/wareHouseReqReducer'
import * as STORE_RETURN_VOUCHER_REDUCER from '../state/reducers/storeReturnVoucherReducer'
import * as PROJECT_REDUCER from '../state/reducers/projectReducer'
import * as FIXED_ITEM_REDUCER from '../state/reducers/fixedItemReducer'
import * as FIXED_ITEM_REQUEST_REDUCER from '../state/reducers/fixedItemRequestReducer'
import * as CONSIGNER_REQUEST_REDUCER from '../state/reducers/consignerRequestReducer'
import * as PROJECT_REQUEST_REDUCER from '../state/reducers/projectRequestReducer'
import * as PROJECT_ITEMS_REDUCER from '../state/reducers/projectitemReducer'
import * as ACCOUNT_NUM_REDUCER from '../state/reducers/accountNumReducer'
import * as TERMANDCONDITION_REDUCER from '../state/reducers/termAndConditionReducer'
import * as PERFORMA_NOTE_REDUCER from '../state/reducers/perfromaNoteReducer'

// Importing the STATE interface to define the application state structure.
import { ACCOUNTSTATE } from '../state/actions/actionAccount'
import { TASKACTION_STATE } from '../state/actions/actionTaskActions'
import { TASKCONTROLLER_STATE } from '../state/actions/actionTaskController'
import { PERMISSIONCATEGORY_STATE } from '../state/actions/actionPermissionCategory'
import { PERMISSION_STATE } from '../state/actions/actionPermission'
import { USERROLEPERMISSION_STATE } from '../state/actions/actionUserRolePermission'
import { ROLE_STATE } from '../state/actions/actionRole'
import { USERROLE_STATE } from '../state/actions/actionUserRole'
import { CONTROLLERACTION_STATE } from '../state/actions/actionControllerAction'
import { ROLEPERMISSION_STATE } from '../state/actions/actionRolePermission'
import { NOTIFICATION_STATE } from '../state/actions/actionNotification'
import { PORTAL_SETTING_STATE } from '../state/actions/actionPortalSetting'
import { EMPLOYEE_STATE } from '../state/actions/actionEmployee'
import { DEPARTMENT_STATE } from '../state/actions/actionDepartment'
import { UNITOFMEASURMENT_STATE } from '../state/actions/actionUnitOfMeasurement'
import { COMPANY_STATE } from '../state/actions/actionCompany'
import { ITEM_STATE } from '../state/actions/actionItem'
import { APPROVERLEVEL_STATE } from '../state/actions/actionAprroverLevel'
import { BINCARD_STATE } from '../state/actions/actionBinCard'
import { DELIVERYORDER_STATE } from '../state/actions/actionDeliveryOrder'
import { PERFORMA_STATE } from '../state/actions/actionPerforma'
import { PURCHASEORDER_STATE } from '../state/actions/actionPurchase'
import { PURCHASEREQ_STATE } from '../state/actions/actionPurchaseReq'
import { SALESCONDEL_STATE } from '../state/actions/actionSalesConDel'
import { SELS_ON_CONSIGNMENT_STATE } from '../state/actions/actionSalesConRet'
import { STOREISSUEVOC_STATE } from '../state/actions/actionStoreIssueVoc'
import { GRN_STATE } from '../state/actions/actionGRN'
import { ITEMTYPE_STATE } from '../state/actions/actionItemType'
import { WAREHOUSE_STATE } from '../state/actions/actionWarehouses'
import { CLIENT_STATE } from '../state/actions/actionClient'
import { SUPPLIER_STATE } from '../state/actions/actionSupplier'
import { CONSIGNOR_STATE } from '../state/actions/actionConsignor'
import { WAREHOUSEREQ_STATE } from '../state/actions/actionWareHouseReq'
import { STORE_RETURN_VOUCHER_STATE } from '../state/actions/actionStoreRetVoc'
import { PROJECT_STATE } from '../state/actions/actionProject'
import { FIXED_ITEM_STATE } from '../state/actions/actionFixedItem'
import { FIXED_ITEM_REQUEST_STATE } from '../state/actions/actionFixedItemRequest'
import { CONSIGNER_REQUEST_STATE } from '../state/actions/actionConsignerRequest'
import { PROJECT_REQUEST_STATE } from '../state/actions/actionProjectRequest'
import { PROJECT_ITEMS_STATE } from '../state/actions/actionProjectItems'
import { ACCOUNT_NUM_STATE } from '../state/actions/actionAccountNum'
import { TERMANDCONDITION_STATE } from '../state/actions/actionTermAndConditions'
import { PERFORMA_NOTE_STATE } from '../state/actions/actionPerformaNote'


// Defining the structure of the application's global state.
export interface ApplicationState {
  // Represents the state managed by the reducer.
  ACCOUNTSTATE: ACCOUNTSTATE
  TASKACTION_STATE: TASKACTION_STATE
  TASKCONTROLLER_STATE: TASKCONTROLLER_STATE
  PERMISSIONCATEGORY_STATE: PERMISSIONCATEGORY_STATE
  PERMISSION_STATE: PERMISSION_STATE
  USERROLEPERMISSION_STATE: USERROLEPERMISSION_STATE
  ROLE_STATE: ROLE_STATE
  USERROLE_STATE: USERROLE_STATE
  CONTROLLERACTION_STATE: CONTROLLERACTION_STATE
  ROLEPERMISSION_STATE: ROLEPERMISSION_STATE
  NOTIFICATION_STATE: NOTIFICATION_STATE
  PORTAL_SETTING_STATE: PORTAL_SETTING_STATE
  EMPLOYEE_STATE: EMPLOYEE_STATE
  DEPARTMENT_STATE: DEPARTMENT_STATE
  UNITOFMEASURMENT_STATE: UNITOFMEASURMENT_STATE
  COMPANY_STATE: COMPANY_STATE
  ITEM_STATE: ITEM_STATE
  APPROVERLEVEL_STATE: APPROVERLEVEL_STATE
  BINCARD_STATE: BINCARD_STATE
  DELIVERYORDER_STATE: DELIVERYORDER_STATE
  PERFORMA_STATE: PERFORMA_STATE
  PURCHASEORDER_STATE: PURCHASEORDER_STATE
  PURCHASEREQ_STATE: PURCHASEREQ_STATE
  SALESCONDEL_STATE: SALESCONDEL_STATE
  SELS_ON_CONSIGNMENT_STATE: SELS_ON_CONSIGNMENT_STATE
  STOREISSUEVOC_STATE: STOREISSUEVOC_STATE
  GRN_STATE: GRN_STATE
  ITEMTYPE_STATE: ITEMTYPE_STATE
  WAREHOUSE_STATE: WAREHOUSE_STATE
  CLIENT_STATE: CLIENT_STATE
  SUPPLIER_STATE: SUPPLIER_STATE
  CONSIGNOR_STATE: CONSIGNOR_STATE
  WAREHOUSEREQ_STATE: WAREHOUSEREQ_STATE
  STORE_RETURN_VOUCHER_STATE: STORE_RETURN_VOUCHER_STATE
  PROJECT_STATE: PROJECT_STATE
  FIXED_ITEM_STATE: FIXED_ITEM_STATE
  FIXED_ITEM_REQUEST_STATE: FIXED_ITEM_REQUEST_STATE
  CONSIGNER_REQUEST_STATE: CONSIGNER_REQUEST_STATE
  PROJECT_REQUEST_STATE: PROJECT_REQUEST_STATE
  PROJECT_ITEMS_STATE: PROJECT_ITEMS_STATE
  ACCOUNT_NUM_STATE:ACCOUNT_NUM_STATE
  TERMANDCONDITION_STATE:TERMANDCONDITION_STATE
  PERFORMA_NOTE_STATE:PERFORMA_NOTE_STATE
}
// Combining reducers into a single object for use in the Redux store.
export const reducers = {
  // Mapping REDUCER to its exported function.
  AUTHENTICATION_REDUCER: AUTHENTICATION_REDUCER,
  TASKACTION_REDUCER: TASKACTION_REDUCER.TASKACTION_REDUCER,
  TASKCONTROLLER_REDUCER: TASKCONTROLLER_REDUCER.TASKCONTROLLER_REDUCER,
  PERMISSION_REDUCER: PERMISSION_REDUCER.PERMISSION_REDUCER,
  PERMISSIONCATEGORY_REDUCER:
    PERMISSIONCATEGORY_REDUCER.PERMISSIONCATEGORY_REDUCER,
  USERTYPE_REDUCER: USERTYPE_REDUCER.USERTYPE_REDUCER,
  USERACCOUNT_REDUCER: USERACCOUNT_REDUCER,
  USERROLE_REDUCER: USERROLE_REDUCER.USERROLE_REDUCER,
  USERROLEPERMISSION_REDUCER:
    USERROLEPERMISSION_REDUCER.USERROLEPERMISSION_REDUCER,
  ROLE_MANAGEMENT_REDUCER: ROLE_MANAGEMENT_REDUCER.ROLE_MANAGEMENT_REDUCER,
  ROLE_REDUCER: ROLE_REDUCER.ROLE_REDUCER,
  CONTROLLERACTION_REDUCER: CONTROLLERACTION_REDUCER.CONTROLLERACTION_REDUCER,
  ROLEPERMISSION_REDUCER: ROLEPERMISSION_REDUCER.ROLEPERMISSION_REDUCER,
  NOTIFICATION_REDUCER: NOTIFICATION_REDUCER.NOTIFICATION_REDUCER,
  PORTAL_SETTING_REDUCER: PORTAL_SETTING_REDUCER.PORTAL_SETTING_REDUCER,
  EMPLOYEE_REDUCER: EMPLOYEE_REDUCER.EMPLOYEE_REDUCER,
  DEPARTMENT_REDUCER: DEPARTMENT_REDUCER.DEPARTMENT_REDUCER,
  UNITOFMEASURMENT_REDUCER: UNITOFMEASURMENT_REDUCER.UNITOFMEASURMENT_REDUCER,
  COMPANY_REDUCER: COMPANY_REDUCER.COMPANY_REDUCER,
  ITEM_REDUCER: ITEM_REDUCER.ITEM_REDUCER,
  APPROVERLEVEL_REDUCER: APPROVERLEVEL_REDUCER.APPROVERLEVEL_REDUCER,
  BINCARD_REDUCER: BINCARD_REDUCER.BINCARD_REDUCER,
  DELIVERYORDER_REDUCER: DELIVERYORDER_REDUCER.DELIVERYORDER_REDUCER,
  PERFORMA_REDUCER: PERFORMA_REDUCER.PERFORMA_REDUCER,
  PURCHASEORDER_REDUCER: PURCHASEORDER_REDUCER.PURCHASEORDER_REDUCER,
  PURCHASEREQ_REDUCER: PURCHASEREQ_REDUCER.PURCHASEREQ_REDUCER,
  SALESCONDEL_REDUCER: SALESCONDEL_REDUCER.SALESCONDEL_REDUCER,
  SELS_ON_CONSIGNMENT_REDUCER:
    SELS_ON_CONSIGNMENT_REDUCER.SELS_ON_CONSIGNMENT_REDUCER,
  STOREISSUEVOC_REDUCER: STOREISSUEVOC_REDUCER.STOREISSUEVOC_REDUCER,
  GRN_REDUCER: GRN_REDUCER.GRN_REDUCER,
  ITEMTYPE_REDUCER: ITEMTYPE_REDUCER.ITEMTYPE_REDUCER,
  WAREHOUSE_REDUCER: WAREHOUSE_REDUCER.WAREHOUSE_REDUCER,
  CLIENT_REDUCER: CLIENT_REDUCER.CLIENT_REDUCER,
  SUPPLIER_REDUCER: SUPPLIER_REDUCER.SUPPLIER_REDUCER,
  CONSIGNOR_REDUCER: CONSIGNOR_REDUCER.CONSIGNOR_REDUCER,
  WAREHOUSEREQ_REDUCER: WAREHOUSEREQ_REDUCER.WAREHOUSEREQ_REDUCER,
  STORE_RETURN_VOUCHER_REDUCER:
    STORE_RETURN_VOUCHER_REDUCER.STORE_RETURN_VOUCHER_REDUCER,
  PROJECT_REDUCER: PROJECT_REDUCER.PROJECT_REDUCER,
  FIXED_ITEM_REDUCER: FIXED_ITEM_REDUCER.FIXED_ITEM_REDUCER,
  FIXED_ITEM_REQUEST_REDUCER:
    FIXED_ITEM_REQUEST_REDUCER.FIXED_ITEM_REQUEST_REDUCER,
  CONSIGNER_REQUEST_REDUCER:
    CONSIGNER_REQUEST_REDUCER.CONSIGNER_REQUEST_REDUCER,
  PROJECT_REQUEST_REDUCER: PROJECT_REQUEST_REDUCER.PROJECT_REQUEST_REDUCER,
  PROJECT_ITEMS_REDUCER: PROJECT_ITEMS_REDUCER.PROJECT_ITEMS_REDUCER,
  ACCOUNT_NUM_REDUCER:ACCOUNT_NUM_REDUCER.ACCOUNT_NUM_REDUCER,
  TERMANDCONDITION_REDUCER:TERMANDCONDITION_REDUCER.TERMANDCONDITION_REDUCER,
  PERFORMA_NOTE_REDUCER:PERFORMA_NOTE_REDUCER.PERFORMA_NOTE_REDUCER,
}
// Defining a type for asynchronous actions (thunks) in the application.
export interface AppThunkAction<TAction> {
  (dispatch: (action: TAction) => void, getState: () => ApplicationState): void;
  // A thunk action receives `dispatch` and `getState` as arguments and performs side effects.
}