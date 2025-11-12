import {
  applyMiddleware,
  combineReducers,
  compose,
  createStore,
  Middleware,
} from 'redux'
import { thunk } from 'redux-thunk' // Import redux-thunk
import { connectRouter, routerMiddleware } from 'connected-react-router'
import { History } from 'history'
import { ApplicationState, reducers } from './'

export default function configureStore(
  history: History,
  initialState?: ApplicationState
) {
  // Cast thunk as unknown first, then to Middleware
  const middleware: Middleware[] = [
    thunk as unknown as Middleware,
    routerMiddleware(history),
  ]

  const rootReducer = combineReducers({
    ...reducers,
    router: connectRouter(history),
  })

  const enhancers = []
  const windowIfDefined = typeof window === 'undefined' ? null : (window as any)

  if (windowIfDefined && windowIfDefined.__REDUX_DEVTOOLS_EXTENSION__) {
    enhancers.push(windowIfDefined.__REDUX_DEVTOOLS_EXTENSION__())
  }

  return createStore(
    rootReducer,
    //@ts-ignore
    initialState,
    compose(applyMiddleware(...middleware), ...enhancers)
  )
}
