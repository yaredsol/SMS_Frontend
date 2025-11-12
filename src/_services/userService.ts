import { fetchWrapper } from '../_helpers/fetchWrapper'
import { BehaviorSubject } from 'rxjs'
import axios from 'axios'
import { appUrl } from '../AppURI'
import { userService } from '../shared/auth/user-services'
import { useState } from 'react'

const userSubject = new BehaviorSubject(
  JSON.stringify(localStorage.getItem('user'))
)

const baseUrl = `${appUrl}UserAccounts`

export const userServiceOther = {
  login,
  userInfo,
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
  create,
  update,
  ResendAgain,
  delete: _delete,

  user: userSubject.asObservable(),
  get userValue() {
    const user = localStorage.getItem('user')
    if (user) return JSON.parse(user)

    return null
  },
}
var currentUser: any

function currentLoginUser() {
  return currentUser
}
// 5001
function register(params: any) {
  return fetchWrapper.post(`${baseUrl}/register`, params)
}

function create(params: any) {
  return fetchWrapper.post(baseUrl, params)
}

function login(userName: any, password: any, onError: any) {
  return fetchWrapper
    .post(`${baseUrl}/login`, { userName, password })
    .then((user) => {
      currentUser = user
      return user
    })
    .catch((err) => {
      if (
        err.message === null ||
        err.message === '' ||
        err.message == undefined
      ) {
        return onError(err)
      } else return onError(err.message)
    })
}

async function userInfo(token: any) {
  const response = await axios.get(baseUrl + '/user-info', {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  })

  localStorage.setItem('token', token)
  localStorage.setItem('user', JSON.stringify(response.data))
}

function refreshToken(tokem: any) {
  return axios
    .create({
      headers: {
        Authorization: `Bearer ${userService.token}`,
      },
    })
    .post(`${baseUrl}/refresh-token?token=${tokem}`)
    .then((user: any) => {
      localStorage.setItem('token', user.data.accessToken)
      localStorage.setItem('refreshToken', user.data.refreshToken)
      return user
    })
    .catch((err) => {
      return null
    })
}

function logout() {
  return axios
    .create({
      headers: {
        Authorization: `Bearer ${userService.token}`,
      },
    })
    .post(`${baseUrl}/revoke-token`)
    .then((user) => {
      currentUser = user
      return user
    })
}

function ResendAgain(user: any) {
  return axios
    .create({
      headers: {
        Authorization: `Bearer ${userService.token}`,
      },
    })
    .post(`${baseUrl}/re-send-otp?UserName=${user}`)
    .then((user: any) => {
      return user.data.message
    })
    .catch((err) => {
      return null
    })
}

function verifyEmail(token: any) {
  return fetchWrapper.post(`${baseUrl}/verify-email`, {
    token,
  })
}

function verifyOtp(otpCode: any) {
  return fetchWrapper
    .post(`${baseUrl}/verify-otp`, {
      otpCode,
    })
    .then((res) => {})
    .catch(() => {
      throw new Error('Error OTP Code')
    })
}
function forgotPassword(email: any) {
  return fetchWrapper.post(`${baseUrl}/forgot-password`, {
    email,
  })
}

function validateResetToken(token: any) {
  // return fetchWrapper.post(`${baseUrl}/validate-reset-token/`, { token });
  return fetchWrapper.post(`${baseUrl}/validate-reset-token`, { token })
}

//@ts-expect-error
function resetPassword({ token, password, confirmPassword }) {
  // return fetchWrapper.post(`${baseUrl}/reset-password/`, {
  return fetchWrapper.post(`${baseUrl}/reset-password`, {
    token,
    password,
    confirmPassword,
  })
}

function getAll() {
  return fetchWrapper.get(baseUrl)
}

// function updateRequiredOtp() {
//   return fetchWrapper.put(`${baseUrl}/update-requires-otp`);
// }

function getById(id: any) {
  return fetchWrapper.get(`${baseUrl}/${id}`)
}

function update(id: any, params: any, token: any) {
  return axios
    .create({
      headers: {
        Authorization: `Bearer ${userService.token}`,
      },
    })
    .put(`${baseUrl}/change-password?id=${id}`, params)
}

// prefixed with underscore because 'delete' is a reserved word in javascript
function _delete(id: any) {
  // return fetchWrapper.delete(`${baseUrl}/${id}`).then((x) => {
  return fetchWrapper.delete(`${baseUrl}/${id}`).then((x) => {
    // auto logout if the logged in user deleted their own record
    //@ts-expect-error
    if (id === userSubject.value.id) {
      logout()
    }
    return x
  })
}

let refreshTokenTimeout: any
function startRefreshTokenTimer() {
  //parse json object from base64 encoded jwt token
  // @ts-ignore
  const jwtToken = JSON.parse(atob(userSubject.value.jwtToken.split('.')[1]))
  // set a timeout to refresh the token a minute before it expires
  const expires = new Date(jwtToken.exp * 1000)
  const timeout = expires.getTime() - Date.now() - 60 * 13000
  refreshTokenTimeout = setTimeout(refreshToken, timeout)
  refreshTokenTimeout.toLocaleDateString()
}

function stopRefreshTokenTimer() {
  clearTimeout(refreshTokenTimeout)
}

export const MyUserService = {
  currentLoginUser,
  verifyOtp,
}
