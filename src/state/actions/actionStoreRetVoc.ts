import { STORE_RETURN_VOUCHER_ACTION_TYPES } from '../actiontypes'

export interface STORE_RETURN_VOUCHER_STATE {
  loading?: boolean
  storereturnvoucherstate: STORE_RETURN_VOUCHER[] // Array of active STORE_RETURN_VOUCHERs.
  storereturnvouchertrashstate: STORE_RETURN_VOUCHER[] // Array of trashed STORE_RETURN_VOUCHERs.
  storereturnvouchernamestate: STORE_RETURN_VOUCHER[] // Array of STORE_RETURN_VOUCHER names.
  storereturnvoucherliststate: STORE_RETURN_VOUCHER[] // Array of active STORE_RETURN_VOUCHERs.
  storereturnvoucherlisttrashstate: STORE_RETURN_VOUCHER[] // Array of trashed STORE_RETURN_VOUCHERs.
  storereturnvoucherlistnamestate: STORE_RETURN_VOUCHER[] // Array of STORE_RETURN_VOUCHER names.
  
  storereturnprojectstate: STORE_RETURN_VOUCHER[]
  storereturnitemstate: STORE_RETURN_VOUCHER[]
  storereturnconsignerstate: STORE_RETURN_VOUCHER[]
}

export interface STORE_RETURN_VOUCHER {
  id: number
  requestedBy: any
  requisitionNumber: any
  date: any
  issuedBy: any
  authorizedBy: any
  receivedBy: any
  status: any
  subTotal: any
  vAT: any
  total: any
  deliveredBy: any
}

interface CREATE_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.CREATE_STORE_RETURN_VOUCHER // Action type for creating an STORE_RETURN_VOUCHER.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the state array for STORE_RETURN_VOUCHERs.
}

// Action for updating an existing STORE_RETURN_VOUCHER.
interface UPDATE_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.UPDATE_STORE_RETURN_VOUCHER // Action type for updating an STORE_RETURN_VOUCHER.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the updated state array for STORE_RETURN_VOUCHERs.
}

// Action for deleting an STORE_RETURN_VOUCHER.
interface DELETE_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.DELETE_STORE_RETURN_VOUCHER // Action type for deleting an STORE_RETURN_VOUCHER.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for fetching all STORE_RETURN_VOUCHERs.
interface FETCH_ALL_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHER // Action type for fetching all STORE_RETURN_VOUCHERs.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the fetched state array for STORE_RETURN_VOUCHERs.
}

// Action for fetching trashed STORE_RETURN_VOUCHERs.
interface FETCH_TRASH_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_TRASH_STORE_RETURN_VOUCHERS // Action type for fetching trashed STORE_RETURN_VOUCHERs.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single STORE_RETURN_VOUCHER.
interface FETCH_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_STORE_RETURN_VOUCHER // Action type for fetching a single STORE_RETURN_VOUCHER.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the fetched STORE_RETURN_VOUCHER state.
}

// Action for hard deleting multiple STORE_RETURN_VOUCHERs.
interface MULTIHARD_DELETE_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.MULTIHARD_DELETE_STORE_RETURN_VOUCHER // Action type for hard deleting STORE_RETURN_VOUCHERs.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple STORE_RETURN_VOUCHERs.
interface MULTISOFT_DELETE_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.MULTISOFT_DELETE_STORE_RETURN_VOUCHER // Action type for soft deleting STORE_RETURN_VOUCHERs.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple STORE_RETURN_VOUCHERs.
interface MULTI_RECOVER_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.MULTI_RECOVER_STORE_RETURN_VOUCHER // Action type for recovering multiple STORE_RETURN_VOUCHERs.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for recovering a single STORE_RETURN_VOUCHER.
interface SINGLE_RECOVER_STORE_RETURN_VOUCHER_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.SINGLE_RECOVER_STORE_RETURN_VOUCHER // Action type for recovering a single STORE_RETURN_VOUCHER.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for creating a new STORE_RETURN_VOUCHERLIST.
interface CREATE_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.CREATE_STORE_RETURN_VOUCHERLIST // Action type for creating an STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the state array for STORE_RETURN_VOUCHERLISTs.
}

// Action for updating an existing STORE_RETURN_VOUCHERLIST.
interface UPDATE_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.UPDATE_STORE_RETURN_VOUCHERLIST // Action type for updating an STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the updated state array for STORE_RETURN_VOUCHERLISTs.
}

// Action for deleting an STORE_RETURN_VOUCHERLIST.
interface DELETE_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.DELETE_STORE_RETURN_VOUCHERLIST // Action type for deleting an STORE_RETURN_VOUCHERLIST.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for fetching all STORE_RETURN_VOUCHERLISTs.
interface FETCH_ALL_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_ALL_STORE_RETURN_VOUCHERLIST // Action type for fetching all STORE_RETURN_VOUCHERLISTs.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the fetched state array for STORE_RETURN_VOUCHERLISTs.
}

// Action for fetching trashed STORE_RETURN_VOUCHERLISTs.
interface FETCH_TRASH_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_TRASH_STORE_RETURN_VOUCHERLISTS // Action type for fetching trashed STORE_RETURN_VOUCHERLISTs.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the trashed state array.
}

// Action for fetching a single STORE_RETURN_VOUCHERLIST.
interface FETCH_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_STORE_RETURN_VOUCHERLIST // Action type for fetching a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Payload containing the fetched STORE_RETURN_VOUCHERLIST state.
}

// Action for hard deleting multiple STORE_RETURN_VOUCHERLISTs.
interface MULTIHARD_DELETE_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.MULTIHARD_DELETE_STORE_RETURN_VOUCHERLIST // Action type for hard deleting STORE_RETURN_VOUCHERLISTs.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for soft deleting multiple STORE_RETURN_VOUCHERLISTs.
interface MULTISOFT_DELETE_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.MULTISOFT_DELETE_STORE_RETURN_VOUCHERLIST // Action type for soft deleting STORE_RETURN_VOUCHERLISTs.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for recovering multiple STORE_RETURN_VOUCHERLISTs.
interface MULTI_RECOVER_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.MULTI_RECOVER_STORE_RETURN_VOUCHERLIST // Action type for recovering multiple STORE_RETURN_VOUCHERLISTs.
  payload?: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

// Action for recovering a single STORE_RETURN_VOUCHERLIST.
interface SINGLE_RECOVER_STORE_RETURN_VOUCHERLIST_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.SINGLE_RECOVER_STORE_RETURN_VOUCHERLIST // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_PERFORMA_APPROVED_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PERFORMA_APPROVED_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_PROJECT_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PROJECT_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_PROJECT_APPROVED_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_PROJECT_APPROVED_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_COSIGNOR_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_COSIGNOR_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_COSIGNOR_APPROVED_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_COSIGNOR_APPROVED_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_FIXED_ITEM_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_FIXED_ITEM_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}

interface FETCH_FIXED_ITEM_APPROVED_SRV_ACTION {
  type: STORE_RETURN_VOUCHER_ACTION_TYPES.FETCH_FIXED_ITEM_APPROVED_SRV // Action type for recovering a single STORE_RETURN_VOUCHERLIST.
  payload: STORE_RETURN_VOUCHER_STATE[] // Optional payload for state changes.
}
// Union type for all possible actions related to STORE_RETURN_VOUCHERs.
export type ACTION_STORE_RETURN_VOUCHER =
  | CREATE_STORE_RETURN_VOUCHER_ACTION // Represents creating an STORE_RETURN_VOUCHER.
  | UPDATE_STORE_RETURN_VOUCHER_ACTION // Represents updating an STORE_RETURN_VOUCHER.
  | DELETE_STORE_RETURN_VOUCHER_ACTION // Represents deleting an STORE_RETURN_VOUCHER.
  | FETCH_ALL_STORE_RETURN_VOUCHER_ACTION // Represents fetching all STORE_RETURN_VOUCHERs.
  | MULTIHARD_DELETE_STORE_RETURN_VOUCHER_ACTION // Represents hard deleting multiple STORE_RETURN_VOUCHERs.
  | MULTISOFT_DELETE_STORE_RETURN_VOUCHER_ACTION // Represents soft deleting multiple STORE_RETURN_VOUCHERs.
  | MULTI_RECOVER_STORE_RETURN_VOUCHER_ACTION // Represents recovering multiple STORE_RETURN_VOUCHERs.
  | SINGLE_RECOVER_STORE_RETURN_VOUCHER_ACTION // Represents recovering a single STORE_RETURN_VOUCHER.
  | FETCH_STORE_RETURN_VOUCHER_ACTION // Represents fetching a single STORE_RETURN_VOUCHER.
  | FETCH_TRASH_STORE_RETURN_VOUCHER_ACTION // Represents fetching trashed STORE_RETURN_VOUCHERs.
  | CREATE_STORE_RETURN_VOUCHERLIST_ACTION // Represents creating an STORE_RETURN_VOUCHERLIST.
  | UPDATE_STORE_RETURN_VOUCHERLIST_ACTION // Represents updating an STORE_RETURN_VOUCHERLIST.
  | DELETE_STORE_RETURN_VOUCHERLIST_ACTION // Represents deleting an STORE_RETURN_VOUCHERLIST.
  | FETCH_ALL_STORE_RETURN_VOUCHERLIST_ACTION // Represents fetching all STORE_RETURN_VOUCHERLISTs.
  | MULTIHARD_DELETE_STORE_RETURN_VOUCHERLIST_ACTION // Represents hard deleting multiple STORE_RETURN_VOUCHERLISTs.
  | MULTISOFT_DELETE_STORE_RETURN_VOUCHERLIST_ACTION // Represents soft deleting multiple STORE_RETURN_VOUCHERLISTs.
  | MULTI_RECOVER_STORE_RETURN_VOUCHERLIST_ACTION // Represents recovering multiple STORE_RETURN_VOUCHERLISTs.
  | SINGLE_RECOVER_STORE_RETURN_VOUCHERLIST_ACTION // Represents recovering a single STORE_RETURN_VOUCHERLIST.
  | FETCH_STORE_RETURN_VOUCHERLIST_ACTION // Represents fetching a single STORE_RETURN_VOUCHERLIST.
  | FETCH_TRASH_STORE_RETURN_VOUCHERLIST_ACTION // Represents fetching trashed STORE_RETURN_VOUCHERLISTs.
  | FETCH_PERFORMA_APPROVED_SRV_ACTION
  | FETCH_PROJECT_SRV_ACTION
  | FETCH_PROJECT_APPROVED_SRV_ACTION
  | FETCH_COSIGNOR_SRV_ACTION
  | FETCH_COSIGNOR_APPROVED_SRV_ACTION
  | FETCH_FIXED_ITEM_SRV_ACTION
  | FETCH_FIXED_ITEM_APPROVED_SRV_ACTION

