import 'bootstrap/dist/css/bootstrap.css'
import * as React from 'react'
import * as ReactDOM from 'react-dom'
import { Provider } from 'react-redux'
import { browserHistory } from './_helpers/browserHistory'
import configureStore from './store/configureStore'
import App from './App'
import { AuthProvider } from './_authRouteHooks/context'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
//@ts-ignore
ReactDOM.render(
  <Provider store={configureStore(browserHistory)}>
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route path="/*" element={<App />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </Provider>,
  document.getElementById('root'),
)
// };
//registerServiceWorker()
