import { userServiceOther } from '../_services/userService'
import { appUrl } from '../AppURI'
export const fetchWrapper = {
  get,
  post,
  put,
  delete: _delete,
}
//@ts-ignore
function get(url) {
  const requestOptions = {
    method: 'GET',
    headers: authHeader(url),
  } //@ts-ignore
  return fetch(url, requestOptions).then(handleResponse)
}
//@ts-ignore
function post(url, body) {
  const requestOptions = {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', ...authHeader(url) },
    credentials: 'include',
    body: JSON.stringify(body),
  } //@ts-ignore
  return fetch(url, requestOptions).then(handleResponse)
}
//@ts-ignore
function put(url, body) {
  const requestOptions = {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', ...authHeader(url) },
    body: JSON.stringify(body),
  } //@ts-ignore
  return fetch(url, requestOptions).then(handleResponse)
}

// prefixed with underscored because delete is a reserved word in javascript
//@ts-ignore
function _delete(url) {
  const requestOptions = {
    method: 'DELETE',
    headers: authHeader(url),
  }
  //@ts-ignore
  return fetch(url, requestOptions).then(handleResponse)
}

//@ts-expect-error
function authHeader(url) {
  const user = userServiceOther.userValue
  const isLoggedIn = user && user.jwtToken
  const isApiUrl = url.startsWith(appUrl)
  if (isLoggedIn && isApiUrl) {
    return { Authorization: `Bearer ${user.jwtToken}` }
  } else {
    return {}
  }
}

//@ts-expect-error
function handleResponse(response) {
  //@ts-expect-error
  return response.text().then((text) => {
    const data = text && JSON.parse(text)

    if (!response.ok) {
      if ([401, 403].includes(response.status) && userServiceOther.userValue) {
        // auto logout if 401 Unauthorized or 403 Forbidden response returned from api
        userServiceOther.logout()
      }

      const error = (data && data.message) || response.statusText
      return Promise.reject(error)
    }

    return data
  })
}
