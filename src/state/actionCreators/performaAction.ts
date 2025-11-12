import { performaApi } from './Api'
import { Dispatch } from 'redux'
import { PERFORMA_ACTION_TYPES } from '../actiontypes'
import { ACTION_PERFORMA, PERFORMA_STATE } from '../actions/actionPerforma'

export const fetchAll =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchAll(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchAllPerformaApproved =
  (onSuccess: any, onFetchAllError: any, request: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchAllPerformaApproved(request)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchPerforma =
  () => (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchPerforma()
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_PERFORMA,
          payload: response.data,
        })
      })
  }

export const create =
  (data: PERFORMA_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .create(data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.CREATE_PERFORMA,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }

export const update =
  (id: any, data: PERFORMA_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .update(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.UPDATE_PERFORMA,
          payload: [id, response.data],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data)
        } else {
          return onUpdateError(err.message)
        }
      })
  }

export const Delete =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .delete(id)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.DELETE_PERFORMA,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }

export const fetchAllPerformaItems =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchAllPerformaItems(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ITEMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const fetchPerformaItem =
  () => (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchPerformaItem()
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_PERFORMA_ITEMS,
          payload: response.data,
        })
      })
  }

export const createPerformaItem =
  (data: PERFORMA_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .createPerformaItem(data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.CREATE_PERFORMA_ITEMS,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }


export const updatePerformaItem =
  (id: any, data: PERFORMA_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .updatePerformaItem(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_ITEMS,
          payload: [id, response.data],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data)
        } else {
          return onUpdateError(err.message)
        }
      })
  }


  export const createPerformaAccessory =
  (data: PERFORMA_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .createPerformaAccessory(data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.CREATE_PERFORMA_ACCESSORY,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }
  export const updatePerformaAccessoryItem =
  (id: any, data: PERFORMA_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .updatePerformaAccessoryItem(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_ACCESSORY,
          payload: [id, response.data],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data)
        } else {
          return onUpdateError(err.message)
        }
      })
  }
export const deletePerformaItem =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .deletePerformaItem(id)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.DELETE_PERFORMA_ITEMS,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }

export const fetchAllPerformaNotes =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchAllPerformaNotes(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_NOTES,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }

export const createPerformaNotes =
  (data: PERFORMA_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .createPerformaNotes(data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.CREATE_PERFORMA_NOTES,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }

export const updatePerformaNotes =
  (id: any, data: PERFORMA_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .updatePerformaNotes(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_NOTES,
          payload: [id, response.data],
        })
        onSuccess()
      })
     .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data)
        } else {
          return onUpdateError(err.message)
        }
      })
  }

export const deletePerformaNotes =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .deletePerformaNotes(id)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.DELETE_PERFORMA_NOTES,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }

export const fetchAllPerformaTerms =
  (onSuccess: any, onFetchAllError: any, id: number) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchAllPerformaTerms(id)
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_TERMS,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }
export const fetchPerformaTerms =
  () => (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchPerformaTerms()
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_PERFORMA_TERMS,
          payload: response.data,
        })
      })
  }

export const createPerformaTerms =
  (data: PERFORMA_STATE, onSuccess: any, onCreateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .createPerformaTerms(data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.CREATE_PERFORMA_TERMS,
          payload: response.data,
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onCreateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onCreateError(err.response.data)
        } else {
          return onCreateError(err.message)
        }
      })
  }

export const updatePerformaTerms =
  (id: any, data: PERFORMA_STATE, onSuccess: any, onUpdateError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .updatePerformaTerms(id, data)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.UPDATE_PERFORMA_TERMS,
          payload: [id, response.data],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else if (err.response.data != null) {
          return onUpdateError(err.response.data)
        } else {
          return onUpdateError(err.message)
        }
      })
  }

export const deletePerformaTerms =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .deletePerformaTerms(id)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.DELETE_PERFORMA_TERMS,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }

  export const deletePerformaAccessoryItem =
  (id: any, onSuccess: any, onDeleteError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .deletePerformaAccessoryItem(id)
      .then((response) => {
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.DELETE_PERFORMA_ACCESSORY,
          payload: [id],
        })
        onSuccess()
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onDeleteError(err.response.data.message)
        } else if (err.response.data != null) {
          return onDeleteError(err.response.data)
        } else {
          return onDeleteError(err.message)
        }
      })
  }

  
export const fetchAllPerformaAccessory =
(onSuccess: any, onFetchAllError: any, id: number) =>
(useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
  performaApi()
    .fetchAllPerformaAccessory(id)
    .then((response) => {
      const data = response.data
      useAuthDispatch({
        type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ACCESSORY,
        payload: [data],
      })
      onSuccess()
    })
    .catch((err) => {
      return onFetchAllError(err.response.data.message)
    })
}


export const fetchAllProjectAccessory =
(onSuccess: any, onFetchAllError: any, id: number) =>
(useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
  performaApi()
    .fetchAllProjectAccessory(id)
    .then((response) => {
      const data = response.data
      useAuthDispatch({
        type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ACCESSORY,
        payload: [data],
      })
      onSuccess()
    })
    .catch((err) => {
      return onFetchAllError(err.response.data.message)
    })
}

export const fetchAllConsignorAccessory =
(onSuccess: any, onFetchAllError: any, id: number) =>
(useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
  performaApi()
    .fetchAllConsignorAccessory(id)
    .then((response) => {
      const data = response.data
      useAuthDispatch({
        type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ACCESSORY,
        payload: [data],
      })
      onSuccess()
    })
    .catch((err) => {
      return onFetchAllError(err.response.data.message)
    })
}
export const fetchAllAccessory =
  (onSuccess: any, onFetchAllError: any) =>
  (useAuthDispatch: Dispatch<ACTION_PERFORMA>) => {
    performaApi()
      .fetchAllAccessory()
      .then((response) => {
        const data = response.data
        useAuthDispatch({
          type: PERFORMA_ACTION_TYPES.FETCH_ALL_PERFORMA_ACCESSORY,
          payload: [data],
        })
        onSuccess()
      })
      .catch((err) => {
        return onFetchAllError(err.response.data.message)
      })
  }