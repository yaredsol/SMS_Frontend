import { userServiceOther } from '../_services/userService'
import { appUrl } from '../AppURI'

//@ts-expect-errorts
export function authHeader(url) {
  const user = userServiceOther.userValue
  const isLoggedIn = user && user.jwtToken
  const isApiUrl = url.startsWith(appUrl) // Ensure this is working correctly

  if (isLoggedIn && isApiUrl) {
    return { Authorization: `Bearer ${user.jwtToken}` }
  } else {
    return {}
  }
}
