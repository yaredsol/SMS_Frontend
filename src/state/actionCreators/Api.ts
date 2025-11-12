import axios from 'axios'
import { appUrl } from '../../AppURI'
import { userService } from '../../shared/auth/user-services'
import { collectionQueryBuilder } from '../../shared/collection-query/collection-query-builder'
import { ROLEPERMISSION_STATE } from '../actions/actionRolePermission'
import { ROLE_MANAGEMENT_STATE } from '../actions/actionRoleManagement'
import { USERROLEPERMISSION_STATE } from '../actions/actionUserRolePermission'
import { USERROLE_STATE } from '../actions/actionUserRole'
import { PERMISSION_STATE } from '../actions/actionPermission'
import { PERMISSIONCATEGORY_STATE } from '../actions/actionPermissionCategory'
import { ROLE_STATE } from '../actions/actionRole'
import { TASKCONTROLLER_STATE } from '../actions/actionTaskController'
import { TASKACTION_STATE } from '../actions/actionTaskActions'
import { PORTAL_SETTING_STATE } from '../actions/actionPortalSetting'
import { CONTROLLERACTION_STATE } from '../actions/actionControllerAction'
import { EMPLOYEE_STATE } from '../actions/actionEmployee'
import { DEPARTMENT_STATE } from '../actions/actionDepartment'
import { UNITOFMEASURMENT_STATE } from '../actions/actionUnitOfMeasurement'
import { COMPANY_STATE } from '../actions/actionCompany'
import { ITEM_STATE } from '../actions/actionItem'
import { APPROVERLEVEL_STATE } from '../actions/actionAprroverLevel'
import { BINCARD_STATE } from '../actions/actionBinCard'
import { DELIVERYORDER_STATE } from '../actions/actionDeliveryOrder'
import { PERFORMA_STATE } from '../actions/actionPerforma'
import { PURCHASEORDER_STATE } from '../actions/actionPurchase'
import { PURCHASEREQ_STATE } from '../actions/actionPurchaseReq'
import { SALESCONDEL_STATE } from '../actions/actionSalesConDel'
import { STOREISSUEVOC_STATE } from '../actions/actionStoreIssueVoc'
import { GRN_STATE } from '../actions/actionGRN'
import { ITEMTYPE_STATE } from '../actions/actionItemType'
import { WAREHOUSE_STATE } from '../actions/actionWarehouses'
import { CLIENT_STATE } from '../actions/actionClient'
import { CONSIGNOR_STATE } from '../actions/actionConsignor'
import { SUPPLIER_STATE } from '../actions/actionSupplier'
import { PROJECT_STATE } from '../actions/actionProject'
import { SELS_ON_CONSIGNMENT_STATE } from '../actions/actionSalesConRet'
import { STORE_RETURN_VOUCHER_STATE } from '../actions/actionStoreRetVoc'
import { WAREHOUSEREQ_STATE } from '../actions/actionWareHouseReq'
import { FIXED_ITEM_STATE } from '../actions/actionFixedItem'
import { FIXED_ITEM_REQUEST_STATE } from '../actions/actionFixedItemRequest'
import { CONSIGNER_REQUEST_STATE } from '../actions/actionConsignerRequest'
import { PROJECT_REQUEST_STATE } from '../actions/actionProjectRequest'
import { PROJECT_ITEMS_STATE } from '../actions/actionProjectItems'
import { ACCOUNT_NUM_STATE } from '../actions/actionAccountNum'
import { PERFORMA_NOTE_STATE } from '../actions/actionPerformaNote'
import { TERMANDCONDITION_STATE } from '../actions/actionTermAndConditions'
export const portalSettingApi = (url: string = appUrl + 'PortalSettings') => {
  return {
    fetchAll: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged'),
    fetchTrashPortalSetting: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-PortalSettings', {
          params: collectionQueryBuilder(request),
        }),
    fetchPortalSetting: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged'),
    create: (newRecord: PORTAL_SETTING_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: PORTAL_SETTING_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const notificationApi = (url: string = appUrl + 'Notfications') => {
  return {
    fetchAll: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-all-notification'),
    fetchLatest: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-notification'),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const controllerActionApi = (
  url: string = appUrl + 'ControllerActions'
) => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: Number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-by-controller-id?controllerId=${id}`),
    create: (newRecord: CONTROLLERACTION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}
export const taskActionApi = (url: string = appUrl + 'TaskActions') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashTaskAction: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-task-actions', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + id),
    create: (newRecord: TASKACTION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: TASKACTION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchTaskAction: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
  }
}

export const taskControllerApi = (url: string = appUrl + 'TaskControllers') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashTaskController: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-task-controller', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + id),
    create: (newRecord: TASKCONTROLLER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: TASKCONTROLLER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchTaskController: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
  }
}

export const roleApi = (url: string = appUrl + 'Roles') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashRole: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-roles', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (roleId: number, userId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(
          url +
            `/get-role-with-permission?roleId=${roleId}&userAccountId=${userId}`
        ),
    create: (newRecord: ROLE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: ROLE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    updateTotalCreditHour: (id: number, updatedRecord: ROLE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + `/update-instructor-credit-hour?id=${id}`, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchRole: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
    fetchByUserId: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-by-user-id/' + id),
  }
}

export const permissionCatagoryApi = (
  url: string = appUrl + 'PermissionCategorys'
) => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashPermissionCatagory: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-permission-catagorys', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + id),
    create: (newRecord: PERMISSIONCATEGORY_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: PERMISSIONCATEGORY_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchPermissionCatagory: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
  }
}

export const permissionApi = (url: string = appUrl + 'Permissions') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashPermissions: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-permissions', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + id),
    create: (newRecord: PERMISSION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: PERMISSION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchPermission: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-name`, {
          params: collectionQueryBuilder(request),
        }),
    fetchPermissionbypriv: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-all`, {
          params: collectionQueryBuilder(request),
        }),

    fetchRolePermission: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-name-for-role-permission?roleId=${id}`),
  }
}

export const userRoleApi = (url: string = appUrl + 'UserRoles') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashUserRole: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-user-roles', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + id),
    fetchByUserId: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-by-user-id/' + id),
    create: (newRecord: USERROLE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: USERROLE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (userId: any, roleId: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + `?userId=${userId}&roleId=${roleId}`),
    fetchUserRole: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
  }
}

export const userRolePermissionApi = (
  url: string = appUrl + 'UserRolePermissions'
) => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashUserRole: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash-user-roles', {
          params: collectionQueryBuilder(request),
        }),
    fetchByRoleIdUserIdId: (
      roleId: Number,
      userAccountId: number,
      request: any
    ) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(
          url +
            `/get-by-role-and-user-id?roleId=${roleId}&userId=${userAccountId}`,
          {
            params: collectionQueryBuilder(request),
          }
        ),

    fetchById: (roleId: number, userId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(
          url +
            `/get-role-with-permission?roleId=${roleId}&userAccountId=${userId}`
        ),
    fetchByUserId: (id: Number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-by-user-id/' + id),
    create: (newRecord: USERROLEPERMISSION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: USERROLEPERMISSION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (permissionId: number, userAccountId: number, roleId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(
          url +
            `?permissionId=${permissionId}&userAccountId=${userAccountId}&roleId=${roleId}`
        ),
    fetchUserRole: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
  }
}

export const userAccountApi = (url: string = appUrl + 'UserAccounts') => {
  return {
    updateResetPassword: (newRecord: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/reset-password-by-super-admin', newRecord),
  }
}
export const roleManagementApi = (url: string = appUrl + 'UserAccounts') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-paged`, {
          params: collectionQueryBuilder(request),
        }),
    getAll: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-all`),
    updaterequiredOtp: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + `/update-requires-otp`),
    activeUser: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + `/activate-account?id=${id}`),
    swithUser: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + `/account_switch?id=${id}`),
    blockedUser: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + `/bloack-account?id=${id}`),
    uploadFile: (file: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/upload-profile-photo',file),
    downloadFile: (filePath: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/download-file', filePath),
    update: (id: number, updatedRecord: ROLE_MANAGEMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchByUserId: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-user-role-by-user-id/' + id),
    fetchById: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-by-user-id/' + id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
  }
}

export const rolePermissionApi = (url: string = appUrl + 'RolePermissions') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchById: (id: Number, request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-by-roleId?roleId=${id}`, {
          params: collectionQueryBuilder(request),
        }),
    create: (newRecord: ROLEPERMISSION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    addPermission: (newRecord: ROLEPERMISSION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/add-new-permission-in-role/', newRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
  }
}

export const employeeApi = (url: string = appUrl + 'Employees') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashEmployee: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request),
        }),
    create: (newRecord: EMPLOYEE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: EMPLOYEE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchEmployee: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
    fetchEmployeeWithDepartmentId: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name-with-departmentid'),

    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-delete-soft', id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-recovery', id),
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/single-recovery` + '/' + id),
  }
}

export const departmentApi = (url: string = appUrl + 'Departments') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchTrashDepartment: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request),
        }),
    create: (newRecord: DEPARTMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: DEPARTMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
    fetchDepartment: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-delete-soft', id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-recovery', id),
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/single-recovery` + '/' + id),
  }
}

export const unitOfMeasurementApi = (
  url: string = appUrl + 'UnitOfMeasurements'
) => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchUnitOfMeasurement: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),
    fetchTrashUnitOfMeasurement: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request),
        }),
    create: (newRecord: UNITOFMEASURMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: UNITOFMEASURMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),

    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-delete-soft', id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-recovery', id),
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/single-recovery` + '/' + id),
  }
}

export const companyApi = (url: string = appUrl + 'Companies') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchCompany: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-all'),
    fetchTrashCompany: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request),
        }),
    create: (newRecord: COMPANY_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: COMPANY_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),

    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-delete-soft', id),
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/multi-delete-hard`, id),
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + '/multi-recovery', id),
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url + `/single-recovery` + '/' + id),
  }
}

export const itemApi = (url: string = appUrl + 'Items') => {
  return {
    // Fetch all items with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchItemList: (id: number) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(url + `/get-paged-item-list?accessoryForId=${id}`),
    
    fetchFilter: (newRecord: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + newRecord),
    // Fetch an item by its name.
    fetchItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch item name endpoint.
    // Fetch an item by its name.
    fetchWarehouseItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch item name endpoint.

    // Fetch all trashed items using query parameters.
    fetchTrashItem: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new item.
    create: (newRecord: ITEM_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new item data.

    // Update an existing item by ID.
    update: (id: number, updatedRecord: ITEM_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated item data.

    // Delete an item by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the item.

    // Soft-delete multiple items by their IDs.
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-delete-soft', id), // Send POST request for soft-deleting multiple items.

    // Hard-delete multiple items by their IDs.
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/multi-delete-hard`, id), // Send POST request for hard-deleting multiple items.

    // Recover multiple items by their IDs.
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-recovery', id), // Send POST request to recover multiple items.

    // Recover a single item by its ID.
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/single-recovery` + '/' + id), // Send POST request to recover a single item.
  }
}

export const approverLevelApi = (url: string = appUrl + 'ApproverLevels') => {
  return {
    // Fetch all ApproverLevels with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an ApproverLevel by its name.
    fetchApproverLevel: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch ApproverLevel name endpoint.

    // Fetch all trashed ApproverLevels using query parameters.
    fetchTrashApproverLevel: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new APPROVERLEVEL.
    create: (newRecord: APPROVERLEVEL_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new APPROVERLEVEL data.

    // Update an existing APPROVERLEVEL by ID.
    update: (id: number, updatedRecord: APPROVERLEVEL_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated APPROVERLEVEL data.

    // Delete an APPROVERLEVEL by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the APPROVERLEVEL.

    // Soft-delete multiple APPROVERLEVELs by their IDs.
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-delete-soft', id), // Send POST request for soft-deleting multiple APPROVERLEVELs.

    // Hard-delete multiple APPROVERLEVELs by their IDs.
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/multi-delete-hard`, id), // Send POST request for hard-deleting multiple APPROVERLEVELs.

    // Recover multiple APPROVERLEVELs by their IDs.
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-recovery', id), // Send POST request to recover multiple APPROVERLEVELs.

    // Recover a single APPROVERLEVEL by its ID.
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/single-recovery` + '/' + id), // Send POST request to recover a single APPROVERLEVEL.
  }
}

export const binCardApi = (url: string = appUrl + 'StockCards') => {
  return {
    // Fetch all BinCards with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchFiter: (newRecord: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + newRecord),
    // Update an existing BINCARD by ID.
    update: (id: number, updatedRecord: BINCARD_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated BINCARD data.
    //BINCARD LIST Api
    fetchAllBINCARDList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-stock-card-list?StockCardId=${id}`),

    // Fetch BINCARD by its name.
    fetchBINCARDList: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-items-in-stock-card-list'),
    fetchBINCARDListFixedItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-items-in-stock-card-list-fixed-item'), // Fetch GRNList name endpoint.
  }
}

export const deliveryOrderApi = (url: string = appUrl + 'DeliveryOrders') => {
  return {
    // Fetch all DeliveryOrders with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllFixedItem: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-fixed-item', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllProject: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-project', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllConsignor: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-consignor', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an DeliveryOrder by its name.
    fetchDeliveryOrder: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch DeliveryOrder name endpoint.

    // Create a new DeliveryOrder.
    create: (newRecord: DELIVERYORDER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new DELIVERYORDER data.

    // Update an existing DELIVERYORDER by ID.
    update: (id: number, updatedRecord: DELIVERYORDER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated DELIVERYORDER data.
    fetchAllDeliveryItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-DeliveryOrder-list?DeliveryOrderId=${id}`),

    createDeliveryItem: (newRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/create-performa-invoice-item', newRecord), // Send POST request with the new Performa data.

    // Update an existing Performa by ID.
    updateDeliveryItem: (id: number, updatedRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-performa-invoice-item?id=${id}`, updatedRecord), // Send PUT request with the updated Performa data.
        mergeRequest: (newRecord: DELIVERYORDER_STATE) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .post(url+'/merge-delivery-order', newRecord), // Send POST request with the new PurchaseReq data.
      
  }
}



export const performaApi = (url: string = appUrl + 'PerformaInvoices') => {
  return {
    // Fetch all Performas with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllAccessory: () =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(url + '/get-all-accessory'),
    fetchAllPerformaApproved: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approved-performas', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    // Fetch an Performa by its name.
    fetchPerforma: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch Performa name endpoint.
    // Create a new Performa.
    create: (newRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new Performa data.

    // Update an existing Performa by ID.
    update: (id: number, updatedRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated Performa data.

    // Delete an Performa by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the Performa.
    fetchAllPerformaItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-PerformaInvoice-items?performaInvoiceId=${id}`),

    // Fetch an Performa by its name.
    fetchPerformaItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch Performa name endpoint.
    // Create a new Performa.
    createPerformaItem: (newRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/create-performa-invoice-item', newRecord), // Send POST request with the new Performa data.
    createPerformaAccessory: (newRecord: PERFORMA_STATE) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .post(url + '/create-performa-invoice-accessory-item', newRecord), // Send POST request with the new Performa data.
    // Update an existing Performa by ID.
    updatePerformaAccessoryItem: (id: number, updatedRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-performa-invoice-accessory-item?id=${id}`, updatedRecord), // Send PUT request with the updated Performa data.

    // Update an existing Performa by ID.
    updatePerformaItem: (id: number, updatedRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-performa-invoice-item?id=${id}`, updatedRecord), // Send PUT request with the updated Performa data.

    // Delete an Performa by its ID.
    deletePerformaItem: (performaInvoiceItemId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(
          url +
            `/performaInvoicelistId?performaInvoiceItemId=${performaInvoiceItemId}`
        ),
        deletePerformaAccessoryItem: (performainvoiceAccessoryId: number) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .delete(
              url +
                `/performaInvoice-accessory-itemId?performainvoiceAccessoryId=${performainvoiceAccessoryId}`
            ),
            
    fetchAllPerformaTerms: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url +
            `/get-paged-PerformaInvoice-term-and-conditions?PerformaInvoiceId=${id}`
        ),

    // Fetch an Performa by its name.
    fetchPerformaTerms: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch Performa name endpoint.
    // Create a new Performa.
    createPerformaTerms: (newRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/create-performa-invoice-term-and-condition/', newRecord), // Send POST request with the new Performa data.

    // Update an existing Performa by ID.
    updatePerformaTerms: (id: number, updatedRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(
          url + `/update-performa-invoice-term-and-condition?id=${id}`,
          updatedRecord
        ), // Send PUT request with the updated Performa data.

    // Delete an Performa by its ID.
    deletePerformaTerms: (performaInvoiceTermConditionId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(
          url +
            `/performaInvoice-term-and-conditionId?performaInvoiceTermConditionId=${performaInvoiceTermConditionId}`
        ),

    fetchAllPerformaNotes: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-PerformaInvoice-notes?PerformaInvoiceId=${id}`),
fetchAllPerformaAccessory: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-accessory-list?itemId=${id}`),
fetchAllProjectAccessory: (id: number) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(url + `/get-paged-accessory-list-for-project?itemId=${id}`),

fetchAllConsignorAccessory: (id: number) =>
  axios
    .create({
      headers: {
        Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
      },
    })
    .get(url + `/get-paged-accessory-list-for-consignor?itemId=${id}`),
    // Fetch an Performa by its name.

    createPerformaNotes: (newRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/create-performa-invoice-note/', newRecord), // Send POST request with the new Performa data.

    // Update an existing Performa by ID.
    updatePerformaNotes: (id: number, updatedRecord: PERFORMA_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-performa-invoice-note?id=${id}`, updatedRecord), // Send PUT request with the updated Performa data.

    // Delete an Performa by its ID.
    deletePerformaNotes: (performaInvoiceNoteId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(
          url +
            `/performaInvoice-noteId?performaInvoiceNoteId=${performaInvoiceNoteId}`
        ),
    // Send DELETE request for the Performa.
  }
}

export const purchaseOrderApi = (url: string = appUrl + 'PurchaseOrders') => {
  return {
    // Fetch all PurchaseOrders with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an PurchaseOrder by its name.
    fetchPurchaseOrder: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-by-performa-invoice-id?performaInvoiceId=${id}`),
    // Fetch PurchaseOrder name endpoint.
    // Create a new PurchaseOrder.
    create: (newRecord: PURCHASEORDER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new PurchaseOrder data.

    // Update an existing PurchaseOrder by ID.
    update: (id: number, updatedRecord: PURCHASEORDER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated PurchaseOrder data.

    // Delete an PurchaseOrder by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the PurchaseOrder.
  }
}

export const purchaseReqApi = (
  url: string = appUrl + 'PurchaseRequisitions'
) => {
  return {
    // Fetch all PurchaseReqs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an PurchaseReq by its name.
    fetchPurchaseReq: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch PurchaseReq name endpoint.
    // Create a new PurchaseReq.
    create: (newRecord: PURCHASEREQ_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new PurchaseReq data.
  // Create a merge PurchaseReq.
  mergeRequest: (newRecord: PURCHASEREQ_STATE) =>
    axios
      .create({
        headers: {
          Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
        },
      })
      .post(url+'/merge-purchase-requesition', newRecord), // Send POST request with the new PurchaseReq data.

    // Update an existing PurchaseReq by ID.
    update: (id: number, updatedRecord: PURCHASEREQ_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated PurchaseReq data.

    // Delete an PurchaseReq by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the PurchaseReq.
         //purchaseReq LIST Api
    fetchAllpurchaseReqList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-PurchaseRequisition-list?PurchaseRequisitionId=${id}`),

    // Fetch an purchaseReq by its name.
    fetchpurchaseReqList: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch purchaseReqList name endpoint.

    // Create a new purchaseReqList.
    createPurchaseReqList: (newRecord: PURCHASEREQ_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/Purchase-RequisitionList-create', newRecord), // Send POST request with the new purchaseReqList data.

    // Update an existing purchaseReqList by ID.
    updatePurchaseReqList: (id: number, updatedRecord: PURCHASEREQ_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-purchase-requestion-list?id=${id}`, updatedRecord), // Send PUT request with the updated purchaseReqList data.
    // Delete an purchaseReqList by its ID.
    deletePurchaseReqList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + `/purchaseRequisition-list?id=${id}`), // Send DELETE request for the purchaseReqList.
  }
}

export const salesConDelApi = (
  url: string = appUrl + 'SalesOnConsignmentDeliverySheets'
) => {
  return {
    // Fetch all SalesConDels with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an SalesConDel by its name.
    fetchSalesConDel: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch SalesConDel name endpoint.
    // Create a new SalesConDel.
    create: (newRecord: SALESCONDEL_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new SALESCONDEL data.

    // Update an existing SALESCONDEL by ID.
    update: (id: number, updatedRecord: SALESCONDEL_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated SALESCONDEL data.

    // Delete an SALESCONDEL by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the SALESCONDEL.
  }
}

export const storeIssueVocApi = (
  url: string = appUrl + 'StoreIssueVouchers'
) => {
  return {
    // Fetch all StoreIssueVocs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchFiter: (newRecord: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + newRecord),
    fetchStoreIssueVocItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + `/get-paged-StoreIssueVoucher-list?storeIssueVoucherId=${id}`
        ),
    fetchStoreIssueVocItemsForProject: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url +
            `/get-paged-StoreIssueVoucher-list-for-project?storeIssueVoucherId=${id}`
        ),
    fetchStoreIssueVocItemsForConsinor: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url +
            `/get-paged-StoreIssueVoucher-list-for-consinor?storeIssueVoucherId=${id}`
        ),
    fetchStoreIssueVocItemsForFixedItem: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url +
            `/get-paged-for-fixed-item`
        ),
    // Fetch an StoreIssueVoc by its name.
    fetchStoreIssueVoc: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged'), // Fetch StoreIssueVoc name endpoint.
    // Create a new StoreIssueVoc.
    create: (newRecord: STOREISSUEVOC_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new STOREISSUEVOC data.

    // Update an existing STOREISSUEVOC by ID.
    update: (id: number, updatedRecord: STOREISSUEVOC_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated STOREISSUEVOC data.

    // RETete an STOREISSUEVOC by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the SALESCONDEL.
    fetchConsienorApprove: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged-for-consienor'), // Fetch SalesOnConsignmentList name endpoint.
    fetchConsienor: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-for-consienor', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }), // Fetch SalesOnConsignmentList name endpoint.
    fetchProjectApprove: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged-for-project'), // Fetch SalesOnConsignmentList name endpoint.
    fetchProject: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-for-project', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchPerforma: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged'), // Fetch SalesOnConsignmentList name endpoint.
    fetchFixedItemApprove: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + '/get-approve-store-issue-voucher-form-paged-for-fixed-item'
        ), // Fetch SalesOnConsignmentList name endpoint.
    fetchFixedItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-for-fixed-item'), // Fetch SalesOnConsignmentList name endpoint.
  }
}

export const GRNApi = (url: string = appUrl + 'GoodsReceivings') => {
  return {
    // Fetch all GRNs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an GRN by its name.
    fetchGRN: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch GRN name endpoint.

    // Fetch all trashed GRNs using query parameters.
    fetchTrashGRN: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new GRN.
    create: (newRecord: GRN_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new GRN data.

    // Update an existing GRN by ID.
    update: (id: number, updatedRecord: GRN_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated GRN data.

    // Delete an GRN by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the GRN.
    //GRN LIST Api
    fetchAllGRNList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-grn-list?goodsReceivingId=${id}`),

    // Fetch an GRN by its name.
    fetchGRNList: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch GRNList name endpoint.

    // Fetch all trashed GRNLists using query parameters.
    fetchTrashGRNList: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new GRNList.
    createGRNList: (newRecord: GRN_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/goods-receiving-list-create', newRecord), // Send POST request with the new GRNList data.

    // Update an existing GRNList by ID.
    updateGRNList: (id: number, updatedRecord: GRN_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-grn-list?id=${id}`, updatedRecord), // Send PUT request with the updated GRNList data.
    // Delete an GRNList by its ID.
    deleteGRNList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + `/delete-grn-list?id=${id}`), // Send DELETE request for the GRNList.
  }
}

export const ItemTypeApi = (url: string = appUrl + 'ItemTypes') => {
  return {
    // Fetch all GRNs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an GRN by its name.
    fetchItemType: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch ItemType name endpoint.

    // Fetch all trashed ItemTypes using query parameters.
    fetchTrashItemType: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new ItemType.
    create: (newRecord: ITEMTYPE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new ItemType data.

    // Update an existing ItemType by ID.
    update: (id: number, updatedRecord: ITEMTYPE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated ItemType data.

    // Delete an ItemType by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the ItemType.

    // Soft-delete multiple ItemTypes by their IDs.
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-delete-soft', id), // Send POST request for soft-deleting multiple ItemTypes.

    // Hard-delete multiple ItemTypes by their IDs.
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/multi-delete-hard`, id), // Send POST request for hard-deleting multiple ItemTypes.

    // Recover multiple ItemTypes by their IDs.
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-recovery', id), // Send POST request to recover multiple ItemTypes.

    // Recover a single ItemType by its ID.
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/single-recovery` + '/' + id), // Send POST request to recover a single ItemType.
  }
}

export const warehouseApi = (url: string = appUrl + 'Warehouses') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchWarehouse: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),

    create: (newRecord: WAREHOUSE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: WAREHOUSE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const clientApi = (url: string = appUrl + 'Clients') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchClient: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),

    create: (newRecord: CLIENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: CLIENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const consignorApi = (url: string = appUrl + 'Consignors') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchConsignor: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),

    create: (newRecord: CONSIGNOR_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: CONSIGNOR_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const supplierApi = (url: string = appUrl + 'Suppliers') => {
  return {
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request),
        }),
    fetchSupplier: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),

    create: (newRecord: SUPPLIER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: SUPPLIER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const salesOnConsignmentApi = (
  url: string = appUrl + 'SalesOnConsignments'
) => {
  return {
    // Fetch all SELS_ON_CONSIGNMENTs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an SELS_ON_CONSIGNMENT by its name.
    fetchSalesOnConsignment: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch SELS_ON_CONSIGNMENT name endpoint.

    // Fetch all trashed SELS_ON_CONSIGNMENTs using query parameters.
    fetchTrashSalesOnConsignment: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new SELS_ON_CONSIGNMENT.
    create: (newRecord: SELS_ON_CONSIGNMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new SELS_ON_CONSIGNMENT data.

    // Update an existing SELS_ON_CONSIGNMENT by ID.
    update: (id: number, updatedRecord: SELS_ON_CONSIGNMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated SELS_ON_CONSIGNMENT data.

    // Delete an SELS_ON_CONSIGNMENT by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the SELS_ON_CONSIGNMENT.

    fetchAllSalesOnConsignmentList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-grn-list?goodsReceivingId=${id}`),

    // Fetch an SELS_ON_CONSIGNMENT by its name.
    fetchSalesOnConsignmentList: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch SalesOnConsignmentList name endpoint.

    // Fetch all trashed SELS_ON_CONSIGNMENTLists using query parameters.
    fetchTrashSalesOnConsignmentList: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new SELS_ON_CONSIGNMENTList.
    createSalesOnConsignmentList: (newRecord: SELS_ON_CONSIGNMENT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/goods-receiving-list-create', newRecord), // Send POST request with the new SELS_ON_CONSIGNMENTList data.

    // Update an existing SELS_ON_CONSIGNMENTList by ID.
    updateSalesOnConsignmentList: (
      id: number,
      updatedRecord: SELS_ON_CONSIGNMENT_STATE
    ) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-grn-list?id=${id}`, updatedRecord), // Send PUT request with the updated SELS_ON_CONSIGNMENTList data.
    // Delete an SELS_ON_CONSIGNMENTList by its ID.
    deleteSalesOnConsignmentList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/delete-grn-list' + id), // Send DELETE request for the SELS_ON_CONSIGNMENTList.
  }
}

export const storeReturnVoucherApi = (
  url: string = appUrl + 'StoreReturnVouchers'
) => {
  return {
    // Fetch all STORE_RETURN_VOUCHERs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an STORE_RETURN_VOUCHER by its name.
    fetchStoreReturnVoucher: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch STORE_RETURN_VOUCHER name endpoint.

    // Fetch all trashed STORE_RETURN_VOUCHERs using query parameters.
    fetchApprovedStoreReturnVoucher: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new STORE_RETURN_VOUCHER.
    create: (newRecord: STORE_RETURN_VOUCHER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new STORE_RETURN_VOUCHER data.

    // Update an existing STORE_RETURN_VOUCHER by ID.
    update: (id: number, updatedRecord: STORE_RETURN_VOUCHER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated STORE_RETURN_VOUCHER data.

    // Delete an STORE_RETURN_VOUCHER by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the STORE_RETURN_VOUCHER.

    fetchAllStoreReturnVoucherList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + `/get-paged-StoreReturnVoucher-list?StoreReturnVoucherId=${id}`
        ),
    fetchAllStoreReturnVoucherListForProject: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + `/get-paged-StoreIssueVoucher-list-for-project?StoreReturnVoucherId=${id}`
        ),
    fetchAllStoreReturnVoucherListForConsignor: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + `/get-paged-StoreIssueVoucher-list-for-consinor?StoreReturnVoucherId=${id}`
        ),
    fetchAllStoreReturnVoucherListForFixedItem: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + `/get-paged-StoreIssueVoucher-list-for-fixeditem?StoreReturnVoucherId=${id}`
        ),
    
    // Fetch an STORE_RETURN_VOUCHER by its name.
    fetchStoreReturnVoucherList: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch SalesOnConsignmentList name endpoint.

    // Fetch all trashed STORE_RETURN_VOUCHERLists using query parameters.
    fetchTrashStoreReturnVoucherList: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new STORE_RETURN_VOUCHERList.
    createStoreReturnVoucherList: (newRecord: STORE_RETURN_VOUCHER_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/store-return-voucher-form-list-create', newRecord), // Send POST request with the new STORE_RETURN_VOUCHERList data.

    // Update an existing STORE_RETURN_VOUCHERList by ID.
    updateStoreReturnVoucherList: (
      id: number,
      updatedRecord: STORE_RETURN_VOUCHER_STATE
    ) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-store-return-voucher-list?id=${id}`, updatedRecord), // Send PUT request with the updated STORE_RETURN_VOUCHERList data.
    // Delete an STORE_RETURN_VOUCHERList by its ID.
    deleteStoreReturnVoucherList: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + `/StoreReturnVoucher-list?id=${id} `), // Send DELETE request for the STORE_RETURN_VOUCHERList.

    fetchConsienorApprove: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged-for-consienor'), // Fetch SalesOnConsignmentList name endpoint.
        fetchConsienor: (request: any) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(url + '/get-paged-for-consienor', {
              params: collectionQueryBuilder(request), // Convert request object to query parameters.
            }),
        fetchProjectApprove: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged-for-project'), // Fetch SalesOnConsignmentList name endpoint.
     fetchProject: (request: any) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(url + '/get-paged-for-project', {
              params: collectionQueryBuilder(request), // Convert request object to query parameters.
            }),
        fetchPerforma: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-store-issue-voucher-form-paged'), // Fetch SalesOnConsignmentList name endpoint.
    fetchFixedItemApprove: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + '/get-approve-store-issue-voucher-form-paged-for-fixed-item'
        ), // Fetch SalesOnConsignmentList name endpoint.
   fetchFixedItem: (request: any) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(url + '/get-paged-for-fixed-item', {
              params: collectionQueryBuilder(request), // Convert request object to query parameters.
            }),
      }
}

export const projectApi = (url: string = appUrl + 'Projects') => {
  return {
    // Fetch all projects with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an project by its name.
    fetchProject: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch project name endpoint.

    // Fetch all trashed projects using query parameters.
    fetchTrashProject: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new project.
    create: (newRecord: PROJECT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new project data.

    // Update an existing project by ID.
    update: (id: number, updatedRecord: PROJECT_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated project data.

    // Delete an project by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the project.

    // Soft-delete multiple projects by their IDs.
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-delete-soft', id), // Send POST request for soft-deleting multiple projects.

    // Hard-delete multiple projects by their IDs.
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/multi-delete-hard`, id), // Send POST request for hard-deleting multiple projects.

    // Recover multiple projects by their IDs.
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-recovery', id), // Send POST request to recover multiple projects.

    // Recover a single project by its ID.
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/single-recovery` + '/' + id), // Send POST request to recover a single item.
  }
}

export const warehouseReqApi = (
  url: string = appUrl + 'WarehouseRequisitionForms'
) => {
  return {
    // Fetch all Performas with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllProject: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-for-project', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllConsignor: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-for-consinor', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchAllFixedItem: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-for-fixed-item', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchApproved: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-approve-warehouse-requisition-form-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchApprovedProject: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + '/get-approve-warehouse-requisition-form-paged-for-project',
          {
            params: collectionQueryBuilder(request), // Convert request object to query parameters.
          }
        ),
    fetchApprovedConsignor: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + '/get-approve-warehouse-requisition-form-paged-for-consinor',
          {
            params: collectionQueryBuilder(request), // Convert request object to query parameters.
          }
        ),
    fetchApprovedFixedItem: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + '/get-approve-warehouse-requisition-form-paged-for-fixed-item',
          {
            params: collectionQueryBuilder(request), // Convert request object to query parameters.
          }
        ),
    fetchFilter: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-filter', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchFilterProject: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-filter-for-project', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchFilterConsignor: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-filter-for-consinor', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    fetchFilterFixedItem: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-filter-for-fixed-item', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),
    // Fetch an Performa by its name.
    fetchWarehouseReq: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch Performa name endpoint.
    // Create a new Performa.
    fetchWarehouseReqItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url +
            `/get-paged-WarehouseRequisitionForm-list?warehouseRequisitionFormId=${id}`
        ),

    create: (newRecord: WAREHOUSEREQ_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new Performa data.

    // Update an existing Performa by ID.
    update: (id: number, updatedRecord: WAREHOUSEREQ_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated Performa data.

    // Delete an Performa by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the Performa.
  }
}

export const consignerRequestApi = (url: string = appUrl + 'ConsignorRequests') => {
  return {
    // Fetch all ProjectRequest with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an ConsignerRequest by its name.
    fetchConsignerRequest: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch ConsignerRequest name endpoint.
    // Create a new ConsignerRequest.
    create: (newRecord: CONSIGNER_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new ConsignerRequest data.
        createConsignorAccessory: (newRecord: CONSIGNER_REQUEST_STATE) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .post(url + '/create-consignor-accessory-item', newRecord),
        updateConsignorAccessoryItem: (id: number, updatedRecord: CONSIGNER_REQUEST_STATE) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .put(url + `/update-cosignor-accessory-item?id=${id}`, updatedRecord), // Send PUT request with the updated Performa data.
      deleteConsignorAccessoryItem: (consignorAccessoryRequestId: number) =>
        axios
          .create({
            headers: {
              Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
            },
          })
          .delete(
            url +
              `/consignor-accessory-itemId?consignorAccessoryRequestId=${consignorAccessoryRequestId}`
          ),
    // Update an existing ConsignerRequest by ID.
    update: (id: number, updatedRecord: CONSIGNER_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated ConsignerRequest data.

    // Delete an ConsignerRequest by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the ConsignerRequest.
    fetchAllConsignerRequestItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url +
            `/get-paged-consignor-list?consignorRequestId=${id}`
        ),
        fetchAllConsignerRequestItemNotSold: (id: number) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
              },
            })
            .get(
              url +
                `/get-paged-consignor-list-not-sold?consignorRequestId=${id}`
            ),
    
    // Fetch an ConsignerRequest by its name.
    fetchConsignerRequestItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch ConsignerRequest name endpoint.
    // Create a new ConsignerRequest.
    createConsignerRequestItem: (newRecord: CONSIGNER_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/consignor-list-create', newRecord), // Send POST request with the new ConsignerRequest data.

    // Update an existing ConsignerRequest by ID.
    updateConsignerRequestItem: (
      id: number,
      updatedRecord: CONSIGNER_REQUEST_STATE
    ) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-cosignor-request-list?id=${id}`, updatedRecord), // Send PUT request with the updated ConsignerRequest data.

    // Delete an ConsignerRequest by its ID.
    deleteConsignerRequestItem: (consignerRequestItemId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + `/onsignorRequest-list=${consignerRequestItemId}`), // Send DELETE request for the ConsignerRequest.
  }
}

export const projectRequestApi = (url: string = appUrl + 'ProjectRequests') => {
  return {
    // Fetch all ProjectRequests with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an ProjectRequest by its name.
    fetchProjectRequest: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch ProjectRequest name endpoint.
    // Create a new ProjectRequest.
    create: (newRecord: PROJECT_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new ProjectRequest data.

    // Update an existing ProjectRequest by ID.
    update: (id: number, updatedRecord: PROJECT_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated ProjectRequest data.

    // Delete an ProjectRequest by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the ProjectRequest.
    fetchAllProjectRequestItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(
          url + `/get-paged-ProjectRequestInvoice-items?projectRequestId=${id}`
        ),

    // Fetch an ProjectRequest by its name.
    fetchProjectRequestItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch ProjectRequest name endpoint.
    // Create a new ProjectRequest.
    createProjectRequestItem: (newRecord: PROJECT_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/create-performa-invoice-item', newRecord), // Send POST request with the new ProjectRequest data.

    // Update an existing ProjectRequest by ID.
    updateProjectRequestItem: (
      id: number,
      updatedRecord: PROJECT_REQUEST_STATE
    ) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-performa-invoice-item?id=${id}`, updatedRecord), // Send PUT request with the updated ProjectRequest data.

    // Delete an ProjectRequest by its ID.
    deleteProjectRequestItem: (projectRequestItemId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + `/projectRequestlistId=${projectRequestItemId}`), // Send DELETE request for the ProjectRequest.
  }
}

export const fixedItemRequestApi = (
  url: string = appUrl + 'FixedItemRequests'
) => {
  return {
    // Fetch all FixedItemRequests with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an FixedItemRequest by its name.
    fetchFixedItemRequest: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch FixedItemRequest name endpoint.
    // Create a new FixedItemRequest.
    create: (newRecord: FIXED_ITEM_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new FixedItemRequest data.

    // Update an existing FixedItemRequest by ID.
    update: (id: number, updatedRecord: FIXED_ITEM_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated FixedItemRequest data.

    // Delete an FixedItemRequest by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the FixedItemRequest.
    fetchAllFixedItemRequestItems: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + `/get-paged-fixedtemRequest-list?FixedItemRequestId=${id}`),

    // Fetch an FixedItemRequest by its name.
    fetchFixedItemRequestItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged-fixedtemRequest-list'), // Fetch FixedItemRequest name endpoint.
    // Create a new FixedItemRequest.
    createFixedItemRequestItem: (newRecord: FIXED_ITEM_REQUEST_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/fixed-item-list-create', newRecord), // Send POST request with the new FixedItemRequest data.

    // Update an existing FixedItemRequest by ID.
    updateFixedItemRequestItem: (
      id: number,
      updatedRecord: FIXED_ITEM_REQUEST_STATE
    ) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + `/update-fixed-item-list?id=${id}`, updatedRecord), // Send PUT request with the updated FixedItemRequest data.

    // Delete an FixedItemRequest by its ID.
    deleteFixedItemRequestItem: (fixedItemRequestItemId: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + `/fixedItemRequestlistId=${fixedItemRequestItemId}`), // Send DELETE request for the FixedItemRequest.
  }
}

export const fixedItemApi = (url: string = appUrl + 'FixedItems') => {
  return {
    // Fetch all fixed fixed items with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an fixed item by its name.
    fetchFixedItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-name'), // Fetch fixed item name endpoint.

    // Fetch all trashed fixed items using query parameters.
    fetchTrashFixedItem: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-trash', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Create a new fixed item.
    create: (newRecord: FIXED_ITEM_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new fixed item data.

    // Update an existing fixed item by ID.
    update: (id: number, updatedRecord: FIXED_ITEM_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated fixed item data.

    // Delete an fixed item by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the fixed item.

    // Soft-delete multiple fixed items by their IDs.
    multiSoftDelete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-delete-soft', id), // Send POST request for soft-deleting multiple fixed items.

    // Hard-delete multiple fixed items by their IDs.
    multiHardDelete: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/multi-delete-hard`, id), // Send POST request for hard-deleting multiple fixed items.

    // Recover multiple fixed items by their IDs.
    multiRecovery: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + '/multi-recovery', id), // Send POST request to recover multiple fixed items.

    // Recover a single fixed item by its ID.
    singleRecovery: (id: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url + `/single-recovery` + '/' + id), // Send POST request to recover a single fixed item.
  }
}

export const projectItemsApi = (url: string = appUrl + 'ProjectItems') => {
  return {
    fetchAll: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + `/get-paged?projectId=${id}`),
        fetchNotDelivered: (id: number) =>
          axios
            .create({
              headers: {
                Authorization: `Bearer ${userService.token}`,
              },
            })
            .get(url + `/get-paged-for-not-delivered?projectId=${id}`),
    
    fetchProjectItem: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .get(url + '/get-name'),

    create: (newRecord: PROJECT_ITEMS_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .post(url, newRecord),
    update: (id: number, updatedRecord: PROJECT_ITEMS_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .put(url + '/' + id, updatedRecord),
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`,
          },
        })
        .delete(url + '/' + id),
  }
}

export const AccountNumApi = (url: string = appUrl + 'AccountNumbers') => {
  return {
    // Fetch all GRNs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an GRN by its name.
    fetchAccountNum: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch ItemType name endpoint.

    
    // Create a new ItemType.
    create: (newRecord: ACCOUNT_NUM_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new ItemType data.

    // Update an existing ItemType by ID.
    update: (id: number, updatedRecord: ACCOUNT_NUM_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated ItemType data.

    // Delete an ItemType by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the ItemType.

    
  }
}


export const TermAndConditionApi = (url: string = appUrl + 'TermandConditions') => {
  return {
    // Fetch all GRNs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an GRN by its name.
    fetchPerformaNotes: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch ItemType name endpoint.

    
    // Create a new ItemType.
    create: (newRecord: TERMANDCONDITION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new ItemType data.

    // Update an existing ItemType by ID.
    update: (id: number, updatedRecord: TERMANDCONDITION_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated ItemType data.

    // Delete an ItemType by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the ItemType.

    
  }
}


export const PerformaNoteApi = (url: string = appUrl + 'PerformaNotes') => {
  return {
    // Fetch all GRNs with pagination using query parameters.
    fetchAll: (request: any) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-paged', {
          params: collectionQueryBuilder(request), // Convert request object to query parameters.
        }),

    // Fetch an GRN by its name.
    fetchPerformaNotes: () =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .get(url + '/get-all'), // Fetch ItemType name endpoint.

    
    // Create a new ItemType.
    create: (newRecord: PERFORMA_NOTE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .post(url, newRecord), // Send POST request with the new ItemType data.

    // Update an existing ItemType by ID.
    update: (id: number, updatedRecord: PERFORMA_NOTE_STATE) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .put(url + '/' + id, updatedRecord), // Send PUT request with the updated ItemType data.

    // Delete an ItemType by its ID.
    delete: (id: number) =>
      axios
        .create({
          headers: {
            Authorization: `Bearer ${userService.token}`, // Add authorization header with a Bearer token.
          },
        })
        .delete(url + '/' + id), // Send DELETE request for the ItemType.

    
  }
}
