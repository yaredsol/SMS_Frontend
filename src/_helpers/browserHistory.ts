import { createBrowserHistory } from 'history'

const baseElement = document.getElementsByTagName('base')[0]
const baseUrl = baseElement ? baseElement.getAttribute('href') || '/' : '/' // Ensure baseUrl is always a string
export const browserHistory = createBrowserHistory({}) // Convert null to undefined
