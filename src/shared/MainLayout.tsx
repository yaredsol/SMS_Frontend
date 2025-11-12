import * as React from 'react'
import { Layout } from 'antd' // Use Layout for container equivalent
import Topbar from '../uicontrols/TopBar'
import { ConfigProvider } from 'antd' // AntD equivalent of ThemeProvider
import { userServiceOther } from '../_services/userService'
import { Login } from '../components/UserManagement/Login/Login'

const { Content } = Layout
// Define an Ant Design compatible theme (ThemeConfig)
const customTheme = {
  token: {
    colorsuccess: '#1890ff', // Customize the success color
    colorLink: '#1890ff', // Customize link color
    borderRadius: 8, // Customize border radius
  },
}
export default (props: { children?: React.ReactNode }) => (
  <>
    {/* Replace MUI ThemeProvider with Ant Design ConfigProvider */}
    <ConfigProvider theme={customTheme}>
      {userServiceOther.userValue != null && (
        <>
          <Topbar />
          {/* Replace reactstrap's Container with Ant Design's Layout.Content */}
          <Layout>
            <Content>{props.children}</Content>
          </Layout>
        </>
      )}
      {userServiceOther.userValue == null && <Login />}
    </ConfigProvider>
  </>
)
