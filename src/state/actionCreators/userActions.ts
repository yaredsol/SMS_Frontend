import { ALERT_ACTION_TYPES, USER_ACTION_TYPES } from '../actiontypes'
import { alertActions } from '../actions/alertActions'
import { userServiceOther, alertService, AlertType } from '../../_services'
import { ACCOUNTSTATE, ACTION_USER } from '../actions/actionAccount'
import { Dispatch } from 'redux'
import { roleManagementApi } from './Api'

//@ts-ignore
// Login Action Creator
export const login =
  (UserName: ACCOUNTSTATE, Password: any, onSuccess: any, onLoginError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USER>) => {
    userServiceOther
      .login(UserName, Password, onLoginError)
      .then((response) => {
        return onSuccess(response)
      })
      .catch((err: any) => {
        return console.log(err)
      })
  }

export const userInfoS =
  (token: any, submitUser: any, onLoginError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USER>) => {
    userServiceOther
      .userInfo(token)
      .then(() => {
        return submitUser()
      })
      .catch((err) => {
        return onLoginError(err.message)
      })
  }

const refreshToken = () => {
  return 0
}

const validateResetToken = (token: any) => {
  return 0
}

// Forget Password Action Creator
const forgotPassword = (Email: any, forgetSucces: any, forgetError: any) => {
  const request = (Email: any) => {
    return { type: USER_ACTION_TYPES.FORGOT_PASSWORD_REQUEST, Email }
  }

  const success = (Email: any) => {
    return { type: USER_ACTION_TYPES.FORGOT_PASSWORD_SUCCESS, Email }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.FORGOT_PASSWORD_FAILURE, error }
  }
  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request({ Email }))

    userServiceOther
      .forgotPassword(Email)
      .then(() => forgetSucces())
      .catch((error: any) => {
        if (error.response.data.message != undefined || null) {
          return forgetError(error.response.data.message)
        } else if (error.response.data != null) {
          return forgetError(error.response.data)
        } else {
          return forgetError(error.message)
        }
      })
      .catch((error: any) => alertService.error(error, AlertType.Error))
  }
}

// Reseat Password Action Creator
const resetPassword = (
  token: any,
  password: any,
  confirmPassword: any,
  resetSuccess: any,
  resetError: any
) => {
  const request = (token: any, password: any, confirmPassword: any) => {
    return {
      type: USER_ACTION_TYPES.RESET_PASSWORD_REQUEST,
      token,
      password,
      confirmPassword,
    }
  }

  const success = (token: any, password: any, confirmPassword: any) => {
    return {
      type: USER_ACTION_TYPES.RESET_PASSWORD_SUCCESS,
      token,
      password,
      confirmPassword,
    }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.RESET_PASSWORD_FAILURE, error }
  }
  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request(token, password, confirmPassword))

    userServiceOther
      .resetPassword({ token, password, confirmPassword })
      .then(() => {
        return resetSuccess()
      })
      .catch((error) => {
        return resetError(error)
      })
  }
}
const getById = (id: any) => {
  const request = () => {
    return { type: USER_ACTION_TYPES.GET_BY_ID_REQUEST }
  }

  const success = (USERS: any) => {
    return { type: USER_ACTION_TYPES.GET_BY_ID_SUCCESS, USERS }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.GETALL_FAILURE, error }
  }

  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request())
    userServiceOther.getById(id).then(
      (USERS) => useAuthDispatch(success(USERS)),
      (error: any) => useAuthDispatch(failure(error.toString()))
    )
  }
}
const create = (token: any) => {
  return 0
}
const update = (id: any, data: any, updateSuccess: any, onUpdateError: any) => {
  return (useAuthDispatch: Dispatch) => {
    userServiceOther
      //@ts-ignore
      .update(id, data)
      .then((resonce) => {
        return updateSuccess(resonce.data)
      })
      .catch((err: any) => {
        if (err.response.data.message != undefined || null) {
          return onUpdateError(err.response.data.message)
        } else {
          return onUpdateError(err.message)
        }
      })
  }
}

// Reseat Password Action Creator
const verifyEmail = (token: any) => {
  const request = (token: any) => {
    return { type: USER_ACTION_TYPES.VERIFY_EMAIL_REQUEST, token }
  }

  const success = (token: any) => {
    return { type: USER_ACTION_TYPES.VERIFY_EMAIL_SUCCESS, token }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.VERIFY_EMAIL_FAILURE, error }
  }
  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request({ token }))

    userServiceOther
      .verifyEmail({ token })
      .then(() => {
        alertService.success('Verified Successfully, You can login now', {
          keepAfterRouteChange: true,
        })
      })
      .catch((error) => {
        console.log('Error from Verify Page', error)
      })
  }
}

// Reseat Password Action Creator
const verifyOtp = (otpCode: any) => {
  const request = (otpCode: any) => {
    return { type: USER_ACTION_TYPES.VERIFY_OTP_REQUEST, otpCode }
  }

  const success = (otpCode: any) => {
    return { type: USER_ACTION_TYPES.VERIFY_OTP_SUCCESS, otpCode }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.VERIFY_OTP_FAILURE, error }
  }
  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request({ otpCode }))

    userServiceOther
      .verifyOtp(otpCode)
      .then(() =>
        alertService.success(
          'Two Factor Authenticate Successfully, You can login now',
          AlertType.Success
        )
      )
      .catch((error: any) => console.log('Error from Otp Page', error))
      .catch((error: any) => alertService.error(error, AlertType.Error))
  }
}

// Logout Action Creator
const logout = () => {
  userServiceOther.logout()
  return { type: USER_ACTION_TYPES.LOGOUT }
}

// Register Action Creator
const register = (account: any) => {
  const request = (account: any) => {
    return { type: USER_ACTION_TYPES.REGISTER_REQUEST, account }
  }

  const success = (account: any) => {
    return { type: USER_ACTION_TYPES.REGISTER_SUCCESS, account }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.REGISTER_FAILURE, error }
  }

  return (useAuthDispatch: any) => {
    useAuthDispatch(request(account))

    userServiceOther.register(account).then(
      (account) => {
        useAuthDispatch(success(account))
        // browserHistory.push("/authenticate");
        useAuthDispatch(
          alertActions.success(
            'Registration successful, please check your Email:any for verification instructions'
          )
        )
        // browserHistory.push("login");
      },
      (error) => {
        useAuthDispatch(failure(error.toString()))
        useAuthDispatch(alertActions.error(error.toString()))
      }
    )
  }
}

const getAll = () => {
  const request = () => {
    return { type: USER_ACTION_TYPES.GETALL_REQUEST }
  }

  const success = (USERS: any) => {
    return { type: USER_ACTION_TYPES.GETALL_SUCCESS, USERS }
  }

  const failure = (error: any) => {
    return { type: USER_ACTION_TYPES.GETALL_FAILURE, error }
  }

  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request())
    userServiceOther.getAll().then(
      (USERS) => useAuthDispatch(success(USERS)),
      (error: any) => useAuthDispatch(failure(error.toString()))
    )
  }
}

// prefixed const name with underscore because delete is a reserved word in javascript

const _delete = (id: any) => {
  const request = (id: any) => {
    return { type: USER_ACTION_TYPES.DELETE_REQUEST, id }
  }

  const success = (id: any) => {
    return { type: USER_ACTION_TYPES.DELETE_SUCCESS, id }
  }

  const failure = (id: any, error: any) => {
    return { type: USER_ACTION_TYPES.DELETE_FAILURE, id, error }
  }

  return (useAuthDispatch: Dispatch) => {
    useAuthDispatch(request(id))

    userServiceOther.delete(id).then(
      (user) => useAuthDispatch(success(id)),
      (error: any) => useAuthDispatch(failure(id, error.toString()))
    )
  }
}

const uploadFile =
  (file: any, onUploadSuccess: any, onUploadError: any) =>
  (useAuthDispatch: Dispatch<ACTION_USER>) => {
    roleManagementApi()
      .uploadFile(file)
      .then((response) => {
        useAuthDispatch({
          type: USER_ACTION_TYPES.UPLOAD_FILE_USER,
          payload: response.data,
        });
        onUploadSuccess();
      })
      .catch((err) => {
        return onUploadError(err.message);
      });
  };

export const userActions = {
  login,
  userInfoS,
  logout,
  refreshToken,
  register,
  verifyEmail,
  verifyOtp,
  forgotPassword,
  validateResetToken,
  resetPassword,
  getAll,
  getById,
  uploadFile,
  create,
  update,
  delete: _delete,
}
